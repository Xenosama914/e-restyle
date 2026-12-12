import { ArrowUpRight } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { CATEGORY_CARDS } from '../data/mockData';
import { getCopy } from '../i18n/translations';
import type { CategoryId, Language } from '../types';

interface CategoriesBentoProps {
  lang: Language;
  onSelectCategory: (category: CategoryId) => void;
  countsByCategory: Record<string, number>;
}

export function CategoriesBento({
  lang,
  onSelectCategory,
  countsByCategory,
}: CategoriesBentoProps) {
  const reduceMotion = useReducedMotion();
  const t = getCopy(lang);

  const handleChoose = (id: CategoryId) => {
    onSelectCategory(id);
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  };

  const labelOf = (card: (typeof CATEGORY_CARDS)[number]) =>
    lang === 'fr' ? card.labelFr : card.labelEn;
  const subOf = (card: (typeof CATEGORY_CARDS)[number]) =>
    lang === 'fr' ? card.subtitleFr : card.subtitleEn;

  const shoes = CATEGORY_CARDS[0];
  const clothes = CATEGORY_CARDS[1];
  const accessories = CATEGORY_CARDS[2];
  const toys = CATEGORY_CARDS[3];
  const others = CATEGORY_CARDS[4];

  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-[#111814] sm:text-4xl dark:text-[#F2F5F2]">
          {t.categoriesSection.title}
        </h2>
        <p className="mt-3 text-base text-[#4B5750] dark:text-[#9BA89F]">
          {t.categoriesSection.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <motion.button
          type="button"
          onClick={() => handleChoose(shoes.id)}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE2DC] bg-white text-left transition-colors hover:border-emerald-700/50 md:col-span-6 md:row-span-2 dark:border-[#25332B] dark:bg-[#18221C] dark:hover:border-emerald-500/50"
        >
          <div className="w-full flex-1 overflow-hidden bg-[#EEF1EC] dark:bg-[#141C17]">
            <img
              src={shoes.image}
              alt={labelOf(shoes)}
              className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-full md:min-h-[320px]"
            />
          </div>
          <div className="flex items-center justify-between gap-4 p-6">
            <div>
              <h3 className="text-xl font-semibold text-[#111814] dark:text-[#F2F5F2]">
                {labelOf(shoes)}
              </h3>
              <p className="mt-1 text-sm text-[#4B5750] dark:text-[#9BA89F]">{subOf(shoes)}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span>
                {countsByCategory[shoes.id] ?? 0} {t.categoriesSection.articlesUnit}
              </span>
              <ArrowUpRight size={16} />
            </div>
          </div>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handleChoose(clothes.id)}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="group grid overflow-hidden rounded-2xl border border-[#DCE2DC] bg-[#EEF1EC] text-left transition-colors hover:border-emerald-700/50 sm:grid-cols-2 md:col-span-6 dark:border-[#25332B] dark:bg-[#141C17] dark:hover:border-emerald-500/50"
        >
          <div className="overflow-hidden">
            <img
              src={clothes.image}
              alt={labelOf(clothes)}
              className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
            />
          </div>
          <div className="flex flex-col justify-between p-6">
            <div>
              <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {countsByCategory[clothes.id] ?? 0} {t.categoriesSection.articlesUnit}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-[#111814] dark:text-[#F2F5F2]">
                {labelOf(clothes)}
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5750] dark:text-[#9BA89F]">
                {subOf(clothes)}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111814] dark:text-[#F2F5F2]">
              <span>{t.categoriesSection.viewSection}</span>
              <ArrowUpRight size={16} />
            </span>
          </div>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handleChoose(accessories.id)}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE2DC] bg-white text-left transition-colors hover:border-emerald-700/50 md:col-span-3 dark:border-[#25332B] dark:bg-[#18221C] dark:hover:border-emerald-500/50"
        >
          <div className="h-44 w-full overflow-hidden bg-[#EEF1EC] dark:bg-[#141C17]">
            <img
              src={accessories.image}
              alt={labelOf(accessories)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <h3 className="text-lg font-semibold text-[#111814] dark:text-[#F2F5F2]">
              {labelOf(accessories)}
            </h3>
            <div className="mt-3 flex items-center justify-between font-mono text-xs text-emerald-700 dark:text-emerald-400">
              <span>
                {countsByCategory[accessories.id] ?? 0} {t.categoriesSection.articlesUnit}
              </span>
              <ArrowUpRight size={15} />
            </div>
          </div>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handleChoose(toys.id)}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE2DC] bg-white text-left transition-colors hover:border-emerald-700/50 md:col-span-3 dark:border-[#25332B] dark:bg-[#18221C] dark:hover:border-emerald-500/50"
        >
          <div className="h-44 w-full overflow-hidden bg-[#EEF1EC] dark:bg-[#141C17]">
            <img
              src={toys.image}
              alt={labelOf(toys)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <h3 className="text-lg font-semibold text-[#111814] dark:text-[#F2F5F2]">
              {labelOf(toys)}
            </h3>
            <div className="mt-3 flex items-center justify-between font-mono text-xs text-emerald-700 dark:text-emerald-400">
              <span>
                {countsByCategory[toys.id] ?? 0} {t.categoriesSection.articlesUnit}
              </span>
              <ArrowUpRight size={15} />
            </div>
          </div>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handleChoose(others.id)}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="group flex flex-col items-stretch overflow-hidden rounded-2xl border border-[#DCE2DC] bg-emerald-950 text-left text-white transition-colors hover:border-emerald-500/70 sm:flex-row md:col-span-12"
        >
          <div className="h-44 w-full shrink-0 overflow-hidden sm:h-auto sm:w-64">
            <img
              src={others.image}
              alt={labelOf(others)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center p-6 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-white">{labelOf(others)}</h3>
                <p className="mt-1 text-sm text-emerald-100/80">{subOf(others)}</p>
              </div>
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white">
                <span>
                  {countsByCategory[others.id] ?? 0} {t.categoriesSection.articlesUnit}
                </span>
                <ArrowUpRight size={15} />
              </span>
            </div>
          </div>
        </motion.button>
      </div>
    </section>
  );
}
