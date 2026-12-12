import { useState } from 'react';
import { ArrowRight, Recycle } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { getCopy } from '../i18n/translations';
import type { Language } from '../types';

interface HeroProps {
  lang: Language;
}

export function Hero({ lang }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const [heroSrc, setHeroSrc] = useState(
    'https://picsum.photos/seed/erestyle-streetwear-abidjan/960/1200'
  );
  const t = getCopy(lang);

  return (
    <section
      id="accueil"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-7xl items-center px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-12 lg:pb-16"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          className="lg:col-span-7"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            {t.hero.eyebrow}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-[#111814] sm:text-5xl lg:text-6xl lg:leading-[1.06] dark:text-[#F2F5F2]">
            {t.hero.headline}
          </h1>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#4B5750] sm:text-lg dark:text-[#9BA89F]">
            {t.hero.subtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#catalogue"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-800 active:scale-[0.98]"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight size={17} weight="bold" />
            </a>
            <a
              href="#seconde-vie"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#DCE2DC] bg-white px-6 py-3.5 text-sm font-semibold text-[#111814] transition-all hover:border-emerald-700/50 active:scale-[0.98] dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2] dark:hover:border-emerald-500/50"
            >
              <Recycle size={17} weight="duotone" className="text-emerald-700 dark:text-emerald-400" />
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="overflow-hidden rounded-2xl border border-[#DCE2DC] bg-[#EEF1EC] dark:border-[#25332B] dark:bg-[#141C17]">
            <img
              src={heroSrc}
              onError={() => setHeroSrc('/images/vetement.jpg')}
              alt={t.hero.imgAlt}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
