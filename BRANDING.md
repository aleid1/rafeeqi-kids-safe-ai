# 🎨 رفيقي (Rafeeqi) Branding Guide

## Brand Name

**Arabic:** رفيقي  
**English:** Rafeeqi  
**Meaning:** "My Companion" or "My Friend"

## Brand Story

Rafeeqi is more than just an AI chatbot - it's a trusted companion for children on their learning journey. The name reflects the warm, personal relationship between the AI and the child, emphasizing friendship, trust, and companionship.

---

## Logo

### Design Elements

**Primary Logo:**
- Icon: 🤖 (Friendly Robot Emoji)
- Gradient Box: Purple (#8B5CF6) → Pink (#EC4899)
- Sketchy hand-drawn border style
- Wiggle animation on hover

**Typography:**
- **Arabic Name (Primary):**
  - Text: رفيقي
  - Font: Amiri (elegant Arabic serif)
  - Weight: Bold
  - Color: Purple (#8B5CF6)
  - Size: Larger, prominent

- **English Name (Secondary):**
  - Text: Rafeeqi
  - Font: Patrick Hand (handwritten)
  - Color: Grey (#6B7280)
  - Size: Smaller, supporting

### Logo Sizes

1. **Small (sm):** 8x8 icon, 1xl text - For buttons and small spaces
2. **Medium (md):** 12x12 icon, 2xl text - For headers and navigation
3. **Large (lg):** 16x16 icon, 4xl text - For landing pages and hero sections

### Logo Usage

**Always Show:**
- Landing page header
- Chat interface header
- Login/Register pages
- Parent dashboard
- Footer

**Optional:**
- Small UI elements (icon only)
- Loading screens
- Email templates

---

## Color Palette

### Primary Colors

```css
--kids-purple: #8B5CF6   /* Primary brand color */
--kids-pink: #EC4899     /* Secondary brand color */
--kids-blue: #3B82F6     /* Supporting color */
--kids-green: #10B981    /* Supporting color */
--kids-yellow: #F59E0B   /* Accent color */
```

### Usage Guidelines

- **Purple:** Primary actions, main branding, headings
- **Pink:** Secondary actions, highlights, fun elements
- **Blue:** Chat messages, informational elements
- **Green:** Success states, positive actions
- **Yellow:** Warnings, highlights, attention areas

---

## Typography

### Fonts

1. **Bubblegum Sans**
   - Use for: English headings, titles
   - Style: Bold, playful, kid-friendly
   - Weight: 400 (regular)

2. **Patrick Hand**
   - Use for: English body text, subtitles
   - Style: Handwritten, casual
   - Weight: 400 (regular)

3. **Amiri**
   - Use for: Arabic main text, logo
   - Style: Elegant, clear, professional
   - Weight: 400, 700

4. **Noto Sans Arabic**
   - Use for: Arabic UI elements, body text
   - Style: Clean, modern, readable
   - Weight: 400, 700

### Typography Scale

```
Hero: 4xl-7xl (Page titles, main headings)
H1: 3xl-5xl (Section headings)
H2: 2xl-3xl (Sub-headings)
Body: xl-2xl (Main content)
Small: lg-xl (Supporting text)
```

---

## Voice & Tone

### Brand Voice

**رفيقي speaks like:**
- A friendly, patient companion
- An encouraging teacher
- A protective guardian
- A fun learning buddy

**Characteristics:**
- Warm and welcoming
- Educational but not preachy
- Encouraging and positive
- Clear and simple
- Respectful of Islamic values
- Age-appropriate (6-13 years old)

### Example Messages

**English:**
```
"Hi there! I'm Rafeeqi, your AI companion. Let's learn something amazing together!"

"Great question! Let me help you understand that..."

"You're doing wonderfully! Want to explore more?"
```

**Arabic:**
```
"مرحباً! أنا رفيقك في التعلم. هيا نكتشف شيئاً رائعاً معاً!"

"سؤال جميل! دعني أساعدك في فهم ذلك..."

"أحسنت! هل تريد أن نستكشف أكثر?"
```

---

## Design Style

### Visual Style: "Kids Sketchy"

- Hand-drawn, sketchy borders
- Crayon-like textures
- Playful animations (wiggle, bounce)
- Colorful gradients
- Paper-like backgrounds
- Speech bubbles for chat
- Fun emoji decorations

### Animation Guidelines

**Use animations for:**
- Logo (wiggle on hover)
- Buttons (bounce on click)
- Loading states (fun bouncing dots)
- Page transitions (gentle slides)

**Don't overdo it:**
- Keep animations subtle
- Maintain readability
- Don't distract from content

---

## Bilingual Implementation

### Language Priority

**Arabic First:**
- Logo shows Arabic name prominently
- Arabic translations always provided
- RTL layout fully supported
- Cultural sensitivity in all content

**English Support:**
- Clean English translations
- LTR layout when switched
- Consistent terminology

### Translation Notes

**Key Terms:**
- AI Chat → دردشة ذكية
- Safe → آمن
- Companion → رفيق
- Learning → التعلم
- Parents → الوالدين

---

## Brand Applications

### Where to Use Rafeeqi Branding

1. **Website/App**
   - All pages and interfaces
   - Email notifications
   - Error messages
   - Loading screens

2. **Marketing Materials**
   - Social media graphics
   - Promotional content
   - Documentation
   - Help center

3. **Communications**
   - Parent newsletters
   - System notifications
   - Support messages
   - Educational content

### Brand Don'ts

❌ Don't change the logo colors  
❌ Don't use different fonts for the name  
❌ Don't separate the Arabic and English names  
❌ Don't remove the robot icon  
❌ Don't make the branding too "corporate"  
❌ Don't use scary or aggressive imagery  

---

## Accessibility

### Color Contrast

All text meets WCAG AA standards:
- Purple on white: ✅ Pass
- White on purple: ✅ Pass
- White on pink: ✅ Pass
- White on blue: ✅ Pass

### Font Sizes

Minimum font sizes:
- Mobile: 16px (1rem)
- Desktop: 18px (1.125rem)
- Large text: 20px+ (1.25rem+)

### RTL Support

- Full RTL layout for Arabic
- Mirrored UI elements
- Right-aligned text
- Proper date/number formats

---

## Files & Resources

### Logo Files

- `/components/Logo.tsx` - React component
- `/public/logo-description.md` - Logo documentation

### Brand Colors

Defined in `tailwind.config.ts`:
```typescript
colors: {
  'kids-purple': '#8B5CF6',
  'kids-pink': '#EC4899',
  'kids-blue': '#3B82F6',
  'kids-green': '#10B981',
  'kids-yellow': '#F59E0B',
}
```

### Fonts

Imported in `app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Patrick+Hand&family=Noto+Sans+Arabic:wght@400;700&family=Amiri:wght@400;700&display=swap');
```

---

## Version History

**v1.0.0** - December 2024
- Initial brand creation
- Logo designed
- Color palette established
- Typography system defined
- Bilingual support implemented

---

## Contact & Support

For branding questions or design assets, refer to:
- `BRANDING.md` (this file)
- `/public/logo-description.md`
- `/components/Logo.tsx`

---

**Made with love for families 💖**

رفيقي - صُنع بحب للأسر
