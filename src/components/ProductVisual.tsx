import React, { useState } from 'react';
import { GalleryFrame, Language } from '../types';
import { tText } from '../utils/format';

interface ProductVisualProps {
  frame: GalleryFrame;
  lang: Language;
  className?: string;
  compact?: boolean;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  frame,
  lang,
  className = '',
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (frame.type === 'image' && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#F2ECE4] ${className}`}>
        <img
          src={frame.src}
          alt={tText(frame.alt, lang)}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
            frame.zoom ? 'scale-125 object-center' : ''
          }`}
        />
      </div>
    );
  }

  if (frame.type === 'botanical') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-[#EFE8DE] p-5 text-[#1C1917] ${className}`}
      >
        <div className="flex items-center justify-between border-b border-[#D8CFC2] pb-2.5">
          <span className="text-[11px] font-medium tracking-wider text-[#8C6743] uppercase">
            Gstore Atelier
          </span>
          <span className="text-[11px] text-[#57534E]">pH 5.5 · Clean</span>
        </div>

        <div className="my-auto py-3">
          <h4 className="font-editorial text-xl font-semibold text-[#1C1917] sm:text-2xl">
            {tText(frame.title, lang)}
          </h4>
          <ul className="mt-3 space-y-1.5">
            {frame.actives.map((act) => (
              <li
                key={act}
                className="flex items-center gap-2 text-xs text-[#44403C] sm:text-sm"
              >
                <span className="h-1 w-1 rounded-full bg-[#A67C52]" aria-hidden="true" />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="border-t border-[#D8CFC2] pt-2.5 text-xs leading-relaxed text-[#57534E]">
          {tText(frame.note, lang)}
        </p>
      </div>
    );
  }

  // Bespoke studio architectural packaging renderings for secondary SKUs & graceful fallbacks
  const variant = frame.type === 'studio' ? frame.variant : 'clarifying-drops';
  const shadeHex = frame.type === 'studio' && frame.shadeHex ? frame.shadeHex : '#DFC5AD';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5F0E8] via-[#EFE8DE] to-[#E5DDD2] ${className}`}
    >
      {/* Subtle stone plinth shadow */}
      <div
        className="absolute bottom-[14%] h-3 w-[48%] rounded-full bg-[#B9AB99]/35 blur-[4px]"
        aria-hidden="true"
      />
      {/* Travertine pedestal step */}
      <div
        className="absolute bottom-0 inset-x-0 h-[18%] border-t border-[#DFD5C8] bg-[#E8DFD3]"
        aria-hidden="true"
      />

      {variant === 'clarifying-drops' && (
        <svg
          viewBox="0 0 200 220"
          className={`relative z-10 ${compact ? 'h-4/5 w-4/5' : 'h-[78%] w-[78%]'}`}
          aria-label="Gstore Clarifying Niacinamide Bottle"
        >
          <defs>
            <linearGradient id="frostedGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#F1EBE2" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#DDD3C5" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="goldCollar" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8E6943" />
              <stop offset="45%" stopColor="#D6B993" />
              <stop offset="100%" stopColor="#9A734B" />
            </linearGradient>
          </defs>
          {/* Pipette bulb */}
          <rect x="89" y="22" width="22" height="32" rx="11" fill="#F6F2EB" stroke="#D5CBBF" strokeWidth="1" />
          {/* Brushed gold collar */}
          <rect x="80" y="48" width="40" height="22" rx="3" fill="url(#goldCollar)" />
          {/* Bottle neck */}
          <rect x="84" y="70" width="32" height="10" fill="#E6DDD1" />
          {/* Frosted glass body */}
          <path
            d="M64 88 C64 80 74 78 84 78 L116 78 C126 78 136 80 136 88 L136 176 C136 183 130 188 122 188 L78 188 C70 188 64 183 64 176 Z"
            fill="url(#frostedGlass)"
            stroke="#D6CCC0"
            strokeWidth="1.2"
          />
          {/* Inner liquid */}
          <rect x="68" y="104" width="64" height="79" rx="6" fill="#E9E2D8" opacity="0.55" />
          {/* Minimalist label */}
          <rect x="72" y="108" width="56" height="58" rx="2" fill="#FAF8F5" stroke="#E4DBD0" strokeWidth="0.8" />
          <text x="100" y="128" textAnchor="middle" fontSize="9" fontWeight="600" fill="#1C1917" letterSpacing="1.4">
            GSTORE
          </text>
          <text x="100" y="142" textAnchor="middle" fontSize="6.5" fill="#57534E">
            NIACINAMIDE 10%
          </text>
          <text x="100" y="153" textAnchor="middle" fontSize="5.5" fill="#A67C52">
            + ZINC PCA · 30ML
          </text>
        </svg>
      )}

      {variant === 'milk-cleanser' && (
        <svg
          viewBox="0 0 200 220"
          className={`relative z-10 ${compact ? 'h-4/5 w-4/5' : 'h-[78%] w-[78%]'}`}
          aria-label="Gstore Chamomile Milk Cleanser Bottle"
        >
          <defs>
            <linearGradient id="porcelainBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EFE9DF" />
              <stop offset="35%" stopColor="#FCFBF9" />
              <stop offset="100%" stopColor="#E1D8CA" />
            </linearGradient>
            <linearGradient id="roseGoldPump" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9C7367" />
              <stop offset="50%" stopColor="#D8B3A7" />
              <stop offset="100%" stopColor="#8F675C" />
            </linearGradient>
          </defs>
          {/* Pump nozzle */}
          <path d="M94 26 L128 26 L128 33 L106 34 L106 44 L94 44 Z" fill="url(#roseGoldPump)" />
          <rect x="86" y="44" width="28" height="18" rx="2" fill="url(#roseGoldPump)" />
          {/* Cylindrical bottle */}
          <rect
            x="64"
            y="62"
            width="72"
            height="126"
            rx="14"
            fill="url(#porcelainBody)"
            stroke="#D6CCC0"
            strokeWidth="1.2"
          />
          <rect x="72" y="92" width="56" height="72" rx="2" fill="#FAF8F5" stroke="#E4DBD0" strokeWidth="0.8" />
          <text x="100" y="114" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1C1917" letterSpacing="1.5">
            GSTORE
          </text>
          <text x="100" y="130" textAnchor="middle" fontSize="6.5" fill="#57534E">
            CHAMOMILE MILK
          </text>
          <text x="100" y="142" textAnchor="middle" fontSize="6" fill="#57534E">
            CLEANSER
          </text>
          <text x="100" y="154" textAnchor="middle" fontSize="5.5" fill="#A67C52">
            pH 5.5 · 150ML
          </text>
        </svg>
      )}

      {variant === 'mineral-veil' && (
        <svg
          viewBox="0 0 200 220"
          className={`relative z-10 ${compact ? 'h-4/5 w-4/5' : 'h-[78%] w-[78%]'}`}
          aria-label="Gstore Mineral Skin Veil Tube"
        >
          <defs>
            <linearGradient id="champagneTube" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E4D6C5" />
              <stop offset="40%" stopColor="#F7EFE6" />
              <stop offset="100%" stopColor="#D6C4AF" />
            </linearGradient>
          </defs>
          {/* Sleek inverted tube */}
          <path
            d="M62 42 L138 42 L130 156 L70 156 Z"
            fill="url(#champagneTube)"
            stroke="#CDBEA9"
            strokeWidth="1.2"
          />
          {/* Top crimp */}
          <rect x="60" y="34" width="80" height="10" rx="2" fill="#EADFD2" stroke="#CDBEA9" strokeWidth="1" />
          {/* Brushed gold cap */}
          <rect x="76" y="156" width="48" height="30" rx="4" fill="#B38B62" />
          <text x="100" y="84" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1C1917" letterSpacing="1.6">
            GSTORE
          </text>
          <text x="100" y="100" textAnchor="middle" fontSize="6.5" fill="#57534E">
            MINERAL SKIN VEIL
          </text>
          <text x="100" y="112" textAnchor="middle" fontSize="6" fill="#8C6743">
            SPF 30 · 40ML
          </text>
          {/* Swatch smear next to tube */}
          <ellipse cx="146" cy="176" rx="22" ry="9" fill={shadeHex} opacity="0.92" />
        </svg>
      )}
    </div>
  );
};
