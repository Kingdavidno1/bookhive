'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FiTarget,
  FiAward,
  FiCalendar,
  FiTrendingUp,
  FiCheckCircle,
  FiEdit3,
  FiPlus,
  FiBookOpen,
  FiClock,
  FiZap,
} from 'react-icons/fi';
import { FaStar } from 'react-icons/fa6';
import { BOOKS_CATALOG, type BookRecord } from '../data/books';

export interface MonthlyReadingStat {
  month: string;
  booksFinished: number;
  pagesRead: number;
}

export interface ReadingMilestone {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressLabel: string;
}

const MONTHLY_STATS_2026: MonthlyReadingStat[] = [
  { month: 'Jan', booksFinished: 3, pagesRead: 910 },
  { month: 'Feb', booksFinished: 2, pagesRead: 640 },
  { month: 'Mar', booksFinished: 4, pagesRead: 1220 },
  { month: 'Apr', booksFinished: 2, pagesRead: 590 },
  { month: 'May', booksFinished: 3, pagesRead: 980 },
  { month: 'Jun', booksFinished: 2, pagesRead: 670 },
  { month: 'Jul', booksFinished: 3, pagesRead: 940 },
  { month: 'Aug', booksFinished: 2, pagesRead: 610 },
  { month: 'Sep', booksFinished: 3, pagesRead: 880 },
  { month: 'Oct', booksFinished: 2, pagesRead: 630 },
  { month: 'Nov', booksFinished: 2, pagesRead: 710 },
  { month: 'Dec', booksFinished: 0, pagesRead: 240 },
];

const COMPLETED_BOOKS_2026: BookRecord[] = [
  BOOKS_CATALOG[0], // Atomic Habits
  BOOKS_CATALOG[2], // The Midnight Library
  BOOKS_CATALOG[3], // Dune
  BOOKS_CATALOG[6], // The Psychology of Money
  BOOKS_CATALOG[20], // Native Son
  BOOKS_CATALOG[21], // The Subtle Art of Not Giving a F*ck
];

export default function ReadingGoalsPage() {
  const [annualTarget, setAnnualTarget] = useState<number>(30);
  const [booksCompleted, setBooksCompleted] = useState<number>(28);
  const [dailyMinutesGoal, setDailyMinutesGoal] = useState<number>(30);
  const [currentStreakDays, setCurrentStreakDays] = useState<number>(19);
  const [loggedToday, setLoggedToday] = useState<boolean>(false);
  const [editingGoal, setEditingGoal] = useState<boolean>(false);
  const [draftTarget, setDraftTarget] = useState<string>('30');
  const [draftMinutes, setDraftMinutes] = useState<string>('30');

  const completionPercent = Math.min(
    100,
    Math.round((booksCompleted / Math.max(1, annualTarget)) * 100)
  );
  const booksRemaining = Math.max(0, annualTarget - booksCompleted);
  const maxMonthlyBooks = Math.max(...MONTHLY_STATS_2026.map((m) => m.booksFinished), 1);

  const milestones: ReadingMilestone[] = [
    {
      id: 'ms-1',
      title: '14-Day Reading Streak',
      description: 'Read at least 20 minutes every day for two straight weeks.',
      unlocked: currentStreakDays >= 14,
      progressLabel: `${currentStreakDays} / 14 days`,
    },
    {
      id: 'ms-2',
      title: 'Genre Explorer',
      description: 'Finish books across 4 or more distinct genres in 2026.',
      unlocked: true,
      progressLabel: '5 / 4 genres',
    },
    {
      id: 'ms-3',
      title: '2026 Reading Challenge Finisher',
      description: `Complete your ${annualTarget}-book target before December 31, 2026.`,
      unlocked: booksCompleted >= annualTarget,
      progressLabel: `${booksCompleted} / ${annualTarget} books`,
    },
  ];

  const handleSaveGoalSettings = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const parsedTarget = Number(draftTarget);
    const parsedMinutes = Number(draftMinutes);
    if (parsedTarget >= 1 && parsedTarget <= 500) {
      setAnnualTarget(parsedTarget);
    }
    if (parsedMinutes >= 5 && parsedMinutes <= 480) {
      setDailyMinutesGoal(parsedMinutes);
    }
    setEditingGoal(false);
  };

  const handleLogTodaySession = (): void => {
    if (loggedToday) return;
    setLoggedToday(true);
    setCurrentStreakDays((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#14131D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-7">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-[#13111C] text-white p-6 sm:p-9 border border-white/[0.06] shadow-xl">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(124,92,250,0.34),transparent_55%),radial-gradient(circle_at_15%_80%,rgba(249,115,22,0.18),transparent_50%)]"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFA]/20 border border-[#8B5CF6]/40 text-xs font-semibold text-[#C4B5FD]">
                <FiTarget className="w-3.5 h-3.5" />
                <span>2026 Reading Challenge</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                My <span className="text-[#8B5CF6]">Reading Goals</span>
              </h1>
              <p className="text-sm sm:text-base text-[#D5D3E0]">
                Stay consistent with daily reading habits, track your 2026 book target, and
                celebrate every milestone.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleLogTodaySession}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                  loggedToday
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                    : 'bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white shadow-[0_8px_24px_rgba(124,92,250,0.4)]'
                }`}
              >
                <FiCheckCircle className="w-4 h-4" />
                <span>
                  {loggedToday
                    ? `Logged ${dailyMinutesGoal}m Today`
                    : `Log ${dailyMinutesGoal}m Today`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDraftTarget(String(annualTarget));
                  setDraftMinutes(String(dailyMinutesGoal));
                  setEditingGoal((prev) => !prev);
                }}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 text-sm font-semibold text-white transition-all"
              >
                <FiEdit3 className="w-4 h-4" />
                <span>Edit Goal</span>
              </button>
            </div>
          </div>

          {/* Inline Goal Editor */}
          {editingGoal && (
            <form
              onSubmit={handleSaveGoalSettings}
              className="relative z-10 mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
            >
              <div>
                <label className="block text-xs font-semibold text-[#D5D3E0] mb-1">
                  2026 Annual Book Target
                </label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={draftTarget}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setDraftTarget(e.target.value)
                  }
                  className="w-full h-10 px-3.5 rounded-xl bg-[#252236] border border-white/15 text-sm text-white focus:outline-none focus:border-[#7C5CFA]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#D5D3E0] mb-1">
                  Daily Reading Goal (Minutes)
                </label>
                <input
                  type="number"
                  min={5}
                  max={480}
                  value={draftMinutes}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setDraftMinutes(e.target.value)
                  }
                  className="w-full h-10 px-3.5 rounded-xl bg-[#252236] border border-white/15 text-sm text-white focus:outline-none focus:border-[#7C5CFA]"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="submit"
                  className="px-5 h-10 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs font-semibold"
                >
                  Save Targets
                </button>
                <button
                  type="button"
                  onClick={() => setEditingGoal(false)}
                  className="px-4 h-10 rounded-xl bg-white/10 text-xs font-semibold text-gray-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Top 4 KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Books Finished</span>
              <FiBookOpen className="w-4 h-4 text-[#7C5CFA]" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#14131D] mt-2">
              {booksCompleted}{' '}
              <span className="text-sm font-semibold text-slate-400">/ {annualTarget}</span>
            </p>
            <p className="text-xs text-emerald-600 font-medium mt-1">
              {booksRemaining === 0
                ? 'Annual goal achieved!'
                : `${booksRemaining} ${booksRemaining === 1 ? 'book' : 'books'} left in 2026`}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Current Streak</span>
              <FiZap className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#14131D] mt-2">
              {currentStreakDays} <span className="text-sm font-semibold text-slate-400">days</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">Personal best: 24 days</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Daily Pace</span>
              <FiClock className="w-4 h-4 text-[#7C5CFA]" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#14131D] mt-2">
              {dailyMinutesGoal}{' '}
              <span className="text-sm font-semibold text-slate-400">min/day</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">~9,020 total pages in 2026</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Goal Completion</span>
              <FiTrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#7C5CFA] mt-2">
              {completionPercent}%
            </p>
            <p className="text-xs text-emerald-600 font-medium mt-1">Ahead of schedule</p>
          </div>
        </section>

        {/* Main Grid: Left Progress + Monthly Bar Breakdown (8 cols) | Right Milestones (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-6">
            {/* Overall Progress Bar Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#14131D]">2026 Challenge Progress</h2>
                  <p className="text-xs text-slate-500">
                    You have read {booksCompleted} of {annualTarget} books this year.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setBooksCompleted((prev) => Math.max(0, prev - 1))}
                    className="w-8 h-8 rounded-lg border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50"
                    aria-label="Decrease completed books"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => setBooksCompleted((prev) => prev + 1)}
                    className="inline-flex items-center gap-1 px-3 h-8 rounded-lg bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs font-semibold"
                  >
                    <FiPlus className="w-3.5 h-3.5" />
                    <span>Log Finished Book</span>
                  </button>
                </div>
              </div>

              <div className="w-full h-4 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#7C5CFA] to-[#9F7AEA] transition-all duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>

              {/* Monthly Breakdown Chart */}
              <div className="pt-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-[#14131D] flex items-center gap-1.5">
                    <FiCalendar className="w-4 h-4 text-[#7C5CFA]" />
                    <span>Books Completed by Month</span>
                  </h3>
                  <span className="text-xs text-slate-400">Jan – Dec 2026</span>
                </div>

                <div className="grid grid-cols-12 gap-2 items-end h-36 pt-4 px-1">
                  {MONTHLY_STATS_2026.map((item) => {
                    const barHeightPercent = Math.max(
                      10,
                      Math.round((item.booksFinished / maxMonthlyBooks) * 100)
                    );
                    return (
                      <div
                        key={item.month}
                        className="flex flex-col items-center gap-1.5 h-full justify-end"
                      >
                        <span className="text-[10px] font-bold text-slate-600">
                          {item.booksFinished}
                        </span>
                        <div className="w-full bg-slate-100 rounded-t-lg h-24 flex items-end overflow-hidden">
                          <div
                            className={`w-full rounded-t-lg transition-all ${
                              item.booksFinished > 0 ? 'bg-[#7C5CFA]' : 'bg-slate-200'
                            }`}
                            style={{ height: `${barHeightPercent}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-slate-500">{item.month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Recently Finished Books */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#14131D]">Recently Completed Reads</h2>
                <Link
                  href="/bookshelf"
                  className="text-xs font-semibold text-[#7C5CFA] hover:text-[#6344E5]"
                >
                  View Full Bookshelf
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMPLETED_BOOKS_2026.map((book) => (
                  <div
                    key={book.id}
                    className="p-3.5 rounded-xl bg-[#F8F9FC] border border-slate-200/70 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#14131D] truncate">{book.title}</h3>
                      <p className="text-xs text-slate-500 truncate">{book.author}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold shrink-0">
                      <FaStar className="w-3 h-3 text-amber-400" />
                      {book.rating}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Milestones & Badges */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4">
              <div className="flex items-center gap-2">
                <FiAward className="w-4 h-4 text-[#7C5CFA]" />
                <h2 className="text-base font-bold text-[#14131D]">Reading Milestones</h2>
              </div>

              <div className="space-y-3">
                {milestones.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border space-y-1.5 ${
                      item.unlocked
                        ? 'bg-violet-50/60 border-violet-200'
                        : 'bg-[#F8F9FC] border-slate-200/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#14131D]">{item.title}</h3>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          item.unlocked
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {item.unlocked ? 'Unlocked' : item.progressLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}