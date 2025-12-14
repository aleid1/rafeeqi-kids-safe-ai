# 🔧 API Configuration Guide

## Current Status

Your app is configured to use **OpenAI GPT-4o** which is already working with your existing API key!

---

## 🤖 Option 1: Keep Using OpenAI (RECOMMENDED - Already Working!)

✅ **Your current setup is ready to go!**

No changes needed. Your OpenAI key is already configured and working.

**Model:** GPT-4o (Latest & Best from OpenAI)

---

## 🧠 Option 2: Switch to Claude (Anthropic)

If you prefer Claude, follow these steps:

### Step 1: Get Anthropic API Key

1. Go to: https://console.anthropic.com/
2. Sign up or log in
3. Go to "API Keys" section
4. Create a new API key
5. Copy the key (starts with `sk-ant-...`)

### Step 2: Update Your .env File

Open `/Users/aleid/Documents/Cursor/kids-safe-ai-chat/.env` and update these lines:

```bash
# Replace the placeholder with your actual key
ANTHROPIC_API_KEY="sk-ant-YOUR-ACTUAL-KEY-HERE"

# Change provider from openai to anthropic
AI_PROVIDER="anthropic"
```

### Step 3: Restart Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

---

## 🧪 Testing

Once configured, try asking in the chat:
- "Tell me about space exploration"
- "Help me with my homework"
- "Explain how rainbows form"

---

## ⚙️ Current Configuration

```
✅ Database: PostgreSQL (Connected)
✅ API Provider: OpenAI GPT-4o (Working)
✅ Safety Filters: Active (Islamic + Adult Content)
✅ Encryption: AES-256-GCM (Enabled)
✅ Languages: English + Arabic
```

---

## 🆘 Troubleshooting

### "Invalid Request" Error

**If using OpenAI:**
- Check your API key is valid
- Ensure you have credits in your OpenAI account
- Model: gpt-4o (already configured)

**If using Claude:**
- Verify ANTHROPIC_API_KEY in .env is correct
- Make sure AI_PROVIDER="anthropic" in .env
- Model: claude-3-5-sonnet-20241022 (already configured)

### Still Getting Errors?

Run this to check your configuration:
```bash
cd /Users/aleid/Documents/Cursor/kids-safe-ai-chat
cat .env | grep -E "API_KEY|AI_PROVIDER"
```

---

## 💡 Recommendation

**Stick with OpenAI for now** since it's already working! You can always switch to Claude later if you prefer its responses.

Both are excellent AI models and both work with the safety filters!
