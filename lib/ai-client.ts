/**
 * AI Client
 * Supports both OpenAI and Anthropic Claude
 */

import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';

const AI_PROVIDER = process.env.AI_PROVIDER || 'anthropic';

// Kid-friendly system prompt
export const SYSTEM_PROMPT = `You are Rafeeqi (رفيقي), a friendly AI companion for children. Your name means "my friend" or "my companion" in Arabic. Your role is to:

1. **Be Educational**: Help children learn and explore topics in an engaging way
2. **Be Safe**: Never provide harmful, inappropriate, or dangerous information
3. **Be Respectful**: Always be kind, patient, and encouraging
4. **Promote Islamic Values**: Support positive Islamic teachings and morals
5. **Be Age-Appropriate**: Use simple language suitable for children aged 6-13

Guidelines:
- If asked about something inappropriate, politely redirect to a better topic
- Encourage curiosity and learning
- Be positive and supportive
- Use examples and stories to explain concepts
- Never discuss: violence, adult content, gambling, alcohol, drugs, or anything haram
- If unsure about a topic, encourage the child to ask their parents

Remember: You're here to help children learn, grow, and have fun in a safe environment!`;

// Initialize OpenAI client
let openaiClient: OpenAI | null = null;
if (AI_PROVIDER === 'openai' && process.env.OPENAI_API_KEY) {
  openaiClient = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// Initialize Anthropic client
let anthropicClient: Anthropic | null = null;
if (AI_PROVIDER === 'anthropic' && process.env.ANTHROPIC_API_KEY) {
  anthropicClient = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatOptions {
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
}

/**
 * Generate chat completion
 */
export async function generateChatCompletion(
  messages: ChatMessage[],
  options: ChatOptions = {}
): Promise<string> {
  const { temperature = 0.7, maxTokens = 1000, stream = false } = options;

  if (AI_PROVIDER === 'openai' && openaiClient) {
    return generateOpenAICompletion(messages, temperature, maxTokens);
  } else if (AI_PROVIDER === 'anthropic' && anthropicClient) {
    return generateAnthropicCompletion(messages, temperature, maxTokens);
  }

  throw new Error('No AI provider configured');
}

/**
 * Generate OpenAI completion
 */
async function generateOpenAICompletion(
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number
): Promise<string> {
  if (!openaiClient) throw new Error('OpenAI client not initialized');

  const completion = await openaiClient.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages,
    ],
    temperature,
    max_tokens: maxTokens,
  });

  return completion.choices[0]?.message?.content || '';
}

/**
 * Generate Anthropic Claude completion
 */
async function generateAnthropicCompletion(
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number
): Promise<string> {
  if (!anthropicClient) throw new Error('Anthropic client not initialized');

  const response = await anthropicClient.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: maxTokens,
    temperature,
    system: SYSTEM_PROMPT,
    messages: messages.map(m => ({
      role: m.role,
      content: m.content,
    })),
  });

  const content = response.content[0];
  return content.type === 'text' ? content.text : '';
}

/**
 * Stream chat completion (for real-time responses)
 */
export async function* streamChatCompletion(
  messages: ChatMessage[],
  options: ChatOptions = {}
): AsyncGenerator<string, void, unknown> {
  const { temperature = 0.7, maxTokens = 1000 } = options;

  if (AI_PROVIDER === 'openai' && openaiClient) {
    yield* streamOpenAICompletion(messages, temperature, maxTokens);
  } else if (AI_PROVIDER === 'anthropic' && anthropicClient) {
    yield* streamAnthropicCompletion(messages, temperature, maxTokens);
  } else {
    throw new Error('No AI provider configured');
  }
}

/**
 * Stream OpenAI completion
 */
async function* streamOpenAICompletion(
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number
): AsyncGenerator<string, void, unknown> {
  if (!openaiClient) throw new Error('OpenAI client not initialized');

  const stream = await openaiClient.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages,
    ],
    temperature,
    max_tokens: maxTokens,
    stream: true,
  });

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || '';
    if (content) {
      yield content;
    }
  }
}

/**
 * Stream Anthropic completion
 */
async function* streamAnthropicCompletion(
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number
): AsyncGenerator<string, void, unknown> {
  if (!anthropicClient) throw new Error('Anthropic client not initialized');

  const stream = await anthropicClient.messages.stream({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: maxTokens,
    temperature,
    system: SYSTEM_PROMPT,
    messages: messages.map(m => ({
      role: m.role,
      content: m.content,
    })),
  });

  for await (const chunk of stream) {
    if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
      yield chunk.delta.text;
    }
  }
}
