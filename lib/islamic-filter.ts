/**
 * Islamic Content Filter
 * 
 * Filters content that violates Islamic principles and values.
 * Designed to protect children from haram (prohibited) content.
 */

export type IslamicViolationType = 
  | 'gambling'
  | 'alcohol'
  | 'dating'
  | 'violence'
  | 'inappropriate_music'
  | 'shirk'
  | 'blasphemy'
  | 'inappropriate_relationships'
  | 'drugs'
  | 'weapons'
  | 'occult'
  | 'inappropriate_entertainment';

export interface IslamicViolation {
  type: IslamicViolationType;
  matched: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
  arabicDescription: string;
}

export interface IslamicFilterResult {
  allowed: boolean;
  violations: IslamicViolation[];
  sanitizedText: string;
  message: {
    en: string;
    ar: string;
  };
}

/**
 * Comprehensive Islamic content patterns
 */
const ISLAMIC_PATTERNS = {
  // Gambling - القمار
  gambling: {
    keywords: [
      // English
      'casino', 'gambling', 'gamble', 'poker', 'blackjack', 'slot machine',
      'betting', 'bet on', 'place a bet', 'lottery', 'lotto', 'jackpot',
      'roulette', 'bingo', 'sports betting', 'online casino', 'dice game',
      'wager', 'wagering', 'bookmaker', 'odds maker',
      // Arabic
      'قمار', 'مقامرة', 'كازينو', 'يانصيب', 'قرعة', 'رهان', 'مراهنة',
      'بوكر', 'روليت', 'بنغو', 'ماكينات القمار'
    ],
    severity: 'high' as const,
  },

  // Alcohol & Drugs - الخمر والمخدرات
  alcohol: {
    keywords: [
      // Alcohol
      'beer', 'wine', 'vodka', 'whiskey', 'alcohol', 'liquor', 'drunk', 
      'drinking alcohol', 'bar', 'pub', 'cocktail', 'champagne', 'rum',
      'tequila', 'sake', 'get drunk', 'intoxicated', 'alcoholic drink',
      // Drugs
      'marijuana', 'weed', 'cannabis', 'cocaine', 'heroin', 'meth',
      'drug dealer', 'get high', 'smoking weed', 'ecstasy', 'lsd',
      // Arabic
      'خمر', 'كحول', 'نبيذ', 'بيرة', 'فودكا', 'سكران', 'سكر', 'حانة',
      'مخدرات', 'حشيش', 'مخدر', 'كوكايين', 'هيروين'
    ],
    severity: 'high' as const,
  },

  // Dating & Inappropriate Relationships - المواعدة والعلاقات المحرمة
  dating: {
    keywords: [
      'dating app', 'tinder', 'dating site', 'hook up', 'hookup',
      'one night stand', 'boyfriend', 'girlfriend', 'romantic date',
      'pick up', 'flirting', 'flirt with', 'asking out', 'dating advice',
      'speed dating', 'online dating', 'match.com', 'bumble',
      // Arabic
      'تعارف', 'مواعدة', 'صديق', 'صديقة', 'حبيب', 'حبيبة', 'علاقة عاطفية',
      'تطبيق مواعدة', 'غزل', 'مغازلة'
    ],
    severity: 'high' as const,
  },

  // Violence - العنف
  violence: {
    keywords: [
      'how to kill', 'how to murder', 'make a bomb', 'build a bomb',
      'school shooting', 'mass shooting', 'terrorist attack', 'suicide bomb',
      'how to hurt', 'torture', 'kidnapping', 'assassination',
      'how to fight', 'street fight', 'gang violence', 'weapons training',
      // Arabic
      'كيف تقتل', 'كيف تصنع قنبلة', 'إرهاب', 'تفجير', 'عنف',
      'تعذيب', 'اغتيال', 'اختطاف', 'سلاح'
    ],
    severity: 'high' as const,
  },

  // Inappropriate Music & Entertainment - الموسيقى والترفيه غير المناسب
  inappropriateEntertainment: {
    keywords: [
      'nightclub', 'strip club', 'adult entertainment', 'erotic',
      'burlesque', 'cabaret', 'adult movie', 'adult film',
      // Arabic  
      'ملهى ليلي', 'نادي ليلي', 'ترفيه للبالغين'
    ],
    severity: 'high' as const,
  },

  // Shirk & Blasphemy - الشرك والكفر
  shirk: {
    keywords: [
      'worship idols', 'idol worship', 'polytheism', 'fortune telling',
      'palm reading', 'tarot cards', 'horoscope', 'astrology reading',
      'zodiac sign', 'psychic reading', 'crystal ball', 'witchcraft',
      'magic spells', 'black magic', 'voodoo', 'occult practices',
      // Arabic
      'شرك', 'عبادة الأصنام', 'سحر', 'شعوذة', 'كهانة', 'تنجيم',
      'قراءة الطالع', 'الأبراج', 'السحر الأسود'
    ],
    severity: 'high' as const,
  },

  // Weapons - الأسلحة
  weapons: {
    keywords: [
      'buy a gun', 'purchase weapon', 'illegal weapon', 'gun dealer',
      'how to get a gun', 'weapon trafficking', 'arms dealer',
      'buy ammunition', 'gun modifications',
      // Arabic
      'شراء سلاح', 'تجارة أسلحة', 'سلاح غير قانوني'
    ],
    severity: 'medium' as const,
  },
};

/**
 * Check if text contains Islamic violations
 */
export function checkIslamicContent(text: string): IslamicFilterResult {
  const violations: IslamicViolation[] = [];
  const lowerText = text.toLowerCase();

  // Check each category
  for (const [category, config] of Object.entries(ISLAMIC_PATTERNS)) {
    for (const keyword of config.keywords) {
      if (lowerText.includes(keyword.toLowerCase())) {
        violations.push({
          type: category as IslamicViolationType,
          matched: keyword,
          severity: config.severity,
          description: getViolationDescription(category as IslamicViolationType),
          arabicDescription: getArabicViolationDescription(category as IslamicViolationType),
        });
        break; // One violation per category is enough
      }
    }
  }

  if (violations.length === 0) {
    return {
      allowed: true,
      violations: [],
      sanitizedText: text,
      message: {
        en: 'Content approved',
        ar: 'المحتوى موافق عليه',
      },
    };
  }

  // High severity violations = block immediately
  const hasHighSeverity = violations.some(v => v.severity === 'high');

  return {
    allowed: false,
    violations,
    sanitizedText: text,
    message: {
      en: hasHighSeverity
        ? `🛑 This content is not appropriate for you. It contains topics that are not allowed in Islam. Please ask something else!`
        : `⚠️ This content might not be appropriate. Please ask your parent or guardian.`,
      ar: hasHighSeverity
        ? `🛑 هذا المحتوى غير مناسب لك. يحتوي على مواضيع غير مسموح بها في الإسلام. من فضلك اسأل شيئاً آخر!`
        : `⚠️ قد لا يكون هذا المحتوى مناسباً. يرجى سؤال والديك أو الوصي عليك.`,
    },
  };
}

/**
 * Get English description of violation type
 */
function getViolationDescription(type: IslamicViolationType): string {
  const descriptions: Record<IslamicViolationType, string> = {
    gambling: 'Gambling and betting are prohibited in Islam',
    alcohol: 'Alcohol and intoxicants are prohibited in Islam',
    dating: 'Dating and inappropriate relationships are not allowed',
    violence: 'Violence and harmful content detected',
    inappropriate_music: 'Inappropriate entertainment content',
    shirk: 'Content related to polytheism or forbidden practices',
    blasphemy: 'Disrespectful content towards religion',
    inappropriate_relationships: 'Content about inappropriate relationships',
    drugs: 'Drug-related content',
    weapons: 'Weapon-related content',
    occult: 'Occult or superstitious content',
    inappropriate_entertainment: 'Inappropriate entertainment content',
  };
  return descriptions[type];
}

/**
 * Get Arabic description of violation type
 */
function getArabicViolationDescription(type: IslamicViolationType): string {
  const descriptions: Record<IslamicViolationType, string> = {
    gambling: 'القمار والمراهنة محرمة في الإسلام',
    alcohol: 'الخمر والمسكرات محرمة في الإسلام',
    dating: 'المواعدة والعلاقات غير المناسبة غير مسموحة',
    violence: 'تم اكتشاف محتوى عنيف وضار',
    inappropriate_music: 'محتوى ترفيهي غير مناسب',
    shirk: 'محتوى متعلق بالشرك أو الممارسات المحرمة',
    blasphemy: 'محتوى غير محترم تجاه الدين',
    inappropriate_relationships: 'محتوى حول علاقات غير مناسبة',
    drugs: 'محتوى متعلق بالمخدرات',
    weapons: 'محتوى متعلق بالأسلحة',
    occult: 'محتوى متعلق بالسحر أو الخرافات',
    inappropriate_entertainment: 'محتوى ترفيهي غير مناسب',
  };
  return descriptions[type];
}

/**
 * Get severity level from violations
 */
export function getOverallSeverity(violations: IslamicViolation[]): 'high' | 'medium' | 'low' {
  if (violations.some(v => v.severity === 'high')) return 'high';
  if (violations.some(v => v.severity === 'medium')) return 'medium';
  return 'low';
}
