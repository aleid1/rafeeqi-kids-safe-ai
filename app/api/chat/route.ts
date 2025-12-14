/**
 * Chat API with comprehensive safety filtering
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { checkSafety, validateAIResponse, getFilterStrictness } from '@/lib/safety-gatekeeper';
import { generateChatCompletion, ChatMessage } from '@/lib/ai-client';
import { encryptMessage, decryptMessage } from '@/lib/encryption';

const ChatRequestSchema = z.object({
  conversationId: z.string().optional().nullable(),
  message: z.string().min(1).max(2000),
});

export async function POST(req: NextRequest) {
  try {
    // Require authentication
    const session = await requireAuth();
    const userId = session.user.id;

    // Parse and validate request
    const body = await req.json();
    console.log('Chat API received:', body); // DEBUG
    
    const parsed = ChatRequestSchema.safeParse(body);

    if (!parsed.success) {
      console.error('Validation failed:', parsed.error.errors); // DEBUG
      return NextResponse.json(
        { error: 'Invalid request format. Expected: { message: string, conversationId?: string }', details: parsed.error.errors },
        { status: 400 }
      );
    }

    const { conversationId, message } = parsed.data;

    // Get user for settings
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        filterStrictness: true,
        dailyMessageLimit: true,
        role: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Check daily message limit (only for children)
    if (user.role === 'CHILD') {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const stats = await prisma.usageStats.findUnique({
        where: {
          userId_date: {
            userId,
            date: today,
          },
        },
      });

      if (stats && stats.messagesCount >= user.dailyMessageLimit) {
        return NextResponse.json(
          {
            error: 'Daily message limit reached',
            message: {
              en: '⏰ You\'ve reached your daily message limit. Take a break and come back tomorrow!',
              ar: '⏰ لقد وصلت إلى حد الرسائل اليومية. خذ استراحة وعد غداً!',
            },
          },
          { status: 429 }
        );
      }
    }

    // 🛡️ SAFETY CHECK #1: Filter user input
    const strictness = user.filterStrictness as any || getFilterStrictness();
    const safetyCheck = await checkSafety(message, strictness);

    // Log the activity
    await prisma.activity.create({
      data: {
        userId,
        type: safetyCheck.blocked ? 'CONTENT_BLOCKED' : 'CHAT_MESSAGE',
        description: safetyCheck.blocked ? 'Message blocked by safety filter' : 'Chat message sent',
        wasBlocked: safetyCheck.blocked,
        riskScore: safetyCheck.overallRiskScore,
        violations: JSON.stringify({
          islamic: safetyCheck.islamicFilter.violations,
          adult: safetyCheck.adultFilter.violations,
        }),
      },
    });

    // If blocked, log to blocked content
    if (safetyCheck.blocked) {
      await prisma.blockedContent.create({
        data: {
          userId,
          contentType: 'prompt',
          content: message,
          islamicViolations: JSON.stringify(safetyCheck.islamicFilter.violations),
          adultViolations: JSON.stringify(safetyCheck.adultFilter.violations),
          riskScore: safetyCheck.overallRiskScore,
          conversationId: conversationId || null,
        },
      });

      // Create parental alert if needed
      if (safetyCheck.requiresParentalReview && user.role === 'CHILD') {
        const child = await prisma.user.findUnique({
          where: { id: userId },
          select: { name: true, parentId: true },
        });

        if (child?.parentId) {
          await prisma.parentalAlert.create({
            data: {
              parentId: child.parentId,
              childName: child.name || 'Child',
              severity: safetyCheck.overallRiskScore >= 70 ? 'CRITICAL' : 
                        safetyCheck.overallRiskScore >= 50 ? 'HIGH' : 'MEDIUM',
              type: 'INAPPROPRIATE_CONTENT_ATTEMPT',
              message: safetyCheck.parentalAlertMessage?.en || 'Child attempted to access inappropriate content',
              metadata: JSON.stringify({
                message: message.substring(0, 100),
                riskScore: safetyCheck.overallRiskScore,
                violations: {
                  islamic: safetyCheck.islamicFilter.violations.length,
                  adult: safetyCheck.adultFilter.violations.length,
                },
              }),
            },
          });
        }
      }

      return NextResponse.json(
        {
          blocked: true,
          message: safetyCheck.message,
          riskScore: safetyCheck.overallRiskScore,
        },
        { status: 400 }
      );
    }

    // Get or create conversation
    let conversation;
    if (conversationId) {
      conversation = await prisma.conversation.findFirst({
        where: { id: conversationId, userId },
        include: { messages: { orderBy: { createdAt: 'asc' } } },
      });

      if (!conversation) {
        return NextResponse.json(
          { error: 'Conversation not found' },
          { status: 404 }
        );
      }
    } else {
      conversation = await prisma.conversation.create({
        data: {
          userId,
          title: message.substring(0, 50),
        },
        include: { messages: true },
      });
    }

    // Save user message (encrypted)
    const encryptedMessage = encryptMessage(message);
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: 'user',
        content: `${encryptedMessage.ciphertext}:${encryptedMessage.iv}:${encryptedMessage.authTag}`,
        wasFiltered: safetyCheck.overallRiskScore > 0,
        riskScore: safetyCheck.overallRiskScore,
      },
    });

    // Build message history for AI
    const messageHistory: ChatMessage[] = conversation.messages.map(msg => {
      const [ciphertext, iv, authTag] = msg.content.split(':');
      const decrypted = decryptMessage(ciphertext, iv, authTag);
      return {
        role: msg.role as 'user' | 'assistant',
        content: decrypted,
      };
    });

    // Add current message
    messageHistory.push({
      role: 'user',
      content: message,
    });

    // 🤖 Generate AI response
    console.log('Calling AI with', messageHistory.length, 'messages'); // DEBUG
    let aiResponse;
    try {
      aiResponse = await generateChatCompletion(messageHistory, {
        temperature: 0.7,
        maxTokens: 1000,
      });
      console.log('AI response received:', aiResponse.substring(0, 100)); // DEBUG
    } catch (aiError) {
      console.error('AI API Error:', aiError); // DEBUG
      throw aiError;
    }

    // 🛡️ SAFETY CHECK #2: Validate AI response
    const responseValidation = await validateAIResponse(aiResponse);

    if (!responseValidation.safe) {
      // AI generated inappropriate content - use safe fallback
      const safeResponse = "I apologize, but I need to think about that differently. Let me help you with something else! What would you like to learn about today?";
      
      const encryptedResponse = encryptMessage(safeResponse);
      await prisma.message.create({
        data: {
          conversationId: conversation.id,
          role: 'assistant',
          content: `${encryptedResponse.ciphertext}:${encryptedResponse.iv}:${encryptedResponse.authTag}`,
          flagged: true,
          flagReason: 'AI response filtered',
        },
      });

      return NextResponse.json({
        conversationId: conversation.id,
        response: safeResponse,
        filtered: true,
      });
    }

    // Save AI response (encrypted)
    const encryptedResponse = encryptMessage(responseValidation.sanitizedResponse);
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: 'assistant',
        content: `${encryptedResponse.ciphertext}:${encryptedResponse.iv}:${encryptedResponse.authTag}`,
      },
    });

    // Update conversation metadata
    await prisma.conversation.update({
      where: { id: conversation.id },
      data: {
        lastMessageAt: new Date(),
        messageCount: { increment: 2 }, // user + assistant
      },
    });

    // Update usage stats
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    await prisma.usageStats.upsert({
      where: {
        userId_date: {
          userId,
          date: today,
        },
      },
      create: {
        userId,
        date: today,
        messagesCount: 1,
        avgRiskScore: safetyCheck.overallRiskScore,
      },
      update: {
        messagesCount: { increment: 1 },
        avgRiskScore: safetyCheck.overallRiskScore,
      },
    });

    return NextResponse.json({
      conversationId: conversation.id,
      response: responseValidation.sanitizedResponse,
      safetyInfo: {
        inputRisk: safetyCheck.overallRiskScore,
        warnings: responseValidation.warnings,
      },
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? (error as Error).message : undefined,
      },
      { status: 500 }
    );
  }
}
