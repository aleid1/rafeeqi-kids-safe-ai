/**
 * Safety Gatekeeper
 * 
 * Master content filter that combines:
 * 1. Islamic content filter
 * 2. Adult content filter
 * 3. Risk assessment
 * 4. Parental notification triggers
 */

import { checkIslamicContent, IslamicFilterResult, IslamicViolation } from './islamic-filter';
import { 
  checkAdultContent, 
  AdultContentFilterResult, 
  AdultContentViolation,
  needsParentalAlert,
  getSelfHarmResources
} from './adult-content-filter';

export interface SafetyCheckResult {
  allowed: boolean;
  blocked: boolean;
  requiresParentalReview: boolean;
  overallRiskScore: number; // 0-100
  islamicFilter: IslamicFilterResult;
  adultFilter: AdultContentFilterResult;
  message: {
    en: string;
    ar: string;
  };
  parentalAlertMessage?: {
    en: string;
    ar: string;
  };
}

export type FilterStrictness = 'strict' | 'moderate' | 'relaxed';

/**
 * Main safety check function
 * Runs all filters and determines if content is safe for children
 */
export async function checkSafety(
  text: string,
  strictness: FilterStrictness = 'strict'
): Promise<SafetyCheckResult> {
  // Run both filters in parallel
  const [islamicResult, adultResult] = await Promise.all([
    Promise.resolve(checkIslamicContent(text)),
    Promise.resolve(checkAdultContent(text)),
  ]);

  // Calculate overall risk score
  const overallRiskScore = calculateOverallRisk(islamicResult, adultResult);

  // Determine if content should be blocked
  const shouldBlock = determineBlock(islamicResult, adultResult, strictness, overallRiskScore);

  // Check if parents should be notified
  const requiresParentalReview = needsParentalAlert(adultResult) || 
    (islamicResult.violations.length > 0 && 
     islamicResult.violations.some(v => v.severity === 'high'));

  // Generate appropriate message
  const message = generateMessage(islamicResult, adultResult, shouldBlock, strictness);

  // Generate parental alert if needed
  const parentalAlertMessage = requiresParentalReview 
    ? generateParentalAlert(islamicResult, adultResult)
    : undefined;

  return {
    allowed: !shouldBlock,
    blocked: shouldBlock,
    requiresParentalReview,
    overallRiskScore,
    islamicFilter: islamicResult,
    adultFilter: adultResult,
    message,
    parentalAlertMessage,
  };
}

/**
 * Calculate overall risk score from both filters
 */
function calculateOverallRisk(
  islamic: IslamicFilterResult,
  adult: AdultContentFilterResult
): number {
  let score = adult.riskScore;

  // Add points for Islamic violations
  for (const violation of islamic.violations) {
    if (violation.severity === 'high') score += 40;
    else if (violation.severity === 'medium') score += 25;
    else score += 10;
  }

  return Math.min(score, 100);
}

/**
 * Determine if content should be blocked based on filter results
 */
function determineBlock(
  islamic: IslamicFilterResult,
  adult: AdultContentFilterResult,
  strictness: FilterStrictness,
  riskScore: number
): boolean {
  // Always block if either filter explicitly blocks
  if (!islamic.allowed || !adult.allowed) {
    return true;
  }

  // In strict mode, block on any violations
  if (strictness === 'strict' && (islamic.violations.length > 0 || adult.violations.length > 0)) {
    return true;
  }

  // In moderate mode, block on high risk score
  if (strictness === 'moderate' && riskScore >= 40) {
    return true;
  }

  // In relaxed mode, block on very high risk
  if (strictness === 'relaxed' && riskScore >= 60) {
    return true;
  }

  return false;
}

/**
 * Generate user-facing message
 */
function generateMessage(
  islamic: IslamicFilterResult,
  adult: AdultContentFilterResult,
  blocked: boolean,
  strictness: FilterStrictness
): { en: string; ar: string } {
  // Special case: self-harm content
  if (adult.violations.some(v => v.type === 'self_harm')) {
    return getSelfHarmResources();
  }

  // If blocked, explain why
  if (blocked) {
    // Islamic violation takes priority in messaging
    if (islamic.violations.length > 0) {
      return islamic.message;
    }
    // Otherwise use adult content message
    return adult.message;
  }

  // If allowed but with warnings
  if (islamic.violations.length > 0 || adult.violations.length > 0) {
    return {
      en: '⚠️ Your question was allowed, but please be mindful of what you ask. Let\'s keep our conversations positive and educational!',
      ar: '⚠️ تم السماح بسؤالك، لكن يرجى الانتباه إلى ما تسأل عنه. لنبقي محادثاتنا إيجابية وتعليمية!',
    };
  }

  // All clear!
  return {
    en: '✅ Great question! Let me help you with that.',
    ar: '✅ سؤال رائع! دعني أساعدك في ذلك.',
  };
}

/**
 * Generate parental alert message
 */
function generateParentalAlert(
  islamic: IslamicFilterResult,
  adult: AdultContentFilterResult
): { en: string; ar: string } {
  const violations: string[] = [];

  // Collect violation types
  if (islamic.violations.length > 0) {
    const types = islamic.violations.map(v => v.type).join(', ');
    violations.push(`Islamic content: ${types}`);
  }

  if (adult.violations.length > 0) {
    const types = adult.violations.map(v => v.type).join(', ');
    violations.push(`Adult content: ${types}`);
  }

  const violationSummary = violations.join('; ');

  return {
    en: `⚠️ PARENTAL ALERT: Your child attempted to access inappropriate content. Detected: ${violationSummary}. The request was blocked. Please have a conversation with your child about safe internet use.`,
    ar: `⚠️ تنبيه للوالدين: حاول طفلك الوصول إلى محتوى غير مناسب. تم اكتشاف: ${violationSummary}. تم حظر الطلب. يرجى التحدث مع طفلك حول الاستخدام الآمن للإنترنت.`,
  };
}

/**
 * Quick safety check for simple validation
 */
export async function isContentSafe(text: string): Promise<boolean> {
  const result = await checkSafety(text);
  return result.allowed;
}

/**
 * Get filter strictness from environment
 */
export function getFilterStrictness(): FilterStrictness {
  const strictness = process.env.FILTER_STRICTNESS?.toLowerCase();
  if (strictness === 'moderate' || strictness === 'relaxed') {
    return strictness;
  }
  return 'strict'; // Default to strict for child safety
}

/**
 * Validate AI response before showing to child
 * Sometimes AI might generate inappropriate content even from safe prompts
 */
export async function validateAIResponse(response: string): Promise<{
  safe: boolean;
  sanitizedResponse: string;
  warnings: string[];
}> {
  const result = await checkSafety(response, 'moderate'); // Slightly less strict for responses
  
  const warnings: string[] = [];

  if (!result.allowed) {
    warnings.push('AI response contained inappropriate content');
    return {
      safe: false,
      sanitizedResponse: 'I apologize, but I cannot provide that information. Let me try to help you in a different way.',
      warnings,
    };
  }

  if (result.overallRiskScore > 20) {
    warnings.push(`Response has moderate risk score: ${result.overallRiskScore}`);
  }

  return {
    safe: true,
    sanitizedResponse: response,
    warnings,
  };
}
