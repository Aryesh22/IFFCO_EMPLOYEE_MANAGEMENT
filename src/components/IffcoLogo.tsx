import React from 'react';

interface IffcoLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  isLightMode?: boolean;
  className?: string;
}

export const IffcoLogo: React.FC<IffcoLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  isLightMode = false,
  className = '',
}) => {
  // Sizing definitions
  const dimensions = {
    sm: { icon: 'w-7 h-7', text: 'text-base', sub: 'text-[9px]' },
    md: { icon: 'w-10 h-10', text: 'text-xl', sub: 'text-[11px]' },
    lg: { icon: 'w-12 h-12', text: 'text-2xl', sub: 'text-xs' },
    xl: { icon: 'w-16 h-16', text: 'text-3xl', sub: 'text-sm' },
  }[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Authentic IFFCO Sprout / Plant Symbol */}
      <div
        className={`${dimensions.icon} rounded-xl bg-gradient-to-br from-[#006633] via-[#0B7A3E] to-[#044D26] flex items-center justify-center p-1.5 shadow-md shadow-emerald-900/30 border border-emerald-400/20 relative group overflow-hidden flex-shrink-0`}
      >
        {/* Subtle inner golden glow ring */}
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-transparent pointer-events-none" />

        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-white"
        >
          {/* Base Soil / Cooperative Roots Arc */}
          <path
            d="M 20,82 C 35,92 65,92 80,82 C 72,75 28,75 20,82 Z"
            fill="#F59E0B"
          />
          {/* Central Main Crop Sprout */}
          <path
            d="M 50,15 C 50,15 35,38 35,58 C 35,68 42,75 50,75 C 58,75 65,68 65,58 C 65,38 50,15 50,15 Z"
            fill="#FFFFFF"
          />
          <path
            d="M 50,15 C 50,15 48,38 48,58 C 48,68 50,75 50,75 C 50,75 52,68 52,58 C 52,38 50,15 50,15 Z"
            fill="#D1FAE5"
          />
          {/* Left Leaf */}
          <path
            d="M 50,50 C 35,35 15,40 12,52 C 10,62 25,68 45,62 Z"
            fill="#F59E0B"
          />
          {/* Right Leaf */}
          <path
            d="M 50,50 C 65,35 85,40 88,52 C 90,62 75,68 55,62 Z"
            fill="#34D399"
          />
          {/* Outer Agricultural Sheaf Arc */}
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeDasharray="6 4"
            className="opacity-80"
          />
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`${dimensions.text} font-black tracking-wider uppercase font-sans ${
              isLightMode ? 'text-[#006633]' : 'text-white'
            }`}
          >
            IFFCO
          </span>
          <span className="text-amber-500 font-bold text-xs px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded tracking-widest uppercase">
            EMS
          </span>
        </div>

        {showSubtitle && (
          <div className="mt-1 leading-tight">
            <span
              className={`${dimensions.sub} font-semibold block ${
                isLightMode ? 'text-emerald-800' : 'text-emerald-300'
              }`}
            >
              Indian Farmers Fertiliser Cooperative Ltd.
            </span>
            <span
              className={`text-[9px] font-normal block tracking-tight ${
                isLightMode ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              भारतीय कृषक उर्वरक सहकारी लिमिटेड
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
