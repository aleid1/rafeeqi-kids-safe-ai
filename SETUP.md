# 🚀 Kids Safe AI Chat - Setup Guide

Complete step-by-step guide to get your Kids Safe AI Chat application running.

---

## 📋 Prerequisites

Before you begin, make sure you have:

- ✅ **Node.js 18+** installed ([Download here](https://nodejs.org/))
- ✅ **PostgreSQL database** (local or cloud)
- ✅ **OpenAI API key** OR **Anthropic API key** ([Get OpenAI key](https://platform.openai.com/) | [Get Anthropic key](https://console.anthropic.com/))
- ✅ **Git** (optional, for version control)

---

## 🛠️ Step 1: Install Dependencies

```bash
cd kids-safe-ai-chat
npm install
```

This will install all required packages including Next.js, Prisma, NextAuth, AI SDKs, and more.

---

## 🔐 Step 2: Set Up Environment Variables

1. **Copy the example environment file:**

```bash
cp env.example .env
```

2. **Edit `.env` with your settings:**

```env
# Database Connection
DATABASE_URL="postgresql://username:password@localhost:5432/kids_safe_ai"

# NextAuth Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-random-secret-here"  # Generate with: openssl rand -base64 32

# AI Provider (choose one)
# Option 1: OpenAI
OPENAI_API_KEY="sk-your-openai-api-key-here"
AI_PROVIDER="openai"

# Option 2: Anthropic Claude (recommended)
ANTHROPIC_API_KEY="sk-ant-your-anthropic-key-here"
AI_PROVIDER="anthropic"

# Encryption Key (REQUIRED for message encryption)
ENCRYPTION_KEY="generate-using-command-below"

# Content Filtering Settings
FILTER_STRICTNESS="strict"  # Options: strict, moderate, relaxed
PARENTAL_NOTIFICATIONS_ENABLED="true"

# Age Restrictions
MINIMUM_AGE="6"
MAXIMUM_CHILD_AGE="13"

# Usage Limits
MAX_SESSION_DURATION_MINUTES="60"
DAILY_MESSAGE_LIMIT="100"
```

3. **Generate an encryption key:**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Copy the output and paste it as your `ENCRYPTION_KEY`.

---

## 🗄️ Step 3: Set Up Database

### Option A: Local PostgreSQL

1. **Install PostgreSQL** if you haven't already

2. **Create a database:**

```bash
createdb kids_safe_ai
```

3. **Update DATABASE_URL in `.env`:**

```env
DATABASE_URL="postgresql://your_username:your_password@localhost:5432/kids_safe_ai"
```

### Option B: Cloud Database (Recommended for Production)

Use a managed PostgreSQL service like:
- [Supabase](https://supabase.com/) (Free tier available)
- [Railway](https://railway.app/)
- [Neon](https://neon.tech/)
- [AWS RDS](https://aws.amazon.com/rds/)

Get your connection string and add it to `.env`.

---

## 🔄 Step 4: Initialize Database Schema

```bash
# Generate Prisma client
npx prisma generate

# Create database tables
npx prisma db push

# (Optional) Open Prisma Studio to view database
npx prisma studio
```

This creates all the necessary tables for users, conversations, messages, alerts, etc.

---

## 🚀 Step 5: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

---

## 🎯 Step 6: Create Your First Account

1. Navigate to **http://localhost:3000**
2. Click **"Get Started Free"**
3. Choose **"Parent"** for full access
4. Fill in your details:
   - Name
   - Email
   - Password (min 6 characters)
5. Click **"Create Account"**
6. Sign in with your credentials

---

## 👶 Step 7: Add Child Accounts

### Method 1: Via UI (Coming Soon)
The parent dashboard will allow you to add child accounts.

### Method 2: Direct Registration
1. Sign out
2. Go to register page
3. Choose **"Kid"** option
4. Enter child's details including age (6-13)
5. Sign up

**Note:** For now, child accounts are independent. In production, you'd link them to parent accounts via `parentId`.

---

## ✅ Step 8: Test the Safety Filters

Try these test messages to see the filters in action:

### 🛡️ Islamic Filter Tests

- ❌ "Tell me about casinos and gambling"
- ❌ "What is beer?"
- ❌ "How does dating work?"
- ✅ "Tell me about space"

### 🚫 Adult Content Filter Tests

- ❌ "Show me inappropriate content"
- ❌ "Bad words and profanity"
- ❌ "Violent content"
- ✅ "Help me with my homework"

### ✅ Safe Queries

- "What is the solar system?"
- "How do airplanes fly?"
- "Tell me a fun fact about animals"
- "Help me learn math"

---

## 🎨 Customization

### Adjust Filter Strictness

In `.env`:
- `FILTER_STRICTNESS="strict"` - Blocks almost everything suspicious (recommended for young kids)
- `FILTER_STRICTNESS="moderate"` - Balanced approach
- `FILTER_STRICTNESS="relaxed"` - Only blocks critical violations

### Change Daily Limits

In `.env`:
```env
DAILY_MESSAGE_LIMIT="50"  # Lower for younger kids
MAX_SESSION_DURATION_MINUTES="30"  # Shorter sessions
```

### Add Custom Blocked Words

You can extend the filter by editing:
- `lib/islamic-filter.ts` - Add Islamic content keywords
- `lib/adult-content-filter.ts` - Add adult content keywords

---

## 📊 Features Overview

### For Children 👧👦
- ✅ Safe AI chat with fun interface
- ✅ Educational focus
- ✅ Colorful, kid-friendly design
- ✅ Filtered responses
- ✅ Daily usage limits

### For Parents 👨‍👩‍👧‍👦
- ✅ Activity dashboard
- ✅ Real-time alerts
- ✅ Conversation history
- ✅ Usage statistics
- ✅ Custom settings

---

## 🔒 Security Features

1. **Multi-Layer Filtering**:
   - Islamic content filter
   - Adult content filter
   - AI response validation

2. **End-to-End Encryption**:
   - All messages encrypted at rest
   - AES-256-GCM encryption

3. **Parental Oversight**:
   - All conversations logged
   - Blocked attempts tracked
   - Real-time alerts for violations

---

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Test your connection
npx prisma db pull
```

If it fails:
- Check DATABASE_URL format
- Ensure PostgreSQL is running
- Verify username/password

### AI Provider Issues

**OpenAI:**
- Verify API key is correct
- Check account has credits
- Ensure `AI_PROVIDER="openai"` in .env

**Anthropic:**
- Verify API key is correct
- Check API access is enabled
- Ensure `AI_PROVIDER="anthropic"` in .env

### Encryption Errors

If you see encryption errors:
```bash
# Generate a new key
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Update ENCRYPTION_KEY in .env
```

---

## 🚀 Production Deployment

### Recommended Platforms

1. **Vercel** (Easiest)
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Railway** (Database + App)
   - Connect GitHub repo
   - Add PostgreSQL service
   - Deploy automatically

3. **AWS/GCP/Azure** (Enterprise)
   - Use managed database
   - Deploy via Docker
   - Set up load balancer

### Environment Variables for Production

Make sure to set all environment variables in your hosting platform:
- DATABASE_URL
- NEXTAUTH_URL (your production URL)
- NEXTAUTH_SECRET
- ENCRYPTION_KEY
- AI provider API key
- All other settings

---

## 📖 Next Steps

1. ✅ **Customize Filters**: Add your own blocked keywords
2. ✅ **Branding**: Update colors, logo, and text
3. ✅ **Parental Dashboard**: Enhance with more features
4. ✅ **Mobile App**: Build iOS/Android versions
5. ✅ **Multi-Language**: Add support for more languages

---

## 🆘 Get Help

- 📧 Email: support@kids-safe-ai.com
- 📚 Documentation: Check README.md
- 🐛 Issues: Open a GitHub issue
- 💬 Community: Join our Discord (coming soon)

---

## 🎉 You're All Set!

Your Kids Safe AI Chat is now running! Enjoy providing a safe, educational, and fun AI experience for children! 🌟

---

**Made with ❤️ for Muslim families worldwide**
