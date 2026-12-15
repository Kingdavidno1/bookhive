'use client';

import React, { useState } from 'react';
import {
  FiBookOpen,
  FiSearch,
  FiBookmark,
  FiCheck,
  FiSliders,
} from 'react-icons/fi';
import { FaStar } from 'react-icons/fa6';
import {
  BOOKS_CATALOG,
  BOOK_GENRES,
  type BookGenre,
  type BookRecord,
} from '../data/books';

type SortOption = 'Popular' | 'Highest Rated' | 'Newest';

function BookCoverCard({ book }: { book: BookRecord }) {
  const paletteByTheme: Record<string, { bg: string; accent: string; sub: string }> = {
    atomic: { bg: 'from-[#F5EFE2] to-[#EAE0CA]', accent: 'text-[#B88122]', sub: 'text-stone-600' },
    hailmary: { bg: 'from-[#1A1612] via-[#3A2E14] to-[#0E0D0C]', accent: 'text-amber-300', sub: 'text-amber-100/80' },
    midnight: { bg: 'from-[#0C2233] to-[#081724]', accent: 'text-[#F3D27A]', sub: 'text-teal-200/80' },
    dune: { bg: 'from-[#1E130C] via-[#9A3412] to-[#F59E0B]', accent: 'text-amber-100', sub: 'text-amber-200/80' },
    '1984': { bg: 'from-[#7F1D1D] via-[#991B1B] to-[#1C1917]', accent: 'text-red-100', sub: 'text-stone-300' },
    harrypotter: { bg: 'from-[#1E1B4B] via-[#312E81] to-[#B45309]', accent: 'text-amber-300', sub: 'text-indigo-200' },
    psychology: { bg: 'from-[#111827] to-[#1F2937]', accent: 'text-emerald-300', sub: 'text-slate-300' },
    deepwork: { bg: 'from-[#0F172A] to-[#1E3A8A]', accent: 'text-sky-300', sub: 'text-slate-300' },
    hobbit: { bg: 'from-[#14532D] to-[#052E16]', accent: 'text-amber-200', sub: 'text-emerald-200/80' },
    foundation: { bg: 'from-[#18181B] to-[#312E81]', accent: 'text-violet-300', sub: 'text-zinc-300' },
    gatsby: { bg: 'from-[#064E3B] to-[#022C22]', accent: 'text-amber-300', sub: 'text-emerald-100/80' },
    alchemist: { bg: 'from-[#78350F] to-[#451A03]', accent: 'text-amber-200', sub: 'text-amber-100/75' },
    kite: { bg: 'from-[#1E293B] to-[#0F172A]', accent: 'text-sky-200', sub: 'text-slate-300' },
    brave: { bg: 'from-[#311042] to-[#13071E]', accent: 'text-fuchsia-300', sub: 'text-purple-200/80' },
    silentpatient: { bg: 'from-[#1C1917] to-[#44403C]', accent: 'text-rose-300', sub: 'text-stone-300' },
    verity: { bg: 'from-[#27272A] to-[#09090B]', accent: 'text-amber-300', sub: 'text-zinc-300' },
    educated: { bg: 'from-[#1E3A5F] to-[#0F172A]', accent: 'text-amber-200', sub: 'text-sky-100/80' },
    sapiens: { bg: 'from-[#292524] to-[#0C0A09]', accent: 'text-orange-300', sub: 'text-stone-300' },
    circe: { bg: 'from-[#4C1D95] to-[#1E1B4B]', accent: 'text-amber-200', sub: 'text-violet-200/80' },
    courtyard: { bg: 'from-[#3F2E21] to-[#1C140E]', accent: 'text-amber-300', sub: 'text-amber-100/80' },
  };

  const theme = paletteByTheme[book.coverTheme] ?? {
    bg: 'from-[#1E1B4B] to-[#0F172A]',
    accent: 'text-violet-200',
    sub: 'text-slate-300',
  };

  return (
    <div
      className={`w-full aspect-[3/4] rounded-xl bg-gradient-to-br ${theme.bg} p-3.5 flex flex-col justify-between text-center select-none shadow-inner`}
    >
      <span className={`text-[9px] uppercase tracking-[0.18em] font-semibold ${theme.sub}`}>
        {book.year}
      </span>
      <span className={`font-bold leading-snug line-clamp-3 text-base sm:text-lg ${theme.accent}`}>
        {book.title}
      </span>
      <span className={`text-[10px] font-medium truncate ${theme.sub}`}>{book.author}</span>
    </div>
  );
}

export default function BrowseBooksPage() {
  const [selectedGenre, setSelectedGenre] = useState<BookGenre>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('Popular');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({ 'bk-1': true });

  const toggleSaved = (id: string): void => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredBooks = BOOKS_CATALOG.filter((book) => {
    const matchesGenre = selectedGenre === 'All' || book.genre === selectedGenre;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query.length === 0 ||
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);
    return matchesGenre && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'Highest Rated') return b.rating - a.rating;
    if (sortBy === 'Newest') return b.year - a.year;
    return parseInt(b.reviewsCount, 10) - parseInt(a.reviewsCount, 10);
  });

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#14131D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-7">
        {/* Banner */}
        <section className="rounded-2xl bg-[#13111C] text-white p-6 sm:p-9 border border-white/[0.06] shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFA]/20 border border-[#8B5CF6]/40 text-xs font-semibold text-[#C4B5FD]">
              <FiBookOpen className="w-3.5 h-3.5" />
              <span>{BOOKS_CATALOG.length} Curated Books Available</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Browse <span className="text-[#8B5CF6]">BookHive</span> Library
            </h1>
            <p className="text-sm sm:text-base text-[#D5D3E0]">
              Filter by genre, search by title or author, and save books to your reading shelf.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <FiSearch className="w-4 h-4 text-[#8E8CA0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              placeholder="Search title or author..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#252236] border border-white/10 text-sm text-white placeholder-[#8E8CA0] focus:outline-none focus:border-[#7C5CFA]"
            />
          </div>
        </section>

        {/* Genre Tabs + Sort Selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {BOOK_GENRES.map((genre) => {
              const active = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#7C5CFA] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:text-[#14131D]'
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <FiSliders className="w-4 h-4 text-slate-500" />
            <select
              value={sortBy}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setSortBy(e.target.value as SortOption)
              }
              aria-label="Sort books"
              className="h-10 px-3.5 rounded-xl bg-white border border-slate-200/90 text-xs sm:text-sm font-semibold text-[#14131D] focus:outline-none focus:border-[#7C5CFA]"
            >
              <option value="Popular">Sort: Most Reviewed</option>
              <option value="Highest Rated">Sort: Highest Rated</option>
              <option value="Newest">Sort: Newest Releases</option>
            </select>
          </div>
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredBooks.map((book) => {
              const isSaved = Boolean(savedIds[book.id]);
              return (
                <article
                  key={book.id}
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-3">
                      <BookCoverCard book={book} />
                    </div>
                    <h2 className="text-[14px] font-bold text-[#14131D] line-clamp-1">
                      {book.title}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{book.author}</p>
                    <p className="text-[11px] text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      {book.synopsis}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-bold text-[#14131D]">
                        <FaStar className="w-3.5 h-3.5 text-amber-400" />
                        {book.rating}
                      </span>
                      <span className="text-[11px] text-slate-400">{book.reviewsCount}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSaved(book.id)}
                      className={`w-full py-1.5 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                        isSaved
                          ? 'bg-violet-50 text-[#7C5CFA] border border-violet-200'
                          : 'bg-[#13111C] hover:bg-[#7C5CFA] text-white'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <FiCheck className="w-3.5 h-3.5" />
                          <span>On My Shelf</span>
                        </>
                      ) : (
                        <>
                          <FiBookmark className="w-3.5 h-3.5" />
                          <span>Save Book</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200/80">
            <p className="text-sm font-semibold text-[#14131D]">
              No books match &ldquo;{searchQuery}&rdquo; in {selectedGenre}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedGenre('All');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#7C5CFA] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}