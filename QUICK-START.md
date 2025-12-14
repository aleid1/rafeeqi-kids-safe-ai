# ⚡ Quick Start Guide - Rafeeqi

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js (LTS version)
- PostgreSQL 14
- npm

### 1. Clone & Install
```bash
cd kids-safe-ai-chat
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
Create `.env` file:
```bash
DATABASE_URL="postgresql://aleid@localhost:5432/kids_safe_ai"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
OPENAI_API_KEY="your-openai-key"
ENCRYPTION_KEY="generate-32-byte-hex-key"
```

### 4. Run Development Server
```bash
npm run dev
```

Open: http://localhost:3000

---

## 🎯 Key Features

1. **Landing Page** - Clean, minimal design with features
2. **Register** - Create parent or child account
3. **Login** - Access your account
4. **Chat** - Safe AI conversations with typewriter effect
5. **Language Toggle** - Switch between English/Arabic

---

## 🔑 Test Accounts

Create accounts through the registration page:
- **Parent Account** - Full access + monitoring
- **Child Account** - Filtered content + age verification

---

## 📂 Key Files to Know

- `app/page.tsx` - Landing page
- `app/chat/page.tsx` - Chat interface
- `app/auth/login/page.tsx` - Login
- `app/auth/register/page.tsx` - Registration
- `components/Logo.tsx` - Reusable logo
- `lib/ai-client.ts` - AI configuration
- `prisma/schema.prisma` - Database schema

---

## 🎨 Design System

**Colors:**
- Teal: Primary (#14b8a6)
- Purple: Secondary (#a855f7)
- Pink: Accent (#ec4899)

**Fonts:**
- English: Inter
- Arabic: Noto Sans Arabic

**Style:**
- Clean & Minimal
- Lots of white space
- Subtle animations
- Modern 2025 aesthetic

---

## 🐛 Common Issues

### Database Connection Error
```bash
brew services start postgresql@14
createdb kids_safe_ai
```

### Prisma Client Not Found
```bash
npx prisma generate
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

---

## 📚 More Info

Read `PROJECT-CONTEXT.md` for complete details!
