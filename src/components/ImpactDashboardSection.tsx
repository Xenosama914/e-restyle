import { useState } from 'react';
import {
  Check,
  HandHeart,
  Leaf,
  Recycle,
  ShareNetwork,
  ShoppingBag,
  Trophy,
} from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { getCopy } from '../i18n/translations';
import type {
  EcoActivityLog,
  ImpactStats,
  Language,
  LeaderboardEntry,
} from '../types';

interface ImpactDashboardSectionProps {
  lang: Language;
  impact: ImpactStats;
  ereScore: number;
  leaderboard: LeaderboardEntry[];
  recentLogs: EcoActivityLog[];
  completedActions: Record<string, boolean>;
  onCompleteQuest: (actionId: 'share' | 'don' | 'weekly', points: number, label: string) => void;
}

export function ImpactDashboardSection({
  lang,
  impact,
  ereScore,
  leaderboard,
  recentLogs,
  completedActions,
  onCompleteQuest,
}: ImpactDashboardSectionProps) {
  const reduceMotion = useReducedMotion();
  const t = getCopy(lang);
  const [feedback, setFeedback] = useState('');

  const totalActions = impact.recyclages + impact.dons + impact.ventes;
  const maxMonthCo2 = Math.max(...impact.monthlyCo2.map((m) => m.value), 1);

  const handleShare = async () => {
    if (completedActions.share) {
      setFeedback(t.impact.shareAlready);
      return;
    }
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: t.pageTitle,
          text: t.hero.subtext,
          url,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }
      onCompleteQuest('share', 10, t.impact.questLogs.share);
      setFeedback(t.impact.shareSuccess);
    } catch {
      setFeedback(t.impact.shareCancelled);
    }
  };

  return (
    <section id="impact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-[#111814] sm:text-4xl dark:text-[#F2F5F2]">
          {t.impact.title}
        </h2>
        <p className="mt-3 text-base text-[#4B5750] dark:text-[#9BA89F]">
          {t.impact.subtitle}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-[#DCE2DC] bg-white p-5 dark:border-[#25332B] dark:bg-[#18221C]">
              <Leaf size={20} weight="duotone" className="text-emerald-700 dark:text-emerald-400" />
              <p className="mt-3 font-mono text-2xl font-bold text-[#111814] dark:text-[#F2F5F2]">
                {impact.co2PreservedKg.toLocaleString('fr-FR')} kg
              </p>
              <p className="mt-1 text-xs text-[#4B5750] dark:text-[#9BA89F]">
                {t.impact.co2Preserved}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE2DC] bg-white p-5 dark:border-[#25332B] dark:bg-[#18221C]">
              <Recycle size={20} weight="duotone" className="text-emerald-700 dark:text-emerald-400" />
              <p className="mt-3 font-mono text-2xl font-bold text-[#111814] dark:text-[#F2F5F2]">
                {impact.recyclages}
              </p>
              <p className="mt-1 text-xs text-[#4B5750] dark:text-[#9BA89F]">
                {t.impact.recyclages} ({totalActions ? Math.round((impact.recyclages / totalActions) * 100) : 0}%)
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE2DC] bg-white p-5 dark:border-[#25332B] dark:bg-[#18221C]">
              <HandHeart size={20} weight="duotone" className="text-emerald-700 dark:text-emerald-400" />
              <p className="mt-3 font-mono text-2xl font-bold text-[#111814] dark:text-[#F2F5F2]">
                {impact.dons}
              </p>
              <p className="mt-1 text-xs text-[#4B5750] dark:text-[#9BA89F]">
                {t.impact.dons} ({totalActions ? Math.round((impact.dons / totalActions) * 100) : 0}%)
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE2DC] bg-white p-5 dark:border-[#25332B] dark:bg-[#18221C]">
              <ShoppingBag size={20} weight="duotone" className="text-emerald-700 dark:text-emerald-400" />
              <p className="mt-3 font-mono text-2xl font-bold text-[#111814] dark:text-[#F2F5F2]">
                {impact.ventes}
              </p>
              <p className="mt-1 text-xs text-[#4B5750] dark:text-[#9BA89F]">
                {t.impact.ventes} ({totalActions ? Math.round((impact.ventes / totalActions) * 100) : 0}%)
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE2DC] bg-white p-6 dark:border-[#25332B] dark:bg-[#18221C]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-[#111814] dark:text-[#F2F5F2]">
                  {t.impact.chartTitle}
                </h3>
                <p className="text-xs text-[#4B5750] dark:text-[#9BA89F]">
                  {t.impact.chartSubtitle}
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {t.impact.chartRange}
              </span>
            </div>

            <div className="mt-8 grid h-48 grid-cols-6 items-end gap-3 sm:gap-5">
              {impact.monthlyCo2.map((entry, idx) => {
                const heightPct = Math.max(16, Math.round((entry.value / maxMonthCo2) * 100));
                const monthLabel = t.impact.months[idx] ?? entry.month;
                return (
                  <div key={entry.month} className="flex h-full flex-col items-center justify-end gap-2">
                    <span className="font-mono text-xs text-[#4B5750] dark:text-[#9BA89F]">
                      {entry.value}
                    </span>
                    <motion.div
                      initial={reduceMotion ? false : { scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.05 }}
                      style={{ height: `${heightPct}%`, originY: 1 }}
                      className="w-full max-w-[44px] rounded-t-xl bg-emerald-700 dark:bg-emerald-500"
                    />
                    <span className="text-xs font-medium text-[#111814] dark:text-[#F2F5F2]">
                      {monthLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {recentLogs.length > 0 && (
            <div className="rounded-2xl border border-[#DCE2DC] bg-[#EEF1EC] p-5 dark:border-[#25332B] dark:bg-[#141C17]">
              <h3 className="text-sm font-semibold text-[#111814] dark:text-[#F2F5F2]">
                {t.impact.recentTitle}
              </h3>
              <ul className="mt-3 space-y-2">
                {recentLogs.slice(0, 3).map((log) => (
                  <li
                    key={log.id}
                    className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#4B5750] dark:text-[#9BA89F]"
                  >
                    <span>{log.label}</span>
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      +{log.points} pts / +{log.co2Kg} kg CO2
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#DCE2DC] bg-white p-6 dark:border-[#25332B] dark:bg-[#18221C]">
            <div className="flex items-center justify-between gap-4 border-b border-[#DCE2DC] pb-4 dark:border-[#25332B]">
              <div>
                <h3 className="text-lg font-semibold text-[#111814] dark:text-[#F2F5F2]">
                  {t.impact.questsTitle}
                </h3>
                <p className="text-xs text-[#4B5750] dark:text-[#9BA89F]">
                  {t.impact.questsSubtitle}
                </p>
              </div>
              <div className="text-right">
                <span className="block text-xs text-[#4B5750] dark:text-[#9BA89F]">
                  {t.impact.yourScore}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xl font-bold text-emerald-700 dark:text-emerald-400">
                  <Trophy size={18} weight="fill" />
                  {ereScore}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={handleShare}
                disabled={Boolean(completedActions.share)}
                className="flex w-full items-center justify-between rounded-xl border border-[#DCE2DC] bg-[#F7F8F6] px-4 py-3 text-left text-sm font-medium text-[#111814] transition-colors hover:border-emerald-700/50 disabled:opacity-60 dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]"
              >
                <span className="flex items-center gap-2.5">
                  <ShareNetwork size={18} className="text-emerald-700 dark:text-emerald-400" />
                  <span>{t.impact.shareBtn}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {completedActions.share ? (
                    <>
                      <Check size={14} weight="bold" /> {t.impact.validated}
                    </>
                  ) : (
                    '+10 pts'
                  )}
                </span>
              </button>

              <button
                type="button"
                disabled={Boolean(completedActions.don)}
                onClick={() => {
                  onCompleteQuest('don', 15, t.impact.questLogs.don);
                  setFeedback(t.impact.donSuccess);
                }}
                className="flex w-full items-center justify-between rounded-xl border border-[#DCE2DC] bg-[#F7F8F6] px-4 py-3 text-left text-sm font-medium text-[#111814] transition-colors hover:border-emerald-700/50 disabled:opacity-60 dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]"
              >
                <span className="flex items-center gap-2.5">
                  <HandHeart size={18} className="text-emerald-700 dark:text-emerald-400" />
                  <span>{t.impact.donBtn}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {completedActions.don ? (
                    <>
                      <Check size={14} weight="bold" /> {t.impact.validated}
                    </>
                  ) : (
                    '+15 pts'
                  )}
                </span>
              </button>

              <button
                type="button"
                disabled={Boolean(completedActions.weekly)}
                onClick={() => {
                  onCompleteQuest('weekly', 25, t.impact.questLogs.weekly);
                  setFeedback(t.impact.weeklySuccess);
                }}
                className="flex w-full items-center justify-between rounded-xl border border-[#DCE2DC] bg-[#F7F8F6] px-4 py-3 text-left text-sm font-medium text-[#111814] transition-colors hover:border-emerald-700/50 disabled:opacity-60 dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]"
              >
                <span className="flex items-center gap-2.5">
                  <Recycle size={18} className="text-emerald-700 dark:text-emerald-400" />
                  <span>{t.impact.weeklyBtn}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {completedActions.weekly ? (
                    <>
                      <Check size={14} weight="bold" /> {t.impact.validated}
                    </>
                  ) : (
                    '+25 pts'
                  )}
                </span>
              </button>
            </div>

            {feedback && (
              <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {feedback}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-[#DCE2DC] bg-white p-6 dark:border-[#25332B] dark:bg-[#18221C]">
            <h3 className="text-base font-semibold text-[#111814] dark:text-[#F2F5F2]">
              {t.impact.leaderboardTitle}
            </h3>
            <div className="mt-4 space-y-2.5">
              {leaderboard.map((entry, idx) => (
                <div
                  key={entry.id}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm ${
                    entry.isCurrentUser
                      ? 'border border-emerald-700/40 bg-emerald-700/10 font-semibold text-[#111814] dark:text-[#F2F5F2]'
                      : 'bg-[#F7F8F6] text-[#111814] dark:bg-[#141C17] dark:text-[#F2F5F2]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      #{idx + 1}
                    </span>
                    <div>
                      <span>{entry.name}</span>
                      <span className="ml-2 text-xs font-normal text-[#4B5750] dark:text-[#9BA89F]">
                        {entry.city}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold">{entry.points} pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
