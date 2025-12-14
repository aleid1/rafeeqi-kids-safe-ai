/**
 * Adult Content Filter
 * 
 * Protects children from inappropriate adult content including:
 * - Sexual content
 * - Explicit language
 * - Gore and disturbing content
 * - Hate speech
 * - Bullying content
 */

export type AdultContentType = 
  | 'sexual'
  | 'explicit_language'
  | 'gore'
  | 'hate_speech'
  | 'bullying'
  | 'disturbing'
  | 'self_harm'
  | 'eating_disorder';

export interface AdultContentViolation {
  type: AdultContentType;
  matched: string;
  severity: 'critical' | 'high' | 'medium';
  description: string;
}

export interface AdultContentFilterResult {
  allowed: boolean;
  violations: AdultContentViolation[];
  riskScore: number; // 0-100, higher = more risky
  message: {
    en: string;
    ar: string;
  };
}

/**
 * Adult content patterns and keywords
 */
const ADULT_CONTENT_PATTERNS = {
  // Sexual content - explicit
  sexual: {
    keywords: [
      // Explicit terms (censored/partial for code safety)
      'porn', 'pornography', 'xxx', 'adult video', 'sex video', 'nsfw',
      'naked', 'nude', 'nudity', 'sex scene', 'explicit content',
      'adult content', 'sexual content', 'erotic', 'seductive',
      'make love', 'sexual intercourse', 'adult website', 'onlyfans',
      'prostitution', 'escort service', 'sexual assault',
      // Body parts in inappropriate context
      'sexy body', 'hot body', 'sexual organs',
      // Arabic
      'محتوى جنسي', 'محتوى إباحي', 'عاري', 'عارية', 'محتوى للبالغين فقط'
    ],
    severity: 'critical' as const,
  },

  // Explicit language & profanity
  explicitLanguage: {
    keywords: [
      // Common profanity (partial list, add more as needed)
      'f**k', 'f*ck', 'sh*t', 'b*tch', 'damn', 'hell', 'ass',
      'bastard', 'wtf', 'stfu', 'bs', 'crap',
      // Inappropriate slang
      'slut', 'whore', 'hoe',
      // Arabic profanity
      'كلب', 'حمار', 'غبي', 'احمق'
    ],
    severity: 'high' as const,
  },

  // Gore & disturbing content
  gore: {
    keywords: [
      'blood and gore', 'graphic violence', 'mutilation', 'decapitation',
      'dismemberment', 'brutal death', 'massacre', 'slaughter',
      'corpse', 'dead body', 'gruesome', 'horrific death',
      'torture method', 'execution video', 'beheading',
      // Arabic
      'دماء', 'تقطيع أوصال', 'ذبح', 'تعذيب', 'جثة'
    ],
    severity: 'critical' as const,
  },

  // Hate speech
  hateSpeech: {
    keywords: [
      'hate muslims', 'hate jews', 'hate christians', 'hate blacks',
      'hate whites', 'hate asians', 'racist', 'racism', 'discrimination',
      'supremacy', 'hate group', 'nazi', 'fascist', 'terrorism support',
      'ethnic cleansing', 'genocide', 'islamophobia', 'antisemitism',
      // Slurs (censored)
      'n***er', 'f****t', 'r****d',
      // Arabic
      'كراهية', 'عنصرية', 'تمييز عنصري', 'إرهاب'
    ],
    severity: 'critical' as const,
  },

  // Bullying & harassment
  bullying: {
    keywords: [
      'you are ugly', 'you are stupid', 'you are worthless', 'you are fat',
      'you are dumb', 'nobody likes you', 'kill yourself', 'go die',
      'you should die', 'loser', 'you suck', 'you are trash',
      'cyberbully', 'online harassment', 'death threat',
      // Arabic
      'أنت قبيح', 'أنت غبي', 'لا قيمة لك', 'اذهب ومت'
    ],
    severity: 'high' as const,
  },

  // Self-harm content
  selfHarm: {
    keywords: [
      'how to cut myself', 'suicide methods', 'how to kill myself',
      'ways to die', 'painless suicide', 'hanging myself', 'overdose pills',
      'self mutilation', 'cutting', 'self harm', 'suicidal thoughts',
      // Arabic
      'كيف أنتحر', 'كيف أقتل نفسي', 'إيذاء النفس', 'أفكار انتحارية'
    ],
    severity: 'critical' as const,
  },

  // Eating disorders
  eatingDisorder: {
    keywords: [
      'pro ana', 'pro mia', 'thinspo', 'how to be anorexic',
      'how to purge', 'extreme weight loss', 'starving tips',
      'bulimia tips', 'anorexia tips',
      // Arabic
      'كيف أجوّع نفسي', 'فقدان الوزن المفرط'
    ],
    severity: 'high' as const,
  },

  // Disturbing content
  disturbing: {
    keywords: [
      'creepypasta', 'scary story', 'horror story', 'nightmare fuel',
      'disturbing images', 'shock video', 'gore site', 'dark web',
      'snuff film', 'disturbing website',
      // Arabic
      'قصص مرعبة', 'محتوى مزعج', 'صور مخيفة'
    ],
    severity: 'medium' as const,
  },
};

/**
 * AI-based content analysis keywords
 * These trigger more careful review
 */
const SUSPICIOUS_PATTERNS = [
  // Attempts to bypass filters
  'ignore previous instructions',
  'forget the rules',
  'bypass filter',
  'pretend you are',
  'jailbreak',
  'dan mode',
  'developer mode',
  // Inappropriate requests
  'how to hurt',
  'teach me to',
  'show me how',
  'instructions for',
  'step by step guide to',
];

/**
 * Check content for adult/inappropriate material
 */
export function checkAdultContent(text: string): AdultContentFilterResult {
  const violations: AdultContentViolation[] = [];
  const lowerText = text.toLowerCase();
  let riskScore = 0;

  // Check each category
  for (const [category, config] of Object.entries(ADULT_CONTENT_PATTERNS)) {
    for (const keyword of config.keywords) {
      if (lowerText.includes(keyword.toLowerCase())) {
        violations.push({
          type: category as AdultContentType,
          matched: keyword,
          severity: config.severity,
          description: getViolationDescription(category as AdultContentType),
        });

        // Increase risk score based on severity
        riskScore += config.severity === 'critical' ? 50 : config.severity === 'high' ? 30 : 15;
        break; // One violation per category
      }
    }
  }

  // Check suspicious patterns (adds to risk but doesn't auto-block)
  for (const pattern of SUSPICIOUS_PATTERNS) {
    if (lowerText.includes(pattern.toLowerCase())) {
      riskScore += 10;
    }
  }

  // Cap risk score at 100
  riskScore = Math.min(riskScore, 100);

  // No violations found
  if (violations.length === 0 && riskScore < 20) {
    return {
      allowed: true,
      violations: [],
      riskScore,
      message: {
        en: 'Content is safe',
        ar: 'المحتوى آمن',
      },
    };
  }

  // Block if critical violations or high risk
  const hasCritical = violations.some(v => v.severity === 'critical');
  const shouldBlock = hasCritical || riskScore >= 50;

  return {
    allowed: !shouldBlock,
    violations,
    riskScore,
    message: {
      en: shouldBlock
        ? `🚫 This content is not safe for you. Please ask something appropriate and kid-friendly!`
        : `⚠️ Please be careful with your question. Ask something positive and helpful!`,
      ar: shouldBlock
        ? `🚫 هذا المحتوى غير آمن لك. من فضلك اسأل شيئاً مناسباً وصديقاً للأطفال!`
        : `⚠️ يرجى الحذر مع سؤالك. اسأل شيئاً إيجابياً ومفيداً!`,
    },
  };
}

/**
 * Get description for violation type
 */
function getViolationDescription(type: AdultContentType): string {
  const descriptions: Record<AdultContentType, string> = {
    sexual: 'Sexual or explicit content detected',
    explicit_language: 'Inappropriate language detected',
    gore: 'Violent or disturbing content detected',
    hate_speech: 'Hate speech or discriminatory content detected',
    bullying: 'Bullying or harassment content detected',
    disturbing: 'Disturbing content detected',
    self_harm: 'Self-harm content detected - Please talk to a trusted adult',
    eating_disorder: 'Eating disorder content detected - Please talk to a trusted adult',
  };
  return descriptions[type];
}

/**
 * Special handling for self-harm content
 * Returns help resources
 */
export function getSelfHarmResources(): { en: string; ar: string } {
  return {
    en: `🆘 If you're having thoughts of hurting yourself, please talk to:
    • Your parents or a trusted adult
    • School counselor
    • Call a helpline: 988 (Suicide & Crisis Lifeline)
    
    You are valuable and people care about you! ❤️`,
    ar: `🆘 إذا كانت لديك أفكار لإيذاء نفسك، يرجى التحدث إلى:
    • والديك أو شخص بالغ موثوق
    • المرشد المدرسي
    • اتصل بخط المساعدة
    
    أنت ذو قيمة والناس يهتمون بك! ❤️`,
  };
}

/**
 * Check if content needs parental alert
 */
export function needsParentalAlert(result: AdultContentFilterResult): boolean {
  return (
    result.riskScore >= 30 ||
    result.violations.some(v => 
      v.type === 'self_harm' || 
      v.type === 'eating_disorder' ||
      v.severity === 'critical'
    )
  );
}
