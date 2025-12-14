'use client';

import { useState, useRef, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/language-context';
import Logo from '@/components/Logo';
import Link from 'next/link';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { language, setLanguage, t, dir } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId,
          message: input,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message?.en || data.error);
        setMessages(prev => prev.slice(0, -1));
        setLoading(false);
        return;
      }

      if (!conversationId && data.conversationId) {
        setConversationId(data.conversationId);
      }

      // Simulate streaming/typewriter effect
      const fullResponse = data.response;
      let currentText = '';
      
      // Add assistant message immediately
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '',
      }]);

      // Typewriter effect
      for (let i = 0; i < fullResponse.length; i++) {
        currentText += fullResponse[i];
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].content = currentText;
          return newMessages;
        });
        await new Promise(resolve => setTimeout(resolve, 20));
      }

    } catch (err) {
      setError('Network error. Please try again.');
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center h-screen bg-white" dir={dir}>
        <div className="text-center space-y-4">
          <Logo size="lg" showText={false} />
          <p className="text-xl font-semibold text-gray-600 animate-pulse">
            {language === 'ar' ? 'جاري التحميل...' : 'Loading...'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-white" dir={dir}>
      {/* Modern Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <Logo size="sm" />
          </Link>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="text-sm text-gray-600 hover:text-gray-900 font-medium px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {language === 'en' ? 'عربي' : 'EN'}
            </button>
            <span className="text-sm font-medium text-gray-700 px-3">{session?.user?.name}</span>
            <button
              onClick={() => router.push('/parent')}
              className="text-sm text-gray-600 hover:text-gray-900 font-medium px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {language === 'ar' ? '👨‍👩‍👧 لوحة الوالدين' : '👨‍👩‍👧 Parent Dashboard'}
            </button>
          </div>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-3">
          <div className="container mx-auto flex items-center justify-between">
            <p className="text-sm font-medium text-red-600">{error}</p>
            <button onClick={() => setError(null)} className="text-red-600 hover:text-red-800 font-bold">
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="container mx-auto px-4 py-6 max-w-4xl">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
              <Logo size="lg" showText={false} />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
                {language === 'ar' ? 'مرحباً! كيف يمكنني مساعدتك؟' : 'Hi! How can I help you?'}
              </h2>
              <p className="text-lg text-gray-600 text-center max-w-2xl">
                {language === 'ar' 
                  ? 'اسألني أي شيء تريد تعلمه!'
                  : 'Ask me anything you want to learn!'}
              </p>

              {/* Example Prompts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                {[
                  { emoji: '📚', text: language === 'ar' ? 'ساعدني في واجباتي' : 'Help me with my homework' },
                  { emoji: '🌟', text: language === 'ar' ? 'علمني شيئاً جديداً' : 'Teach me something new' },
                  { emoji: '🌱', text: language === 'ar' ? 'اشرح لي عن العلوم' : 'Explain science to me' },
                  { emoji: '🔬', text: language === 'ar' ? 'أريد أن أتعلم' : 'I want to learn' },
                ].map((item, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(item.text)}
                    className="bg-white hover:bg-gray-50 border border-gray-200 hover:border-teal-300 rounded-xl p-4 text-left transition-all hover:shadow-md"
                  >
                    <span className="text-3xl mb-2 block">{item.emoji}</span>
                    <span className="text-sm font-medium text-gray-700">{item.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[80%] rounded-2xl px-6 py-4 ${
                      message.role === 'user' 
                        ? 'bg-teal-500 text-white' 
                        : 'bg-white border border-gray-200 text-gray-900'
                    }`}
                  >
                    <p className="text-base leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}

          {loading && (
            <div className="flex justify-start mt-4">
              <div className="bg-white border border-gray-200 rounded-2xl px-6 py-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                  <span className="text-sm font-medium text-gray-600">
                    {language === 'ar' ? 'يفكر...' : 'Thinking...'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modern Input Area */}
      <div className="bg-white border-t border-gray-100 px-4 py-4">
        <div className="container mx-auto max-w-4xl">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Type your message...'}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
              disabled={loading}
              dir={dir}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="btn-primary-modern disabled:opacity-50 disabled:cursor-not-allowed px-6"
            >
              {language === 'ar' ? 'إرسال' : 'Send'}
            </button>
          </form>
          <p className="text-center text-xs text-gray-500 mt-2">
            {language === 'ar' ? '🛡️ محمي بفلاتر متقدمة • 🔒 مشفر' : '🛡️ Protected by advanced filters • 🔒 Encrypted'}
          </p>
        </div>
      </div>
    </div>
  );
}
