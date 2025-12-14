'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import Logo from '@/components/Logo';

export default function LoginPage() {
  const router = useRouter();
  const { language, setLanguage, t, dir } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setError(language === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid email or password');
      } else {
        router.push('/chat');
      }
    } catch (err) {
      setError(language === 'ar' ? 'حدث خطأ. حاول مرة أخرى' : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-purple-50 flex items-center justify-center p-4" dir={dir}>
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6 hover:opacity-80 transition-opacity">
            <Logo size="lg" />
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {language === 'ar' ? 'مرحباً بعودتك!' : 'Welcome back!'}
          </h1>
          <p className="text-lg text-gray-600">
            {language === 'ar' ? 'قم بتسجيل الدخول للمتابعة' : 'Sign in to continue'}
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-red-600 text-sm font-medium text-center">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                required
                dir={dir}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                {language === 'ar' ? 'كلمة المرور' : 'Password'}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                placeholder={language === 'ar' ? 'أدخل كلمة المرور' : 'Enter your password'}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary-large disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading 
                ? (language === 'ar' ? 'جاري الدخول...' : 'Signing in...') 
                : (language === 'ar' ? 'تسجيل الدخول' : 'Sign in')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'ليس لديك حساب؟' : "Don't have an account?"}{' '}
              <Link href="/auth/register" className="text-teal-600 font-semibold hover:text-teal-700 transition-colors">
                {language === 'ar' ? 'سجل الآن' : 'Sign up'}
              </Link>
            </p>
          </div>
        </div>

        {/* Language Toggle & Back Home */}
        <div className="flex items-center justify-between mt-6">
          <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
            ← {language === 'ar' ? 'الرئيسية' : 'Home'}
          </Link>
          
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-white"
          >
            {language === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      </div>
    </div>
  );
}
