import React from 'react';

interface LogoProps {
  variant?: 'full' | 'icon' | 'text';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'auto';
}

export default function Logo({ variant = 'full', className = '', size = 'md' }: LogoProps) {
  // Map size classes to width/height properties
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
    auto: 'w-full h-auto'
  };

  const selectedSize = sizeClasses[size];

  // Metallic luxury gold gradient stops matching the user's uploaded logo perfectly
  const GoldGradientDef = () => (
    <defs>
      <linearGradient id="logoGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#B28F27" />
        <stop offset="25%" stopColor="#E4C15B" />
        <stop offset="50%" stopColor="#F6F1CE" />
        <stop offset="75%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#9A7B1C" />
      </linearGradient>
      <linearGradient id="logoGoldGradientText" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F6F1CE" />
        <stop offset="40%" stopColor="#D4AF37" />
        <stop offset="70%" stopColor="#B28F27" />
        <stop offset="100%" stopColor="#8A6A12" />
      </linearGradient>
      <linearGradient id="premiumSilverGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#A3A3A3" />
        <stop offset="50%" stopColor="#E5E5E5" />
        <stop offset="100%" stopColor="#A3A3A3" />
      </linearGradient>
    </defs>
  );

  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 100 100"
        className={`${selectedSize} ${className}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        id="jkb-logo-icon"
      >
        <GoldGradientDef />
        
        {/* Roofline */}
        <path
          d="M 15,48 L 50,18 L 85,48"
          stroke="url(#logoGoldGradient)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Chimney */}
        <path
          d="M 33,26 L 33,34"
          stroke="url(#logoGoldGradient)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Window (2x2 grid) */}
        <rect x="44.5" y="32" width="4.5" height="4.5" fill="url(#logoGoldGradient)" />
        <rect x="51" y="32" width="4.5" height="4.5" fill="url(#logoGoldGradient)" />
        <rect x="44.5" y="38.5" width="4.5" height="4.5" fill="url(#logoGoldGradient)" />
        <rect x="51" y="38.5" width="4.5" height="4.5" fill="url(#logoGoldGradient)" />

        {/* Bold Initials under the roof */}
        <text
          x="50"
          y="76"
          textAnchor="middle"
          fill="url(#logoGoldGradientText)"
          className="font-serif font-black"
          fontSize="23"
          fontWeight="900"
          letterSpacing="0.02em"
        >
          JN
        </text>

        {/* Tiny underline decorative marker */}
        <circle cx="50" cy="88" r="1.5" fill="url(#logoGoldGradient)" />
        <line x1="42" y1="88" x2="46" y2="88" stroke="url(#logoGoldGradient)" strokeWidth="0.8" />
        <line x1="54" y1="88" x2="58" y2="88" stroke="url(#logoGoldGradient)" strokeWidth="0.8" />
      </svg>
    );
  }

  if (variant === 'text') {
    return (
      <div className={`flex flex-col ${className}`} id="jkb-logo-text">
        <span className="font-heading font-black tracking-[0.05em] text-[#D4AF37] text-lg sm:text-xl uppercase block leading-none">
          JKB NUEL
        </span>
        <span className="text-[9px] text-zinc-400 font-sans tracking-[0.2em] uppercase font-bold mt-0.5 block">
          Enterprises
        </span>
      </div>
    );
  }

  // Full brand Logo as a premium SVG vector illustration
  return (
    <svg
      viewBox="0 0 240 200"
      className={`${selectedSize} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      id="jkb-logo-full"
    >
      <GoldGradientDef />

      {/* 1. Elegant Roofline */}
      <path
        d="M 40,65 L 120,25 L 200,65"
        stroke="url(#logoGoldGradient)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* 2. Chimney */}
      <path
        d="M 82,32 L 82,44"
        stroke="url(#logoGoldGradient)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* 3. Luxury Window (2x2 format) */}
      <rect x="110.5" y="44" width="8" height="8" fill="url(#logoGoldGradient)" />
      <rect x="121.5" y="44" width="8" height="8" fill="url(#logoGoldGradient)" />
      <rect x="110.5" y="55" width="8" height="8" fill="url(#logoGoldGradient)" />
      <rect x="121.5" y="55" width="8" height="8" fill="url(#logoGoldGradient)" />

      {/* 4. "JKB" - Bold Gold Serif */}
      <text
        x="120"
        y="108"
        textAnchor="middle"
        fill="url(#logoGoldGradientText)"
        className="font-serif font-bold text-white"
        fontSize="46"
        fontWeight="bold"
        letterSpacing="0.04em"
      >
        JKB
      </text>

      {/* 5. "NUEL" - Styled Luxury Gold Serif */}
      <text
        x="120"
        y="148"
        textAnchor="middle"
        fill="url(#logoGoldGradientText)"
        className="font-serif font-bold text-white"
        fontSize="44"
        fontWeight="bold"
        letterSpacing="0.04em"
      >
        NUEL
      </text>

      {/* 6. "ENTERPRISES" - Tracked Sophisticated Silver-Bronze */}
      <text
        x="120"
        y="170"
        textAnchor="middle"
        fill="url(#premiumSilverGradient)"
        className="font-sans font-bold"
        fontSize="12.5"
        fontWeight="bold"
        letterSpacing="0.25em"
      >
        ENTERPRISES
      </text>

      {/* 7. Underline scroll with precise central diamond */}
      <path
        d="M 52,184 Q 120,185.5 188,184"
        stroke="url(#logoGoldGradient)"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Center diamond marker */}
      <polygon
        points="120,181 123,184 120,187 117,184"
        fill="url(#logoGoldGradient)"
      />
    </svg>
  );
}
