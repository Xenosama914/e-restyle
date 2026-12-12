import { useState } from 'react';
import {
  CheckCircle,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Trash,
  X,
} from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { getCopy } from '../i18n/translations';
import type { CartItem, Language } from '../types';

interface CartDrawerProps {
  lang: Language;
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  lang,
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const reduceMotion = useReducedMotion();
  const t = getCopy(lang);
  const [orderDone, setOrderDone] = useState(false);

  const totalFcfa = items.reduce(
    (sum, item) => sum + item.product.priceFcfa * item.quantity,
    0
  );
  const totalCo2 = items.reduce(
    (sum, item) => sum + item.product.co2SavedKg * item.quantity,
    0
  );

  const handleConfirm = () => {
    onCheckout();
    setOrderDone(true);
    setTimeout(() => {
      setOrderDone(false);
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#0C110E]/60 backdrop-blur-sm">
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t.cart.title}
            initial={reduceMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reduceMotion ? undefined : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="flex h-full w-full max-w-md flex-col border-l border-[#DCE2DC] bg-[#F7F8F6] dark:border-[#25332B] dark:bg-[#0C110E]"
          >
            <div className="flex items-center justify-between border-b border-[#DCE2DC] px-6 py-4 dark:border-[#25332B]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={20} weight="duotone" className="text-emerald-700 dark:text-emerald-400" />
                <h2 className="text-lg font-bold text-[#111814] dark:text-[#F2F5F2]">
                  {t.cart.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.cart.close}
                className="rounded-full p-1.5 text-[#4B5750] hover:bg-[#EEF1EC] dark:text-[#9BA89F] dark:hover:bg-[#141C17]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {orderDone ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CheckCircle size={48} weight="fill" className="text-emerald-700 dark:text-emerald-400" />
                  <h3 className="mt-4 text-xl font-bold text-[#111814] dark:text-[#F2F5F2]">
                    {t.cart.orderDoneTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5750] dark:text-[#9BA89F]">
                    {t.cart.orderDoneDesc}
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag size={40} className="text-[#4B5750] dark:text-[#9BA89F]" />
                  <p className="mt-4 text-base font-semibold text-[#111814] dark:text-[#F2F5F2]">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="mt-1 text-sm text-[#4B5750] dark:text-[#9BA89F]">
                    {t.cart.emptyDesc}
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map(({ product, quantity }) => {
                    const productName =
                      lang === 'en' && product.nameEn ? product.nameEn : product.name;
                    return (
                      <li
                        key={product.id}
                        className="flex gap-4 rounded-2xl border border-[#DCE2DC] bg-white p-3.5 dark:border-[#25332B] dark:bg-[#18221C]"
                      >
                        <img
                          src={product.image}
                          onError={(e) => {
                            e.currentTarget.src = '/images/accesoire.jpg';
                          }}
                          alt={productName}
                          className="h-20 w-20 shrink-0 rounded-xl object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[#111814] dark:text-[#F2F5F2]">
                              {productName}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label={`${t.cart.removeItem} ${productName}`}
                              className="text-[#4B5750] hover:text-red-600 dark:text-[#9BA89F]"
                            >
                              <Trash size={16} />
                            </button>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, quantity - 1)}
                                aria-label={t.cart.decQty}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DCE2DC] bg-[#F7F8F6] dark:border-[#25332B] dark:bg-[#141C17]"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-5 text-center font-mono text-xs font-semibold">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, quantity + 1)}
                                aria-label={t.cart.incQty}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DCE2DC] bg-[#F7F8F6] dark:border-[#25332B] dark:bg-[#141C17]"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-semibold text-[#111814] dark:text-[#F2F5F2]">
                              {(product.priceFcfa * quantity).toLocaleString('fr-FR')} FCFA
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && !orderDone && (
              <div className="border-t border-[#DCE2DC] bg-white p-6 dark:border-[#25332B] dark:bg-[#141C17]">
                <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Leaf size={15} weight="fill" />
                    {t.cart.co2SavedOrder}
                  </span>
                  <span className="font-mono font-semibold">{totalCo2.toFixed(1)} kg</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#4B5750] dark:text-[#9BA89F]">
                    {t.cart.totalDue}
                  </span>
                  <span className="font-mono text-xl font-bold text-[#111814] dark:text-[#F2F5F2]">
                    {totalFcfa.toLocaleString('fr-FR')} FCFA
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="mt-4 w-full rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-800 active:scale-[0.98]"
                >
                  {t.cart.checkoutBtn}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
