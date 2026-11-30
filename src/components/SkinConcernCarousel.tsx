import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CONCERN_ITEMS, getUi } from '../i18n/translations';
import { Language, SkinConcern } from '../types';
import { tText } from '../utils/format';

interface SkinConcernCarouselProps {
  lang: Language;
  selectedConcern: SkinConcern | 'all';
  onSelectConcern: (concern: SkinConcern) => void;
}

export const SkinConcernCarousel: React.FC<SkinConcernCarouselProps> = ({
  lang,
  selectedConcern,
  onSelectConcern,
}) => {
  const ui = getUi(lang);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-[#1C1917] sm:text-3xl">
            {ui.concernsHeading}
          </h2>
          <p className="mt-1 text-sm text-[#57534E]">{ui.concernsSub}</p>
        </div>
      </div>

      {/* Horizontal scrollable row on mobile, 5-column clean grid on desktop */}
      <div className="mt-7 flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
        {CONCERN_ITEMS.map((item, idx) => {
          const isActive = selectedConcern === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectConcern(item.id)}
              style={{ backgroundColor: item.tone }}
              className={`group flex min-w-[220px] flex-1 flex-col justify-between rounded-xl border p-5 text-start transition-all duration-200 hover:-translate-y-0.5 lg:min-w-0 ${
                isActive
                  ? 'border-[#A67C52] ring-1 ring-[#A67C52]'
                  : 'border-[#E5DDD3] hover:border-[#C9B9A6]'
              }`}
            >
              <div>
                <span className="text-xs font-medium text-[#8C6743] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#1C1917]">
                  {tText(item.title, lang)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                  {tText(item.subtitle, lang)}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#DFD5C8] pt-3">
                <span className="text-[11px] font-medium text-[#44403C]">
                  {tText(item.activeIngredient, lang)}
                </span>
                <ArrowIcon className="h-3.5 w-3.5 text-[#8C6743] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
