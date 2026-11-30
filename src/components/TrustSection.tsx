import React from 'react';
import { Award, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { getUi } from '../i18n/translations';
import { Language } from '../types';

interface TrustSectionProps {
  lang: Language;
}

const ICONS = [ShieldCheck, Leaf, Award, Truck];

export const TrustSection: React.FC<TrustSectionProps> = ({ lang }) => {
  const ui = getUi(lang);

  return (
    <section className="border-y border-[#E5DDD3] bg-[#F2ECE4]/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="font-editorial text-2xl font-semibold text-[#1C1917] sm:text-3xl">
          {ui.trustHeading}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ui.trustItems.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFE8DE] text-[#8C6743]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-5">
                  <h3 className="text-sm font-semibold text-[#1C1917]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
