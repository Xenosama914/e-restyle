import { useState, type FormEvent } from 'react';
import { SignOut, UserCheck, X } from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { getCopy } from '../i18n/translations';
import type { Language, UserProfile } from '../types';

interface ProfileModalProps {
  lang: Language;
  open: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onSaveUser: (profile: UserProfile) => void;
  onLogout: () => void;
}

export function ProfileModal({
  lang,
  open,
  onClose,
  user,
  onSaveUser,
  onLogout,
}: ProfileModalProps) {
  const reduceMotion = useReducedMotion();
  const t = getCopy(lang);
  const [nom, setNom] = useState(user?.nom ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [localisation, setLocalisation] = useState(user?.localisation ?? '');
  const [profession, setProfession] = useState(user?.profession ?? '');
  const [carte, setCarte] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (
      !nom.trim() ||
      !email.trim() ||
      !localisation.trim() ||
      !profession.trim() ||
      carte.trim().length < 4
    ) {
      setError(t.profile.error);
      return;
    }
    const masked = '**** **** **** ' + carte.trim().slice(-4);
    onSaveUser({
      nom: nom.trim(),
      email: email.trim(),
      localisation: localisation.trim(),
      profession: profession.trim(),
      carte: masked,
    });
    setCarte('');
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C110E]/70 p-4 backdrop-blur-sm">
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-modal-title"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md rounded-2xl border border-[#DCE2DC] bg-[#F7F8F6] p-6 dark:border-[#25332B] dark:bg-[#141C17]"
          >
            <div className="flex items-center justify-between border-b border-[#DCE2DC] pb-4 dark:border-[#25332B]">
              <h2
                id="profile-modal-title"
                className="text-xl font-bold text-[#111814] dark:text-[#F2F5F2]"
              >
                {user ? t.profile.titleActive : t.profile.titleCreate}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.profile.close}
                className="rounded-full p-1 text-[#4B5750] hover:bg-[#EEF1EC] dark:text-[#9BA89F] dark:hover:bg-[#18221C]"
              >
                <X size={20} />
              </button>
            </div>

            {user ? (
              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  <UserCheck size={18} weight="fill" />
                  <span>{t.profile.savedBadge}</span>
                </div>

                <dl className="space-y-2.5 rounded-2xl border border-[#DCE2DC] bg-white p-4 text-sm dark:border-[#25332B] dark:bg-[#18221C]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#4B5750] dark:text-[#9BA89F]">{t.profile.labels.nom}</dt>
                    <dd className="font-medium text-[#111814] dark:text-[#F2F5F2]">{user.nom}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#4B5750] dark:text-[#9BA89F]">{t.profile.labels.email}</dt>
                    <dd className="font-medium text-[#111814] dark:text-[#F2F5F2]">{user.email}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#4B5750] dark:text-[#9BA89F]">
                      {t.profile.labels.localisation}
                    </dt>
                    <dd className="font-medium text-[#111814] dark:text-[#F2F5F2]">
                      {user.localisation}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#4B5750] dark:text-[#9BA89F]">
                      {t.profile.labels.profession}
                    </dt>
                    <dd className="font-medium text-[#111814] dark:text-[#F2F5F2]">
                      {user.profession}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#4B5750] dark:text-[#9BA89F]">{t.profile.labels.carte}</dt>
                    <dd className="font-mono text-xs font-medium text-[#111814] dark:text-[#F2F5F2]">
                      {user.carte}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={onLogout}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-red-300 bg-red-50 px-5 py-3 text-sm font-semibold text-red-800 transition-colors hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                >
                  <SignOut size={17} />
                  <span>{t.profile.logout}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prof-nom" className="text-xs font-medium text-[#111814] dark:text-[#F2F5F2]">
                    {t.profile.labels.nom}
                  </label>
                  <input
                    id="prof-nom"
                    type="text"
                    required
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder={t.profile.placeholders.nom}
                    className="rounded-xl border border-[#DCE2DC] bg-white px-3.5 py-2.5 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prof-email" className="text-xs font-medium text-[#111814] dark:text-[#F2F5F2]">
                    {t.profile.labels.email}
                  </label>
                  <input
                    id="prof-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.profile.placeholders.email}
                    className="rounded-xl border border-[#DCE2DC] bg-white px-3.5 py-2.5 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="prof-loc" className="text-xs font-medium text-[#111814] dark:text-[#F2F5F2]">
                      {t.profile.labels.localisation}
                    </label>
                    <input
                      id="prof-loc"
                      type="text"
                      required
                      value={localisation}
                      onChange={(e) => setLocalisation(e.target.value)}
                      placeholder={t.profile.placeholders.localisation}
                      className="rounded-xl border border-[#DCE2DC] bg-white px-3.5 py-2.5 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B]"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="prof-job" className="text-xs font-medium text-[#111814] dark:text-[#F2F5F2]">
                      {t.profile.labels.profession}
                    </label>
                    <input
                      id="prof-job"
                      type="text"
                      required
                      value={profession}
                      onChange={(e) => setProfession(e.target.value)}
                      placeholder={t.profile.placeholders.profession}
                      className="rounded-xl border border-[#DCE2DC] bg-white px-3.5 py-2.5 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prof-card" className="text-xs font-medium text-[#111814] dark:text-[#F2F5F2]">
                    {t.profile.labels.carteInput}
                  </label>
                  <input
                    id="prof-card"
                    type="text"
                    required
                    value={carte}
                    onChange={(e) => setCarte(e.target.value)}
                    placeholder="4532 8901 2234 5678"
                    className="rounded-xl border border-[#DCE2DC] bg-white px-3.5 py-2.5 font-mono text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#18221C] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B]"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700 dark:text-red-400">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-800 active:scale-[0.98]"
                >
                  {t.profile.submit}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
