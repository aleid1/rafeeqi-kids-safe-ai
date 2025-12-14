'use client';

import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations = {
  en: {
    // Landing Page
    title: 'Safe AI Chat for Children',
    subtitle: 'Give your children access to AI with complete peace of mind',
    getStarted: 'Start Free',
    learnMore: 'Learn More',
    signIn: 'Sign In',
    
    // Features
    safetyTitle: 'Super Safe',
    safetyDesc: 'Advanced filters protect kids from bad stuff',
    islamicTitle: 'Islamic Values',
    islamicDesc: 'Content follows Islamic teachings',
    parentTitle: 'Parent Control',
    parentDesc: 'You can see everything and set limits',
    
    // Chat
    chatTitle: 'AI Friend',
    chatSubtitle: 'Safe & Fun!',
    welcomeMessage: 'Hi there! Ask me anything!',
    welcomeDesc: 'I can help you learn, answer questions, and have fun!',
    typeMessage: 'Type your message...',
    send: 'Send',
    thinking: 'Thinking...',
    
    // Auth
    welcomeBack: 'Welcome Back',
    signInDesc: 'Sign in to chat with your AI friend',
    email: 'Email',
    password: 'Password',
    name: 'Name',
    age: 'Age',
    createAccount: 'Create Account',
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: 'Already have an account?',
    signUp: 'Sign up',
    imA: "I'm a...",
    parent: 'Parent',
    kid: 'Kid',
    
    // Examples
    example1: 'Help me with my homework',
    example2: 'Tell me about space',
    example3: 'Explain how plants grow',
    example4: 'Fun science experiments',
  },
  ar: {
    // Landing Page
    title: 'دردشة آمنة بالذكاء الاصطناعي للأطفال',
    subtitle: 'امنح أطفالك الوصول إلى الذكاء الاصطناعي براحة بال تامة',
    getStarted: 'ابدأ مجاناً',
    learnMore: 'اعرف المزيد',
    signIn: 'تسجيل الدخول',
    
    // Features
    safetyTitle: 'آمن جداً',
    safetyDesc: 'فلاتر متقدمة تحمي الأطفال من المحتوى السيئ',
    islamicTitle: 'القيم الإسلامية',
    islamicDesc: 'المحتوى يتبع التعاليم الإسلامية',
    parentTitle: 'التحكم الأبوي',
    parentDesc: 'يمكنك رؤية كل شيء وتعيين الحدود',
    
    // Chat
    chatTitle: 'صديق الذكاء الاصطناعي',
    chatSubtitle: 'آمن وممتع!',
    welcomeMessage: 'مرحباً! اسألني أي شيء!',
    welcomeDesc: 'يمكنني مساعدتك في التعلم، الإجابة على الأسئلة، والمرح!',
    typeMessage: 'اكتب رسالتك...',
    send: 'إرسال',
    thinking: 'أفكر...',
    
    // Auth
    welcomeBack: 'مرحباً بعودتك',
    signInDesc: 'سجل الدخول للدردشة مع صديقك الذكي',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    name: 'الاسم',
    age: 'العمر',
    createAccount: 'إنشاء حساب',
    dontHaveAccount: 'ليس لديك حساب؟',
    alreadyHaveAccount: 'لديك حساب بالفعل؟',
    signUp: 'سجل الآن',
    imA: 'أنا...',
    parent: 'والد',
    kid: 'طفل',
    
    // Examples
    example1: 'ساعدني في واجباتي المدرسية',
    example2: 'أخبرني عن الفضاء',
    example3: 'اشرح لي كيف تنمو النباتات',
    example4: 'تجارب علمية ممتعة',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
