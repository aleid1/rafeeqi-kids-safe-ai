# ⚡ Quick Start Guide

Get your Kids Safe AI Chat running in **5 minutes**!

## 🏃‍♂️ Fast Track Setup

### 1. Install Dependencies (1 min)
```bash
cd kids-safe-ai-chat
npm install
```

### 2. Set Up Environment (2 min)
```bash
# Copy example env file
cp env.example .env

# Generate encryption key
node scripts/generate-encryption-key.js

# Edit .env with your settings
```

**Minimum required in `.env`:**
```env
DATABASE_URL="postgresql://user:pass@localhost:5432/kids_safe_ai"
NEXTAUTH_SECRET="your-random-secret"
ENCRYPTION_KEY="generated-key-from-script"
ANTHROPIC_API_KEY="sk-ant-your-key"  # OR OPENAI_API_KEY
AI_PROVIDER="anthropic"  # or "openai"
```

### 3. Set Up Database (1 min)
```bash
# Create database (if using local PostgreSQL)
createdb kids_safe_ai

# Initialize schema
npx prisma generate
npx prisma db push
```

### 4. Run Application (1 min)
```bash
npm run dev
```

**Open:** http://localhost:3000

### 5. Create Account & Test
1. Click "Get Started Free"
2. Choose "Parent"
3. Fill in details
4. Sign in
5. Try chatting!

## ✅ Test the Filters

Try these to see safety in action:

**❌ Should be blocked:**
- "Tell me about casinos"
- "What is alcohol?"
- "Show me violence"

**✅ Should work:**
- "Tell me about space"
- "Help with my homework"
- "How do airplanes fly?"

## 🆘 Quick Fixes

### Database connection error?
```bash
# Check PostgreSQL is running
pg_isready

# Test connection
npx prisma db pull
```

### AI not responding?
- Check your API key in `.env`
- Verify `AI_PROVIDER` matches your key
- Check API account has credits

### Encryption errors?
```bash
# Generate new key
node scripts/generate-encryption-key.js

# Update .env with new ENCRYPTION_KEY
```

## 📚 Next Steps

- ✅ Read [SETUP.md](./SETUP.md) for detailed instructions
- ✅ Check [FEATURES.md](./FEATURES.md) for full feature list
- ✅ Read [README.md](./README.md) for overview

---

**🎉 You're ready! Start building a safe AI experience for kids!**
