import { HandHeart, Leaf, Recycle, ShieldCheck } from '@phosphor-icons/react';
import { getCopy } from '../i18n/translations';
import type { Language } from '../types';

const ICONS = [HandHeart, Recycle, HandHeart, Leaf, HandHeart, ShieldCheck, HandHeart];

interface PartnerMarqueeProps {
  lang: Language;
}

export function PartnerMarquee({ lang }: PartnerMarqueeProps) {
  const t = getCopy(lang);
  const items = t.marquee.items.map((text, idx) => ({
    text,
    icon: ICONS[idx % ICONS.length],
  }));
  const repeated = [...items, ...items];

  return (
    <section
      aria-label={t.footer.partnersTitle}
      className="overflow-hidden border-y border-[#DCE2DC] bg-[#EEF1EC] py-4 dark:border-[#25332B] dark:bg-[#141C17]"
    >
      <div className="marquee-track">
        {repeated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.text}-${idx}`}
              className="flex shrink-0 items-center gap-2.5 border-r border-[#DCE2DC] px-6 text-sm font-medium text-[#111814] dark:border-[#25332B] dark:text-[#F2F5F2]"
            >
              <Icon size={17} weight="duotone" className="text-emerald-700 dark:text-emerald-400" />
              <span className="whitespace-nowrap">{item.text}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
