# 🌟 رفيقي (Rafeeqi) - Kids Safe AI Chat

**رفيقي** means "my companion" or "my friend" in Arabic.

A safe ChatGPT clone designed for children with comprehensive content filtering based on Islamic values and protection from adult content.

## 🎯 Key Features

### 🛡️ Safety First
- **Islamic Content Filter**: Blocks content related to gambling, alcohol, dating, violence, and other prohibited topics
- **Adult Content Protection**: AI-powered detection of inappropriate content
- **Multi-layer Filtering**: Content checked before, during, and after AI processing
- **Real-time Monitoring**: Parents can see all conversations

### 👨‍👩‍👧‍👦 Parental Controls
- **Activity Dashboard**: Monitor your child's conversations
- **Custom Blocklists**: Add specific words or topics to filter
- **Usage Reports**: Daily/weekly summaries of activity
- **Age-appropriate Settings**: Different safety levels for different ages

### 🎨 Kid-Friendly Interface
- **Colorful, Fun Design**: Engaging UI that kids love
- **Simple Navigation**: Easy for children to use
- **Educational Prompts**: Suggested questions that promote learning
- **Positive Reinforcement**: Encouraging messages and rewards

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- OpenAI or Anthropic API key

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your settings

# Set up database
npx prisma generate
npx prisma db push

# Run development server
npm run dev
```

Visit `http://localhost:3000`

## 🔒 Security Features

1. **Content Filtering Layers**:
   - Layer 1: Islamic values filter
   - Layer 2: Adult content filter
   - Layer 3: AI response validation
   - Layer 4: Parental review queue

2. **Privacy Protection**:
   - End-to-end encryption for messages
   - No data shared with third parties
   - COPPA compliant
   - GDPR/PDPL compliant

3. **Monitoring & Alerts**:
   - Parents notified of blocked content attempts
   - Daily activity summaries
   - Unusual behavior detection

## 📖 Content Filtering Rules

### Islamic Values Filter
Blocks content related to:
- 🎰 Gambling and betting
- 🍺 Alcohol and drugs
- 💑 Dating and inappropriate relationships
- 🔫 Violence and weapons
- 🎭 Inappropriate entertainment
- And more...

### Adult Content Filter
Blocks:
- Explicit language
- Sexual content
- Gore and violence
- Hate speech
- Bullying content

## 🎓 Educational Focus

The AI is tuned to:
- ✅ Encourage learning and curiosity
- ✅ Promote positive Islamic values
- ✅ Support homework and education
- ✅ Foster creativity
- ✅ Build good character

## 🤝 For Parents

### Dashboard Features
- View all conversations
- Set daily time limits
- Configure filtering sensitivity
- Add custom blocked words
- Download activity reports
- Emergency pause feature

## 📱 Coming Soon
- Mobile apps (iOS/Android)
- Offline mode
- Voice chat with safety
- Multiple child profiles
- Gamification and rewards

## 🙏 Islamic Values

This application is designed to align with Islamic teachings:
- Filters haram content automatically
- Promotes halal activities
- Respects Islamic morals and ethics
- Educational content aligned with values

## 📄 License

Proprietary - For educational and family use

## 📞 Support

For questions or concerns: support@kids-safe-ai.com

---

**Made with ❤️ for Muslim families**
