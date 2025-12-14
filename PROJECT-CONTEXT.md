# 🌟 Rafeeqi (رفيقي) - Kids Safe AI Chat - Project Context

## 📋 Project Overview

**Name:** Rafeeqi (رفيقي) - means "my companion" or "my friend" in Arabic  
**Purpose:** A safe AI chat application for children with Islamic values and content filtering  
**Tech Stack:** Next.js 14, TypeScript, Prisma, PostgreSQL, NextAuth, Tailwind CSS  
**AI Provider:** OpenAI GPT-4o (configured, but user originally wanted Claude)  

---

## 🎯 Project Goals

1. **Safe AI for Kids**: Filter adult and Islamic-violating content
2. **Parental Peace of Mind**: Monitoring and controls for parents
3. **Kid-Friendly UI**: Modern, clean design appropriate for 2025
4. **Bilingual**: Full English and Arabic support
5. **Islamic Values**: Content aligned with Islamic teachings

---

## 🏗️ Architecture

### Database (PostgreSQL)
- **Location:** `localhost:5432`
- **Database Name:** `kids_safe_ai`
- **User:** `aleid`
- **ORM:** Prisma

### Key Models:
- `User` (PARENT/CHILD roles)
- `Conversation` (encrypted chat sessions)
- `Message` (encrypted with AES-256-GCM)
- `ParentalAlert` (flagged content notifications)
- `BlockedContent` (filtered content log)
- `CustomBlocklist` (parent-defined filters)
- `Activity` (usage tracking)
- `UsageStats` (daily statistics)

### Authentication
- **System:** NextAuth.js
- **Session:** JWT-based
- **Password Hashing:** bcryptjs
- **Encryption:** AES-256-GCM for messages

### Content Filtering
- **Islamic Filter:** `lib/islamic-content-filter.ts`
- **Adult Filter:** `lib/adult-content-filter.ts`
- **Gateway:** `lib/safety-gatekeeper.ts`

---

## 🎨 Design Evolution

### Final Design (Current - December 2024)
**Style:** Clean & Minimal - Inspired by Duolingo and Khan Academy Kids

**Key Features:**
- ✅ Lots of white space
- ✅ Clean Inter font (modern sans-serif)
- ✅ Subtle shadows (no thick borders)
- ✅ Minimal design
- ✅ Professional color palette
- ✅ Smooth animations
- ✅ Modern 2025 aesthetic

**Colors:**
- Primary: Teal-500 (#14b8a6)
- Secondary: Purple-500 (#a855f7)
- Accent: Pink-500 (#ec4899)
- Background: White
- Section BG: Gray-50

**Typography:**
- English: Inter (400-800 weights)
- Arabic: Noto Sans Arabic (400-800 weights)
- Line height: 1.2 (headings), 1.5 (body)
- Letter spacing: -0.02em (headings)

**Logo:**
- Modern book with sparkles/magic
- Represents learning and AI magic
- Teal book with white pages
- Golden sparkles

### Previous Design Iterations (Rejected)
1. ❌ Emoji-rich design (too overwhelming)
2. ❌ Sketchy/crayon theme (too childish)
3. ❌ Activity Land/game-board style (looked like 90s design)

---

## 🔑 Environment Variables

Required in `.env`:

```
# Database
DATABASE_URL="postgresql://aleid@localhost:5432/kids_safe_ai"

# NextAuth
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# AI Provider
OPENAI_API_KEY="your-openai-key"
# ANTHROPIC_API_KEY="your-anthropic-key"  # User wanted Claude but not configured

# Encryption
ENCRYPTION_KEY="32-byte-hex-string"
```

---

## 📂 Key Files & Their Purpose

### Core Application
- `app/page.tsx` - Landing page (clean & minimal design)
- `app/chat/page.tsx` - Main chat interface (typewriter effect)
- `app/auth/login/page.tsx` - Login page
- `app/auth/register/page.tsx` - Registration with age verification
- `app/parent/page.tsx` - Parent dashboard (placeholder)

### Components
- `components/Logo.tsx` - Reusable logo (book with sparkles)

### API Routes
- `app/api/chat/route.ts` - Main chat endpoint with safety filtering
- `app/api/auth/[...nextauth]/route.ts` - NextAuth configuration
- `app/api/register/route.ts` - User registration

### Library/Utils
- `lib/ai-client.ts` - AI provider configuration (OpenAI GPT-4o)
- `lib/safety-gatekeeper.ts` - Combined safety filter
- `lib/islamic-content-filter.ts` - Islamic content rules
- `lib/adult-content-filter.ts` - Adult content detection
- `lib/encryption.ts` - AES-256-GCM message encryption
- `lib/language-context.tsx` - i18n context (EN/AR)

### Database
- `prisma/schema.prisma` - Full database schema
- `prisma/seed.ts` - Database seeding script

### Styling
- `app/globals.css` - Global styles with modern design system

---

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
# Start PostgreSQL (if not running)
brew services start postgresql@14

# Create database
createdb kids_safe_ai

# Run migrations
npx prisma db push

# Generate Prisma Client
npx prisma generate
```

### 3. Configure Environment
Copy `.env.example` to `.env` and fill in values

### 4. Run Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

---

## 🐛 Known Issues & Fixes

### Issue 1: Hydration Error
**Problem:** "Hydration failed because the initial UI does not match what was rendered on the server"  
**Cause:** `useId()` hook in Logo component generating different IDs on server vs client  
**Fix:** Removed gradients and `useId()`, used solid colors in SVG  
**Status:** ✅ FIXED

### Issue 2: Invalid Request Error
**Problem:** Chat API returning "Invalid request format"  
**Cause:** Zod schema not accepting `null` for `conversationId`  
**Fix:** Changed schema to `z.string().optional().nullable()`  
**Status:** ✅ FIXED

### Issue 3: Database Connection
**Problem:** Authentication failed against database  
**Cause:** PostgreSQL not running, wrong credentials  
**Fix:** Started PostgreSQL, updated `DATABASE_URL` in `.env`  
**Status:** ✅ FIXED

---

## ✅ Completed Features

### Core Features
- ✅ User authentication (NextAuth)
- ✅ Parent/Child role system
- ✅ Age verification for children
- ✅ Safe AI chat with GPT-4o
- ✅ Content filtering (Islamic + Adult)
- ✅ Message encryption (AES-256-GCM)
- ✅ Conversation management
- ✅ Typewriter effect for AI responses
- ✅ Bilingual support (English/Arabic)
- ✅ Clean & minimal 2025 design
- ✅ Responsive layout
- ✅ Modern logo (book with sparkles)

### UI/UX
- ✅ Landing page with features
- ✅ Chat interface with streaming
- ✅ Login/Register pages
- ✅ Language switcher
- ✅ Modern button system
- ✅ Clean card components
- ✅ Subtle animations
- ✅ Mobile responsive

---

## 🚧 Pending Features

### High Priority
- ⏳ Parent dashboard implementation
- ⏳ Activity monitoring for parents
- ⏳ Custom blocklist management
- ⏳ Parental alerts system
- ⏳ Usage statistics view

### Medium Priority
- ⏳ Email verification
- ⏳ Password reset
- ⏳ Profile editing
- ⏳ Conversation history UI
- ⏳ Export conversation feature

### Low Priority
- ⏳ Dark mode
- ⏳ More languages
- ⏳ Voice input
- ⏳ Image support
- ⏳ PWA features

---

## 🎨 Design System

### Button Classes
- `.btn-primary-modern` - Main CTA button (teal)
- `.btn-primary-large` - Large CTA button with gradient
- `.btn-secondary-large` - Secondary large button (white/gray)

### Card Classes
- `.feature-card-modern` - Feature cards with hover effects
- `.activity-card-minimal` - Minimal activity cards

### Animation Classes
- `.animate-fade-in-up` - Fade in with upward motion

### Color Variables (CSS)
```css
--color-primary-500: #14b8a6;
--color-primary-600: #0d9488;
--color-secondary-500: #a855f7;
--color-accent-500: #ec4899;
```

---

## 📝 Important Notes

### AI Provider Note
**IMPORTANT:** User originally wanted to use **Claude (Anthropic)** but the project is currently configured for **OpenAI GPT-4o**. The user mentioned "we're using claude not open ai" but hasn't provided an Anthropic API key. To switch:

1. Add `ANTHROPIC_API_KEY` to `.env`
2. Update `lib/ai-client.ts` to use Anthropic SDK
3. Update system prompt and model configuration

### Design Philosophy
- **NOT** playful/childish (no bubblegum fonts, thick borders)
- **IS** clean, minimal, professional but friendly
- Think Duolingo, Khan Academy Kids, modern SaaS
- Lots of white space, subtle animations
- 2025 aesthetic, not 90s

### Logo History
- ❌ Robot emoji (too simple)
- ❌ Stylized robot SVG (not liked)
- ❌ Graduating cat (looked "scary/serial killer")
- ✅ Book with sparkles (current - represents learning + AI magic)

---

## 🔐 Security Features

1. **Password Hashing:** bcryptjs with salt
2. **Message Encryption:** AES-256-GCM
3. **Content Filtering:** Dual-layer (Islamic + Adult)
4. **Session Management:** JWT with secure httpOnly cookies
5. **Input Validation:** Zod schemas on all API routes
6. **SQL Injection Protection:** Prisma ORM parameterized queries

---

## 🌍 Internationalization (i18n)

**Supported Languages:**
- English (default)
- Arabic (RTL support)

**Implementation:**
- Context: `lib/language-context.tsx`
- Direction: Automatic `dir="rtl"` for Arabic
- Fonts: Inter for English, Noto Sans Arabic for Arabic

---

## 📊 Database Schema Highlights

### User
- Roles: PARENT, CHILD
- Age field for children
- Hashed password
- Relations: conversations, alerts, stats

### Message
- Encrypted content
- Role: user, assistant, system
- Flagged status for violations
- Belongs to conversation

### Conversation
- Encrypted title
- Belongs to user
- Has many messages

### ParentalAlert
- Severity levels
- Alert types
- Resolved status
- Linked to user and message

---

## 🧪 Testing

### Manual Testing
User has tested:
- ✅ Registration (parent/child)
- ✅ Login
- ✅ Chat functionality
- ✅ Language switching
- ✅ Typewriter effect
- ✅ Navigation
- ✅ Responsive design

### Not Yet Tested
- ⏳ Content filtering effectiveness
- ⏳ Encryption/decryption
- ⏳ Parent dashboard
- ⏳ Edge cases

---

## 📚 Additional Documentation

- `README.md` - Project overview and setup
- `BRANDING.md` - Brand guidelines (logo, colors, fonts)
- `CHANGELOG.md` - Version history
- `UI-UX-REFACTOR-SUMMARY.md` - Design transformation details
- `FAVICON-INSTRUCTIONS.md` - How to generate favicon files

---

## 🤝 Contribution Guidelines

For future development:
1. Maintain clean, minimal design philosophy
2. Keep lots of white space
3. Use Inter font for consistency
4. Follow established color system
5. Test on both English and Arabic
6. Ensure mobile responsiveness
7. Keep accessibility in mind

---

## 📞 Support

**Database:** PostgreSQL 14 on localhost  
**Node Version:** Latest LTS  
**Package Manager:** npm  
**Framework:** Next.js 14 (App Router)

---

## 🎯 Next Steps for New Developer

1. **Read this file completely**
2. **Set up environment** (`.env` file)
3. **Start database** (`brew services start postgresql@14`)
4. **Run migrations** (`npx prisma db push`)
5. **Start dev server** (`npm run dev`)
6. **Review design system** in `app/globals.css`
7. **Check pending features** in this doc
8. **Test all functionality**

---

**Last Updated:** December 12, 2024  
**Status:** Active Development - Clean UI Phase Complete  
**Next Milestone:** Parent Dashboard Implementation
