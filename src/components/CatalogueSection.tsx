import { useMemo, useState } from 'react';
import {
  Leaf,
  MagnifyingGlass,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { getCopy } from '../i18n/translations';
import type { CategoryId, Language, Product } from '../types';

interface CatalogueSectionProps {
  lang: Language;
  products: Product[];
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const CATEGORY_IDS: CategoryId[] = [
  'tous',
  'chaussures',
  'vetements',
  'accessoires',
  'jouets',
  'autres',
];

type SortMode = 'recent' | 'price-asc' | 'price-desc' | 'co2-desc';

export function CatalogueSection({
  lang,
  products,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
}: CatalogueSectionProps) {
  const reduceMotion = useReducedMotion();
  const t = getCopy(lang);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('recent');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [modalQty, setModalQty] = useState(1);

  const getProductName = (p: Product) => (lang === 'en' && p.nameEn ? p.nameEn : p.name);
  const getProductDesc = (p: Product) =>
    lang === 'en' && p.descriptionEn ? p.descriptionEn : p.description;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchCat = selectedCategory === 'tous' || item.category === selectedCategory;
      const localizedName =
        lang === 'en' && item.nameEn ? item.nameEn : item.name;
      const localizedDesc =
        lang === 'en' && item.descriptionEn ? item.descriptionEn : item.description;
      const localizedCond = t.conditions[item.condition];
      const matchQuery =
        !q ||
        localizedName.toLowerCase().includes(q) ||
        localizedDesc.toLowerCase().includes(q) ||
        localizedCond.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceFcfa - b.priceFcfa);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceFcfa - a.priceFcfa);
    }
    if (sortBy === 'co2-desc') {
      return [...list].sort((a, b) => b.co2SavedKg - a.co2SavedKg);
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy, lang, t.conditions]);

  const openQuickView = (product: Product) => {
    setModalQty(1);
    setActiveProduct(product);
  };

  return (
    <section id="catalogue" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-[#111814] sm:text-4xl dark:text-[#F2F5F2]">
          {t.catalogue.title}
        </h2>
        <p className="mt-3 text-base text-[#4B5750] dark:text-[#9BA89F]">
          {t.catalogue.subtitle}
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-b border-[#DCE2DC] pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-[#25332B]">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.categoriesSection.title}>
          {CATEGORY_IDS.map((id) => {
            const active = selectedCategory === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(id)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-emerald-700 text-white'
                    : 'border border-[#DCE2DC] bg-white text-[#111814] hover:border-emerald-700/40 dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]'
                }`}
              >
                {t.catalogue.tabs[id]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="catalogue-search"
              className="text-xs font-medium text-[#4B5750] dark:text-[#9BA89F]"
            >
              {t.catalogue.searchLabel}
            </label>
            <div className="relative">
              <MagnifyingGlass
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#4B5750] dark:text-[#9BA89F]"
              />
              <input
                id="catalogue-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.catalogue.searchPlaceholder}
                className="w-full rounded-xl border border-[#DCE2DC] bg-white py-2 pr-3 pl-9 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none sm:w-56 dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B] dark:focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="catalogue-sort"
              className="text-xs font-medium text-[#4B5750] dark:text-[#9BA89F]"
            >
              {t.catalogue.sortLabel}
            </label>
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="rounded-xl border border-[#DCE2DC] bg-white px-3.5 py-2 text-sm text-[#111814] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2] dark:focus:border-emerald-500"
            >
              <option value="recent">{t.catalogue.sortOptions.recent}</option>
              <option value="price-asc">{t.catalogue.sortOptions.priceAsc}</option>
              <option value="price-desc">{t.catalogue.sortOptions.priceDesc}</option>
              <option value="co2-desc">{t.catalogue.sortOptions.co2Desc}</option>
            </select>
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#DCE2DC] bg-[#EEF1EC] p-12 text-center dark:border-[#25332B] dark:bg-[#141C17]">
          <p className="text-lg font-semibold text-[#111814] dark:text-[#F2F5F2]">
            {t.catalogue.emptyTitle}
          </p>
          <p className="mt-2 text-sm text-[#4B5750] dark:text-[#9BA89F]">
            {t.catalogue.emptyDesc}
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('tous');
              setSearchQuery('');
            }}
            className="mt-5 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
          >
            {t.catalogue.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.24) }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE2DC] bg-white transition-colors hover:border-emerald-700/40 dark:border-[#25332B] dark:bg-[#18221C] dark:hover:border-emerald-500/40"
            >
              <button
                type="button"
                onClick={() => openQuickView(product)}
                className="block aspect-[4/3] w-full overflow-hidden bg-[#EEF1EC] text-left dark:bg-[#141C17]"
              >
                <img
                  src={product.image}
                  onError={(e) => {
                    e.currentTarget.src = '/images/accesoire.jpg';
                  }}
                  alt={getProductName(product)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#4B5750] dark:text-[#9BA89F]">
                  <span>{t.conditions[product.condition]}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-emerald-700 dark:text-emerald-400">
                    <Leaf size={13} weight="fill" />
                    {product.co2SavedKg} kg CO2
                  </span>
                </div>

                <h3 className="mt-2 text-base font-semibold text-[#111814] dark:text-[#F2F5F2]">
                  {getProductName(product)}
                </h3>

                <p className="mt-1 line-clamp-2 text-sm text-[#4B5750] dark:text-[#9BA89F]">
                  {getProductDesc(product)}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="font-mono text-base font-semibold text-[#111814] dark:text-[#F2F5F2]">
                    {product.priceFcfa.toLocaleString('fr-FR')} FCFA
                  </span>

                  <button
                    type="button"
                    onClick={() => onAddToCart(product, 1)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-emerald-800 active:scale-[0.98]"
                  >
                    <ShoppingBag size={14} weight="bold" />
                    <span>{t.catalogue.addShort}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      <AnimatePresence>
        {activeProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C110E]/70 p-4 backdrop-blur-sm">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-modal-title"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#DCE2DC] bg-[#F7F8F6] dark:border-[#25332B] dark:bg-[#141C17]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="bg-[#EEF1EC] dark:bg-[#0C110E]">
                  <img
                    src={activeProduct.image}
                    onError={(e) => {
                      e.currentTarget.src = '/images/accesoire.jpg';
                    }}
                    alt={getProductName(activeProduct)}
                    className="h-64 w-full object-cover sm:h-full"
                  />
                </div>
                <div className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        {t.conditions[activeProduct.condition]}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProduct(null)}
                        aria-label={t.catalogue.closePreview}
                        className="rounded-full p-1 text-[#4B5750] hover:bg-[#EEF1EC] dark:text-[#9BA89F] dark:hover:bg-[#18221C]"
                      >
                        <X size={18} />
                      </button>
                    </div>
                    <h3
                      id="product-modal-title"
                      className="mt-2 text-xl font-bold text-[#111814] dark:text-[#F2F5F2]"
                    >
                      {getProductName(activeProduct)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5750] dark:text-[#9BA89F]">
                      {getProductDesc(activeProduct)}
                    </p>
                    {activeProduct.seller && (
                      <p className="mt-3 text-xs text-[#4B5750] dark:text-[#9BA89F]">
                        {t.catalogue.offeredBy} {activeProduct.seller}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 border-t border-[#DCE2DC] pt-4 dark:border-[#25332B]">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#4B5750] dark:text-[#9BA89F]">
                        {t.catalogue.quantity}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                          disabled={modalQty <= 1}
                          aria-label={t.catalogue.decQty}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE2DC] bg-white text-[#111814] disabled:opacity-40 dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2]"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center font-mono text-sm font-semibold">
                          {modalQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setModalQty((q) => q + 1)}
                          aria-label={t.catalogue.incQty}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE2DC] bg-white text-[#111814] dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2]"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm text-[#4B5750] dark:text-[#9BA89F]">
                        {t.catalogue.total}
                      </span>
                      <span className="font-mono text-lg font-bold text-[#111814] dark:text-[#F2F5F2]">
                        {(activeProduct.priceFcfa * modalQty).toLocaleString('fr-FR')} FCFA
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(activeProduct, modalQty);
                        setActiveProduct(null);
                      }}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-800 active:scale-[0.98]"
                    >
                      <ShoppingBag size={17} weight="bold" />
                      <span>{t.catalogue.addToCart}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
