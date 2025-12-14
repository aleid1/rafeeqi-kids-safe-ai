'use client';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export default function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24'
  };

  const textSizes = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-5xl'
  };

  return (
    <div className="flex items-center gap-3">
      {/* Modern Book with Sparkle/Magic */}
      <div className={`${sizes[size]} relative flex items-center justify-center transform transition-transform hover:scale-110`}>
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Book Cover - Left Side - Solid Color */}
          <rect x="40" y="50" width="60" height="100" rx="4" fill="#14b8a6" />
          
          {/* Book Spine Shadow */}
          <rect x="95" y="50" width="8" height="100" fill="#0f766e" opacity="0.5" />
          
          {/* Book Pages - Right Side */}
          <rect x="100" y="50" width="60" height="100" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2"/>
          
          {/* Page Lines */}
          <line x1="110" y1="70" x2="150" y2="70" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
          <line x1="110" y1="80" x2="145" y2="80" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
          <line x1="110" y1="90" x2="150" y2="90" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
          <line x1="110" y1="100" x2="140" y2="100" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
          <line x1="110" y1="110" x2="150" y2="110" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
          <line x1="110" y1="120" x2="145" y2="120" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
          
          {/* Book Cover Decoration - Simple Heart/Star Icon */}
          <circle cx="70" cy="90" r="20" fill="white" opacity="0.2"/>
          <path d="M70,85 L72,90 L77,90 L73,93 L75,98 L70,95 L65,98 L67,93 L63,90 L68,90 Z" 
                fill="white" opacity="0.9"/>
          
          {/* Magic Sparkle - Top Right */}
          <g transform="translate(150, 40)">
            <path d="M0,-12 L2,-2 L12,0 L2,2 L0,12 L-2,2 L-12,0 L-2,-2 Z" 
                  fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5"/>
            <circle cx="0" cy="0" r="3" fill="#fef3c7"/>
          </g>
          
          {/* Small Sparkle - Left */}
          <g transform="translate(35, 60)">
            <path d="M0,-6 L1,-1 L6,0 L1,1 L0,6 L-1,1 L-6,0 L-1,-1 Z" 
                  fill="#fbbf24" opacity="0.8"/>
          </g>
          
          {/* Small Sparkle - Bottom */}
          <g transform="translate(130, 155)">
            <path d="M0,-6 L1,-1 L6,0 L1,1 L0,6 L-1,1 L-6,0 L-1,-1 Z" 
                  fill="#a855f7" opacity="0.8"/>
          </g>
        </svg>
      </div>
      
      {showText && (
        <div className="flex flex-col leading-none">
          {/* Arabic Name */}
          <span className={`${textSizes[size]} font-arabic font-bold text-teal-600`}>
            رفيقي
          </span>
          {/* English Name */}
          <span className="text-sm font-medium text-gray-600">
            rafeeqi
          </span>
        </div>
      )}
    </div>
  );
}
