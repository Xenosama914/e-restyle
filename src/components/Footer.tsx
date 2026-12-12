import { useState, type FormEvent } from 'react';
import { CheckCircle, PaperPlaneTilt } from '@phosphor-icons/react';
import { PARTNER_ORGS } from '../data/mockData';
import { getCopy } from '../i18n/translations';
import type { Language } from '../types';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const t = getCopy(lang);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <footer className="border-t border-[#DCE2DC] bg-[#EEF1EC] dark:border-[#25332B] dark:bg-[#141C17]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 text-lg font-semibold text-[#111814] dark:text-[#F2F5F2]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-700 text-xs font-bold text-white">
                ER
              </span>
              <span>E-ReStyle</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4B5750] dark:text-[#9BA89F]">
              {t.footer.tagline}
            </p>
            <p className="mt-6 text-xs text-[#4B5750] dark:text-[#9BA89F]">
              {t.footer.copyright}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-4">
            <div>
              <h3 className="text-sm font-semibold text-[#111814] dark:text-[#F2F5F2]">
                {t.footer.navTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5750] dark:text-[#9BA89F]">
                <li>
                  <a href="#accueil" className="hover:text-[#111814] dark:hover:text-[#F2F5F2]">
                    {t.footer.links.accueil}
                  </a>
                </li>
                <li>
                  <a href="#categories" className="hover:text-[#111814] dark:hover:text-[#F2F5F2]">
                    {t.footer.links.categories}
                  </a>
                </li>
                <li>
                  <a href="#catalogue" className="hover:text-[#111814] dark:hover:text-[#F2F5F2]">
                    {t.footer.links.catalogue}
                  </a>
                </li>
                <li>
                  <a href="#seconde-vie" className="hover:text-[#111814] dark:hover:text-[#F2F5F2]">
                    {t.footer.links.secondeVie}
                  </a>
                </li>
                <li>
                  <a href="#impact" className="hover:text-[#111814] dark:hover:text-[#F2F5F2]">
                    {t.footer.links.impact}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#111814] dark:text-[#F2F5F2]">
                {t.footer.partnersTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5750] dark:text-[#9BA89F]">
                {PARTNER_ORGS.map((org) => (
                  <li key={org.id}>{org.name}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-[#111814] dark:text-[#F2F5F2]">
              {t.footer.contactTitle}
            </h3>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="contact-name" className="text-xs font-medium text-[#4B5750] dark:text-[#9BA89F]">
                    {t.footer.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.footer.namePlaceholder}
                    className="rounded-xl border border-[#DCE2DC] bg-white px-3 py-2 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="contact-email" className="text-xs font-medium text-[#4B5750] dark:text-[#9BA89F]">
                    {t.footer.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.footer.emailPlaceholder}
                    className="rounded-xl border border-[#DCE2DC] bg-white px-3 py-2 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="contact-msg" className="text-xs font-medium text-[#4B5750] dark:text-[#9BA89F]">
                  {t.footer.msgLabel}
                </label>
                <textarea
                  id="contact-msg"
                  rows={2}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.footer.msgPlaceholder}
                  className="rounded-xl border border-[#DCE2DC] bg-white px-3 py-2 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B]"
                />
              </div>

              {sent && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle size={15} weight="fill" />
                  {t.footer.sentMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-emerald-800 active:scale-[0.98]"
              >
                <PaperPlaneTilt size={14} weight="bold" />
                <span>{t.footer.sendBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
