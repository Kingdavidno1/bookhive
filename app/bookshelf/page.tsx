'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FiBookOpen,
  FiBookmark,
  FiCheckCircle,
  FiSearch,
  FiTrash2,
  FiPlus,
  FiArrowRight,
} from 'react-icons/fi';
import { FaStar } from 'react-icons/fa6';
import { BOOKS_CATALOG, type BookRecord } from '../data/books';

export type ShelfTab = 'Currently Reading' | 'Want to Read' | 'Completed';

export interface ShelfBook {
  book: BookRecord;
  shelf: ShelfTab;
  progressPercent: number;
  note: string;
}

const INITIAL_SHELF: ShelfBook[] = [
  {
    book: BOOKS_CATALOG[0], // Atomic Habits
    shelf: 'Currently Reading',
    progressPercent: 72,
    note: 'Applying the 2-minute rule to evening reading before sleep.',
  },
  {
    book: BOOKS_CATALOG[1], // Project Hail Mary
    shelf: 'Currently Reading',
    progressPercent: 45,
    note: 'Loving the science puzzles and Rocky’s engineering solutions.',
  },
  {
    book: BOOKS_CATALOG[20], // Native Son
    shelf: 'Want to Read',
    progressPercent: 0,
    note: 'Queued for this month’s literature reading list.',
  },
  {
    book: BOOKS_CATALOG[22], // The Patient and Impatient Twin
    shelf: 'Want to Read',
    progressPercent: 0,
    note: 'Recommended in the community threads.',
  },
  {
    book: BOOKS_CATALOG[2], // The Midnight Library
    shelf: 'Completed',
    progressPercent: 100,
    note: 'Finished last month — left a 5-star review.',
  },
];

function ShelfCoverBadge({ book }: { book: BookRecord }) {
  const paletteByTheme: Record<string, string> = {
    atomic: 'from-[#F5EFE2] to-[#E5DEC9] text-[#B88122]',
    hailmary: 'from-[#1A1612] via-[#3A2E14] to-[#0E0D0C] text-amber-300',
    midnight: 'from-[#0C2233] to-[#081724] text-[#F3D27A]',
    nativeson: 'from-[#1F1A17] via-[#451A03] to-[#110E0C] text-amber-200',
    twinbond: 'from-[#312E81] via-[#5B21B6] to-[#1E1B4B] text-violet-200',
  };

  const styleClass =
    paletteByTheme[book.coverTheme] ?? 'from-[#1E1B4B] to-[#0F172A] text-violet-200';

  return (
    <div
      className={`w-16 h-24 rounded-xl bg-gradient-to-br ${styleClass} p-2 flex flex-col items-center justify-center text-center shrink-0 select-none shadow-xs`}
    >
      <span className="text-[10px] font-extrabold leading-tight line-clamp-3">
        {book.title}
      </span>
    </div>
  );
}

export default function BookshelfPage() {
  const [shelfItems, setShelfItems] = useState<ShelfBook[]>(INITIAL_SHELF);
  const [activeTab, setActiveTab] = useState<ShelfTab>('Currently Reading');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const tabs: ShelfTab[] = ['Currently Reading', 'Want to Read', 'Completed'];

  const tabCounts: Record<ShelfTab, number> = {
    'Currently Reading': shelfItems.filter((item) => item.shelf === 'Currently Reading').length,
    'Want to Read': shelfItems.filter((item) => item.shelf === 'Want to Read').length,
    Completed: shelfItems.filter((item) => item.shelf === 'Completed').length,
  };

  const filteredItems = shelfItems.filter((item) => {
    const matchesShelf = item.shelf === activeTab;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      q.length === 0 ||
      item.book.title.toLowerCase().includes(q) ||
      item.book.author.toLowerCase().includes(q);
    return matchesShelf && matchesQuery;
  });

  const handleMoveShelf = (bookId: string, nextShelf: ShelfTab): void => {
    setShelfItems((prev) =>
      prev.map((entry) => {
        if (entry.book.id !== bookId) return entry;
        return {
          ...entry,
          shelf: nextShelf,
          progressPercent:
            nextShelf === 'Completed'
              ? 100
              : nextShelf === 'Want to Read'
                ? 0
                : entry.progressPercent > 0 && entry.progressPercent < 100
                  ? entry.progressPercent
                  : 25,
        };
      })
    );
  };

  const handleProgressChange = (bookId: string, nextProgress: number): void => {
    setShelfItems((prev) =>
      prev.map((entry) =>
        entry.book.id === bookId
          ? {
              ...entry,
              progressPercent: nextProgress,
              shelf: nextProgress === 100 ? 'Completed' : entry.shelf,
            }
          : entry
      )
    );
  };

  const handleRemoveBook = (bookId: string): void => {
    setShelfItems((prev) => prev.filter((entry) => entry.book.id !== bookId));
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#14131D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-7">
        {/* Top Profile & Bookshelf Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-[#13111C] text-white p-6 sm:p-9 border border-white/[0.06] shadow-xl">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(124,92,250,0.32),transparent_55%),radial-gradient(circle_at_15%_80%,rgba(249,115,22,0.18),transparent_50%)]"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#8B6CEF] text-white text-lg font-extrabold flex items-center justify-center shrink-0 shadow-md">
                DN
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    My <span className="text-[#8B5CF6]">Bookshelf</span>
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs text-[#D5D3E0]">
                    @davidnwafor
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D5D3E0]">
                  Manage what you are reading right now, books queued up next, and finished reads.
                </p>
              </div>
            </div>

            <Link
              href="/browse"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(124,92,250,0.4)] transition-all shrink-0"
            >
              <FiPlus className="w-4 h-4" />
              <span>Add More Books</span>
            </Link>
          </div>

          {/* Shelf Summary Cards */}
          <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#B8B5C8]">Currently Reading</p>
                <p className="text-xl font-extrabold text-white mt-0.5">
                  {tabCounts['Currently Reading']}
                </p>
              </div>
              <FiBookOpen className="w-5 h-5 text-[#A78BFA]" />
            </div>

            <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#B8B5C8]">Want to Read</p>
                <p className="text-xl font-extrabold text-white mt-0.5">
                  {tabCounts['Want to Read']}
                </p>
              </div>
              <FiBookmark className="w-5 h-5 text-amber-300" />
            </div>

            <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#B8B5C8]">Completed</p>
                <p className="text-xl font-extrabold text-white mt-0.5">
                  {tabCounts['Completed']}
                </p>
              </div>
              <FiCheckCircle className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
        </section>

        {/* Shelf Tabs + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2 ${
                    active
                      ? 'bg-[#7C5CFA] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:text-[#14131D]'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[11px] ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tabCounts[tab]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <FiSearch className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              placeholder="Search your shelf..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-white border border-slate-200/90 text-xs sm:text-sm text-[#14131D] placeholder-slate-400 focus:outline-none focus:border-[#7C5CFA]"
            />
          </div>
        </div>

        {/* Bookshelf Items */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((entry) => (
              <article
                key={entry.book.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex gap-4"
              >
                <ShelfCoverBadge book={entry.book} />

                <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-[#14131D] truncate">
                          {entry.book.title}
                        </h2>
                        <p className="text-xs text-slate-500">
                          {entry.book.author} · {entry.book.genre}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#14131D] shrink-0">
                        <FaStar className="w-3.5 h-3.5 text-amber-400" />
                        {entry.book.rating}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{entry.note}</p>

                    {activeTab === 'Currently Reading' && (
                      <div className="mt-3 space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                          <span>Reading Progress</span>
                          <span className="text-[#7C5CFA]">{entry.progressPercent}%</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={entry.progressPercent}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleProgressChange(entry.book.id, Number(e.target.value))
                          }
                          aria-label={`Progress for ${entry.book.title}`}
                          className="w-full accent-[#7C5CFA] cursor-pointer"
                        />
                      </div>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <select
                      value={entry.shelf}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        handleMoveShelf(entry.book.id, e.target.value as ShelfTab)
                      }
                      aria-label={`Move ${entry.book.title} to shelf`}
                      className="h-8 px-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 bg-[#F8F9FC] focus:outline-none focus:border-[#7C5CFA]"
                    >
                      <option value="Currently Reading">Currently Reading</option>
                      <option value="Want to Read">Want to Read</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => handleRemoveBook(entry.book.id)}
                      aria-label={`Remove ${entry.book.title}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200/80 space-y-3">
            <p className="text-sm font-semibold text-[#14131D]">
              No books in &ldquo;{activeTab}&rdquo; match your search.
            </p>
            <Link
              href="/browse"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7C5CFA] text-white text-xs font-semibold"
            >
              <span>Browse Catalog</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}