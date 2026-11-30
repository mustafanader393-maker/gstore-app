import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/seedData';
import { getUi } from '../i18n/translations';
import { Language } from '../types';

interface HeroSectionProps {
  lang: Language;
  onShopNow: () => void;
  onExploreBestSellers: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onShopNow,
  onExploreBestSellers,
}) => {
  const ui = getUi(lang);
  const [imgError, setImgError] = useState(false);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative w-full overflow-hidden border-b border-[#E5DDD3] bg-[#EFE8DE]">
      <div className="relative mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:items-stretch">
        {/* Copy Column */}
        <div className="relative z-10 flex flex-col justify-center px-4 py-12 sm:px-6 lg:col-span-5 lg:py-20 lg:pe-10">
          <p className="text-xs font-medium tracking-wide text-[#8C6743]">
            {ui.heroKicker}
          </p>

          <h1 className="mt-3 font-editorial text-4xl font-semibold leading-[1.15] text-[#1C1917] text-balance sm:text-5xl lg:text-[52px]">
            {ui.heroTitle}
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#57534E]">
            {ui.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onShopNow}
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#1C1917] px-6 py-3.5 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#332E2B] whitespace-nowrap shrink-0"
            >
              <span>{ui.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onExploreBestSellers}
              className="inline-flex items-center rounded-lg border border-[#D4C8B8] bg-[#FAF8F5]/80 px-5 py-3.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#A67C52] hover:bg-white whitespace-nowrap shrink-0"
            >
              {ui.heroSecondaryCta}
            </button>
          </div>
        </div>

        {/* Visual Column */}
        <div className="relative min-h-[280px] sm:min-h-[380px] lg:col-span-7 lg:min-h-[520px]">
          {!imgError ? (
            <img
              src={HERO_IMAGE_PATH}
              alt={ui.heroTitle}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center lg:h-full"
            />
          ) : (
            <div className="flex h-full min-h-[320px] items-center justify-center bg-gradient-to-br from-[#EFE8DE] to-[#DFD5C8]">
              <span className="font-editorial text-3xl text-[#8C6743]">Gstore Atelier</span>
            </div>
          )}
          {/* Measured subtle edge blend on desktop */}
          <div
            className={`pointer-events-none absolute inset-y-0 hidden lg:block w-24 ${
              lang === 'ar'
                ? 'right-0 bg-gradient-to-l from-[#EFE8DE] to-transparent'
                : 'left-0 bg-gradient-to-r from-[#EFE8DE] to-transparent'
            }`}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
};
