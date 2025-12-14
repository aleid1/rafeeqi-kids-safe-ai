'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import Logo from '@/components/Logo';

export default function HomePage() {
  const { language, setLanguage, t, dir } = useLanguage();

  return (
    <div className="min-h-screen bg-white" dir={dir}>
      {/* Clean Minimal Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Logo size="sm" showText={true} />
            </Link>
            
            {/* Navigation */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
              >
                {language === 'en' ? 'العربية' : 'English'}
              </button>
              <Link
                href="/auth/login"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
              >
                {language === 'ar' ? 'تسجيل الدخول' : 'Sign in'}
              </Link>
              <Link
                href="/auth/register"
                className="btn-primary-modern text-sm font-semibold px-6 py-2.5"
              >
                {language === 'ar' ? 'ابدأ مجاناً' : 'Get started'}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Clean & Spacious */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <div className="animate-fade-in-up">
                <Logo size="lg" showText={false} />
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              <span className="block mb-2">
                {language === 'ar' ? 'رفيقي' : 'Rafeeqi'}
              </span>
              <span className="text-3xl md:text-4xl lg:text-5xl font-medium text-gray-600">
                {language === 'ar' 
                  ? 'رفيقك الآمن في التعلم'
                  : 'Your safe learning companion'}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              {language === 'ar' 
                ? 'ذكاء اصطناعي آمن للأطفال، محمي بالقيم الإسلامية، ومصمم لراحة بال الوالدين'
                : 'Safe AI for kids, protected by Islamic values, designed for parents\' peace of mind'}
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              <Link
                href="/auth/register"
                className="btn-primary-large"
              >
                {language === 'ar' ? 'ابدأ مجاناً' : 'Start for free'}
              </Link>
              <Link
                href="#features"
                className="btn-secondary-large"
              >
                {language === 'ar' ? 'اعرف المزيد' : 'Learn more'}
              </Link>
            </div>

            {/* Trust Indicators - Minimal */}
            <div className="flex items-center justify-center gap-8 mt-12 text-sm text-gray-500 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{language === 'ar' ? '100% آمن' : '100% Safe'}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{language === 'ar' ? 'مجاني' : 'Free to start'}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{language === 'ar' ? 'قيم إسلامية' : 'Islamic values'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Clean Grid */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'مصمم للتعلم الآمن' : 'Designed for safe learning'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'ar' 
                ? 'كل ما تحتاجه لتعليم آمن وممتع لأطفالك'
                : 'Everything you need for safe and fun learning'}
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="feature-card-modern group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'ar' ? 'حماية متقدمة' : 'Advanced Protection'}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {language === 'ar' 
                  ? 'نظام تصفية ذكي يحمي أطفالك من المحتوى غير المناسب تلقائياً'
                  : 'Smart filtering system automatically protects your children from inappropriate content'}
              </p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card-modern group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'ar' ? 'قيم إسلامية' : 'Islamic Values'}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {language === 'ar' 
                  ? 'محتوى متوافق مع التعاليم الإسلامية والقيم الأخلاقية'
                  : 'Content aligned with Islamic teachings and moral values'}
              </p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card-modern group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'ar' ? 'لوحة الوالدين' : 'Parent Dashboard'}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {language === 'ar' 
                  ? 'راقب نشاط أطفالك وتحكم في الإعدادات بسهولة'
                  : 'Monitor your children\'s activity and control settings easily'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Activities - Clean Icons */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'ماذا يمكن أن يتعلم؟' : 'What can they learn?'}
            </h2>
            <p className="text-lg text-gray-600">
              {language === 'ar' 
                ? 'مجموعة متنوعة من الأنشطة التعليمية'
                : 'A variety of educational activities'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '📚', label: { en: 'Homework Help', ar: 'مساعدة الواجبات' } },
              { icon: '🔬', label: { en: 'Science', ar: 'العلوم' } },
              { icon: '🎨', label: { en: 'Creative Arts', ar: 'الفنون' } },
              { icon: '🧮', label: { en: 'Mathematics', ar: 'الرياضيات' } },
              { icon: '📖', label: { en: 'Reading', ar: 'القراءة' } },
              { icon: '🌍', label: { en: 'Geography', ar: 'الجغرافيا' } },
              { icon: '💬', label: { en: 'Languages', ar: 'اللغات' } },
              { icon: '🎵', label: { en: 'Music', ar: 'الموسيقى' } },
            ].map((item, index) => (
              <div
                key={index}
                className="activity-card-minimal group"
                style={{animationDelay: `${index * 0.05}s`}}
              >
                <div className="text-4xl mb-3 group-hover:scale-125 transition-transform">
                  {item.icon}
                </div>
                <p className="text-sm font-medium text-gray-700">
                  {language === 'ar' ? item.label.ar : item.label.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Minimal */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {language === 'ar' ? 'ابدأ التعلم اليوم' : 'Start learning today'}
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            {language === 'ar' 
              ? 'انضم إلى آلاف الأسر التي تثق برفيقي'
              : 'Join thousands of families who trust Rafeeqi'}
          </p>
          <Link
            href="/auth/register"
            className="btn-primary-large inline-flex"
          >
            {language === 'ar' ? 'ابدأ مجاناً' : 'Get started for free'}
          </Link>
          <p className="text-sm text-gray-500 mt-6">
            {language === 'ar' ? 'لا حاجة لبطاقة ائتمان' : 'No credit card required'}
          </p>
        </div>
      </section>

      {/* Footer - Minimal */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <Logo size="sm" showText={true} />
              <p className="text-sm text-gray-600 mt-4 max-w-sm">
                {language === 'ar' 
                  ? 'رفيقك الآمن في عالم الذكاء الاصطناعي'
                  : 'Your safe companion in the world of AI'}
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">
                {language === 'ar' ? 'روابط سريعة' : 'Product'}
              </h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <Link href="/auth/register" className="hover:text-gray-900 transition-colors">
                    {language === 'ar' ? 'ابدأ الآن' : 'Get started'}
                  </Link>
                </li>
                <li>
                  <Link href="#features" className="hover:text-gray-900 transition-colors">
                    {language === 'ar' ? 'الميزات' : 'Features'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">
                {language === 'ar' ? 'الدعم' : 'Support'}
              </h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <Link href="/auth/login" className="hover:text-gray-900 transition-colors">
                    {language === 'ar' ? 'تسجيل الدخول' : 'Sign in'}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>
              {language === 'ar' 
                ? '© ٢٠٢٤ رفيقي. جميع الحقوق محفوظة'
                : '© 2024 Rafeeqi. All rights reserved'}
            </p>
            <p>
              {language === 'ar' ? 'صُنع بحب للأسر' : 'Made with love for families'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
