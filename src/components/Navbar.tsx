import { useState } from 'react';
import {
  Globe,
  List,
  Moon,
  ShoppingBag,
  Sun,
  Trophy,
  User,
  X,
} from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { getCopy } from '../i18n/translations';
import type { Language, UserProfile } from '../types';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenProfile: () => void;
  ereScore: number;
  user: UserProfile | null;
}

export function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  cartCount,
  onOpenCart,
  onOpenProfile,
  ereScore,
  user,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const t = getCopy(lang);

  const navLinks = [
    { href: '#categories', label: t.nav.categories },
    { href: '#catalogue', label: t.nav.catalogue },
    { href: '#seconde-vie', label: t.nav.secondeVie },
    { href: '#impact', label: t.nav.impact },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#DCE2DC] bg-[#F7F8F6]/90 backdrop-blur-md dark:border-[#25332B] dark:bg-[#0C110E]/90">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#accueil"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#111814] dark:text-[#F2F5F2]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-700 text-xs font-bold tracking-tighter text-white">
            ER
          </span>
          <span>E-ReStyle</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-[#4B5750] transition-colors hover:text-[#111814] dark:text-[#9BA89F] dark:hover:text-[#F2F5F2]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#impact"
            title={t.nav.scoreTooltip}
            className="hidden items-center gap-1.5 rounded-full border border-[#DCE2DC] bg-[#EEF1EC] px-3 py-1.5 text-xs font-medium text-[#111814] transition-colors hover:border-emerald-700/40 xl:inline-flex dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]"
          >
            <Trophy size={15} weight="duotone" className="text-emerald-700 dark:text-emerald-400" />
            <span className="font-mono">{ereScore} pts</span>
          </a>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.nav.switchLangAria}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DCE2DC] bg-white px-3 text-xs font-semibold uppercase text-[#111814] transition-all hover:border-emerald-700/40 active:scale-[0.98] dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]"
          >
            <Globe size={15} className="text-emerald-700 dark:text-emerald-400" />
            <span className="font-mono">{lang === 'fr' ? 'EN' : 'FR'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.nav.toggleLight : t.nav.toggleDark}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE2DC] bg-white text-[#111814] transition-transform hover:border-emerald-700/40 active:scale-95 dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            onClick={onOpenProfile}
            className="hidden items-center gap-2 rounded-full border border-[#DCE2DC] bg-white px-3.5 py-1.5 text-sm font-medium text-[#111814] transition-all hover:border-emerald-700/40 active:scale-[0.98] sm:inline-flex dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]"
          >
            <User size={16} />
            <span className="max-w-[96px] truncate whitespace-nowrap">
              {user ? user.nom.split(' ')[0] : t.nav.profileDefault}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t.nav.openCart}
            className="relative inline-flex h-9 items-center gap-2 rounded-full bg-emerald-700 px-3.5 text-sm font-medium text-white transition-all hover:bg-emerald-800 active:scale-[0.98]"
          >
            <ShoppingBag size={17} weight="bold" />
            <span className="hidden whitespace-nowrap sm:inline">{t.nav.cart}</span>
            <span className="font-mono text-xs font-semibold">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t.nav.mobileMenu}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE2DC] bg-white text-[#111814] lg:hidden dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]"
          >
            {mobileOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[#DCE2DC] bg-[#F7F8F6] px-4 py-4 lg:hidden dark:border-[#25332B] dark:bg-[#0C110E]"
          >
            <nav className="flex flex-col gap-3" aria-label={t.nav.mobileMenu}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-base font-medium text-[#111814] hover:bg-[#EEF1EC] dark:text-[#F2F5F2] dark:hover:bg-[#141C17]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenProfile();
                }}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-base font-medium text-[#111814] hover:bg-[#EEF1EC] dark:text-[#F2F5F2] dark:hover:bg-[#141C17]"
              >
                <User size={18} />
                <span>
                  {user
                    ? `${t.nav.profileMobilePrefix} (${user.nom})`
                    : t.nav.profileMobileCreate}
                </span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
