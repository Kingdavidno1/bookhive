'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FiArrowRight,
  FiThumbsUp,
  FiMessageSquare,
  FiShare2,
  FiTrendingUp,
  FiUsers,
  FiCheck,
} from 'react-icons/fi';
import { FaStar } from 'react-icons/fa6';

export interface FeaturedBook {
  id: string;
  title: string;
  author: string;
  rating: number;
  reviewsCount: string;
  coverType: 'atomic' | 'hailmary' | 'midnight' | 'dune' | '1984';
}

export interface ReviewItem {
  id: string;
  reviewerName: string;
  reviewerInitials: string;
  avatarBg: string;
  timeAgo: string;
  rating: number;
  headline: string;
  body: string;
  likes: number;
  comments: number;
  bookTitle: string;
  coverType: FeaturedBook['coverType'];
}

export interface PopularBook {
  rank: number;
  title: string;
  rating: number;
  coverType: FeaturedBook['coverType'] | 'harrypotter';
}

const FEATURED_BOOKS: FeaturedBook[] = [
  {
    id: '1',
    title: 'Atomic Habits',
    author: 'James Clear',
    rating: 4.8,
    reviewsCount: '128k reviews',
    coverType: 'atomic',
  },
  {
    id: '2',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    rating: 4.7,
    reviewsCount: '95k reviews',
    coverType: 'hailmary',
  },
  {
    id: '3',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    rating: 4.5,
    reviewsCount: '72k reviews',
    coverType: 'midnight',
  },
  {
    id: '4',
    title: 'Dune',
    author: 'Frank Herbert',
    rating: 4.7,
    reviewsCount: '89k reviews',
    coverType: 'dune',
  },
  {
    id: '5',
    title: '1984',
    author: 'George Orwell',
    rating: 4.6,
    reviewsCount: '67k reviews',
    coverType: '1984',
  },
];

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    reviewerName: 'David Nwafor',
    reviewerInitials: 'DN',
    avatarBg: 'from-slate-600 to-slate-800',
    timeAgo: '2 days ago',
    rating: 5,
    headline: 'A Masterpiece!',
    body: 'Atomic Habits is a game-changer. Simple advice, big impact. Highly recommend to anyone who wants to improve their life.',
    likes: 124,
    comments: 23,
    bookTitle: 'Atomic Habits',
    coverType: 'atomic',
  },
  {
    id: 'r2',
    reviewerName: 'Sarah Johnson',
    reviewerInitials: 'SJ',
    avatarBg: 'from-amber-600 to-stone-800',
    timeAgo: '3 days ago',
    rating: 5,
    headline: 'A Thought-Provoking Read',
    body: 'The Midnight Library made me rethink so many things. Beautifully written and deeply inspiring.',
    likes: 89,
    comments: 17,
    bookTitle: 'The Midnight Library',
    coverType: 'midnight',
  },
];

const POPULAR_BOOKS: PopularBook[] = [
  { rank: 1, title: 'Atomic Habits', rating: 4.8, coverType: 'atomic' },
  { rank: 2, title: 'The Midnight Library', rating: 4.5, coverType: 'midnight' },
  { rank: 3, title: 'Dune', rating: 4.7, coverType: 'dune' },
  { rank: 4, title: '1984', rating: 4.6, coverType: '1984' },
  { rank: 5, title: "Harry Potter and the Philosopher's Stone", rating: 4.7, coverType: 'harrypotter' },
];

interface BookCoverProps {
  type: PopularBook['coverType'];
  size?: 'card' | 'thumb' | 'mini';
}

function BookCoverArt({ type, size = 'card' }: BookCoverProps) {
  const dimensions =
    size === 'card'
      ? 'w-full aspect-[3/4] rounded-xl p-3.5'
      : size === 'thumb'
        ? 'w-14 h-20 rounded-lg p-1.5 shrink-0'
        : 'w-9 h-12 rounded-md p-1 shrink-0';

  if (type === 'atomic') {
    return (
      <div
        className={`${dimensions} bg-[#F5EFE2] border border-[#E5DEC9] flex flex-col items-center justify-center text-center relative overflow-hidden select-none`}
      >
        {size === 'card' && (
          <span className="text-[8px] tracking-[0.2em] uppercase text-stone-400 mb-1.5">
            Tiny Changes, Remarkable Results
          </span>
        )}
        <span
          className={`font-extrabold text-[#D49B35] leading-none tracking-tight ${size === 'card' ? 'text-2xl sm:text-[26px]' : size === 'thumb' ? 'text-[10px]' : 'text-[6.5px]'
            }`}
        >
          Atomic
          <br />
          Habits
        </span>
        {size === 'card' && (
          <span className="text-[9px] font-medium text-stone-500 mt-2.5">James Clear</span>
        )}
      </div>
    );
  }

  if (type === 'hailmary') {
    return (
      <div
        className={`${dimensions} bg-gradient-to-b from-[#1A1612] via-[#3A2E14] to-[#0E0D0C] flex flex-col justify-between text-center relative overflow-hidden select-none`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_38%,rgba(250,204,21,0.45),transparent_58%)]" />
        <span
          className={`relative z-10 font-black tracking-wider uppercase text-amber-300 ${size === 'card' ? 'text-lg' : 'text-[8px]'
            }`}
        >
          Project
        </span>
        <div className="relative z-10 my-auto flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-100 shadow-[0_0_16px_#FDE047]" />
        </div>
        <span
          className={`relative z-10 font-extrabold tracking-widest uppercase text-white leading-tight ${size === 'card' ? 'text-base' : 'text-[7px]'
            }`}
        >
          HAIL
          <br />
          MARY
        </span>
      </div>
    );
  }

  if (type === 'midnight') {
    return (
      <div
        className={`${dimensions} bg-gradient-to-b from-[#0C2233] to-[#081724] flex flex-col justify-between items-center text-center relative overflow-hidden select-none`}
      >
        <span
          className={`font-serif text-[#F3D27A] leading-tight ${size === 'card' ? 'text-lg mt-1' : size === 'thumb' ? 'text-[8px]' : 'text-[5.5px]'
            }`}
        >
          The Midnight
          <br />
          Library
        </span>
        <div className="w-7/12 h-1/2 bg-gradient-to-t from-amber-300/90 via-teal-300/70 to-sky-400/50 rounded-t-sm shadow-[0_0_20px_rgba(253,224,71,0.3)]" />
      </div>
    );
  }

  if (type === 'dune') {
    return (
      <div
        className={`${dimensions} bg-gradient-to-b from-[#1E130C] via-[#9A3412] to-[#F59E0B] flex flex-col justify-between items-center text-center relative overflow-hidden select-none`}
      >
        <span
          className={`font-serif tracking-[0.28em] uppercase text-amber-100 ${size === 'card' ? 'text-xl mt-1' : size === 'thumb' ? 'text-[9px]' : 'text-[6px]'
            }`}
        >
          DUNE
        </span>
        <div className="w-3 h-6 rounded-t-full bg-stone-950/90 mb-1" />
      </div>
    );
  }

  if (type === '1984') {
    return (
      <div
        className={`${dimensions} bg-gradient-to-b from-[#7F1D1D] via-[#991B1B] to-[#1C1917] flex flex-col justify-between items-center text-center relative overflow-hidden select-none`}
      >
        <span
          className={`font-black tracking-widest text-red-200/80 ${size === 'card' ? 'text-2xl mt-2' : size === 'thumb' ? 'text-[10px]' : 'text-[6.5px]'
            }`}
        >
          1984
        </span>
        <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[28px] border-b-stone-200/85" />
      </div>
    );
  }

  return (
    <div
      className={`${dimensions} bg-gradient-to-b from-[#1E1B4B] via-[#312E81] to-[#B45309] flex flex-col justify-between items-center text-center relative overflow-hidden select-none`}
    >
      <span className="text-[5.5px] font-bold uppercase tracking-wider text-amber-300">
        Harry Potter
      </span>
      <div className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
    </div>
  );
}

export default function HomePage() {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [sharedId, setSharedId] = useState<string | null>(null);

  const toggleLike = (id: string): void => {
    setLikedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleShare = (id: string): void => {
    setSharedId(id);
    setTimeout(() => {
      setSharedId((current) => (current === id ? null : current));
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#14131D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-10">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-[#13111C] text-white shadow-xl border border-white/[0.06]">
          {/* Ambient Blurred Bookshelf & Warm Glow Backdrop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_82%_45%,rgba(249,115,22,0.34),transparent_48%),radial-gradient(circle_at_25%_20%,rgba(124,92,250,0.22),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.04)_0px,rgba(255,255,255,0.04)_14px,transparent_14px,transparent_28px)]"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-6 sm:px-10 lg:px-14 py-10 sm:py-12 lg:py-14">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 space-y-5">
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.1]">
                Discover. Read.{' '}
                <span className="text-[#8B5CF6]">Review.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#D5D3E0] max-w-xl leading-relaxed">
                BookHive is your online book community — find great books, share your reviews, and
                explore what others are reading.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/browse"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(124,92,250,0.4)] transition-all"
                >
                  <span>Explore Books</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/community"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#191624]/80 hover:bg-white/[0.08] text-white text-sm font-semibold border border-[#7C5CFA]/60 transition-all"
                >
                  Join the Community
                </Link>
              </div>
            </div>

            {/* Right Decorative Plant, Stacked Books & Glowing Book Hologram */}
            <div className="lg:col-span-5 hidden sm:flex items-end justify-end gap-5 pt-4">
              {/* Potted Plant */}
              <div className="flex flex-col items-center">
                <div className="relative w-24 h-20 flex items-end justify-center">
                  <span className="w-3.5 h-16 bg-emerald-600 rounded-full -rotate-24 origin-bottom" />
                  <span className="w-3.5 h-20 bg-emerald-500 rounded-full -rotate-6 origin-bottom -ml-1" />
                  <span className="w-3.5 h-18 bg-emerald-400 rounded-full rotate-12 origin-bottom -ml-1" />
                  <span className="w-3.5 h-14 bg-emerald-600 rounded-full rotate-28 origin-bottom -ml-1" />
                </div>
                <div className="w-20 h-16 rounded-b-xl rounded-t-sm bg-gradient-to-b from-slate-300 to-slate-400 shadow-lg" />
              </div>

              {/* Stacked Hardcover Books + Glowing Open Book */}
              <div className="flex flex-col items-center">
                {/* Glowing Neon Open Book */}
                <div className="mb-3 p-2 rounded-full bg-amber-500/10 shadow-[0_0_45px_rgba(251,146,60,0.65)]">
                  <svg
                    width="78"
                    height="56"
                    viewBox="0 0 80 58"
                    fill="none"
                    aria-hidden="true"
                    className="drop-shadow-[0_0_12px_rgba(253,186,116,0.95)]"
                  >
                    <path
                      d="M40 14C31 8 18 7 8 9V46C18 44 31 45 40 51V14Z"
                      stroke="#FDBA74"
                      strokeWidth="2.5"
                      fill="rgba(251,146,60,0.16)"
                    />
                    <path
                      d="M40 14C49 8 62 7 72 9V46C62 44 49 45 40 51V14Z"
                      stroke="#FDBA74"
                      strokeWidth="2.5"
                      fill="rgba(251,146,60,0.16)"
                    />
                    <path
                      d="M4 15V49C16 47 30 48 40 54C50 48 64 47 76 49V15"
                      stroke="#FED7AA"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Book Spines Stack */}
                <div className="w-56 space-y-1">
                  <div className="h-9 rounded-md bg-gradient-to-r from-[#1E2433] via-[#2B3347] to-[#1A1F2C] border-y border-amber-200/30 flex items-center justify-center shadow-md">
                    <span className="font-serif text-xs tracking-wide text-amber-100/90">
                      Dream Bigger
                    </span>
                  </div>
                  <div className="h-9 w-[96%] mx-auto rounded-md bg-gradient-to-r from-[#1A2639] via-[#263852] to-[#172133] border-y border-amber-200/25 flex items-center justify-center shadow-md">
                    <span className="font-serif text-xs tracking-wide text-amber-100/90">
                      Read More
                    </span>
                  </div>
                  <div className="h-10 rounded-md bg-gradient-to-r from-[#171C28] via-[#232A3B] to-[#141822] border-y border-amber-200/30 flex items-center justify-center shadow-lg">
                    <span className="font-serif text-xs tracking-wide text-amber-100/90">
                      Be Inspired
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Grid: Left (Featured + Reviews) & Right (Popular + Promo) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-9">
            {/* Featured Books Section */}
            <section aria-labelledby="featured-books-heading">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <FaStar className="w-5 h-5 text-[#7C5CFA]" />
                  <h2
                    id="featured-books-heading"
                    className="text-xl sm:text-[22px] font-bold tracking-tight text-[#14131D]"
                  >
                    Featured Books
                  </h2>
                </div>
                <Link
                  href="/browse"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#7C5CFA] hover:text-[#6344E5] transition-colors"
                >
                  <span>See all</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {FEATURED_BOOKS.map((book) => (
                  <article
                    key={book.id}
                    className="group bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
                  >
                    <div className="mb-3 overflow-hidden rounded-xl">
                      <BookCoverArt type={book.coverType} size="card" />
                    </div>
                    <h3 className="text-[13.5px] font-bold text-[#14131D] line-clamp-1 group-hover:text-[#7C5CFA] transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{book.author}</p>
                    <div className="mt-2.5 pt-1 flex items-center gap-1.5 text-xs">
                      <FaStar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="font-bold text-[#14131D]">{book.rating}</span>
                      <span className="text-slate-400 text-[11px]">({book.reviewsCount})</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Latest Reviews Section */}
            <section aria-labelledby="latest-reviews-heading">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-md bg-[#7C5CFA] text-white flex items-center justify-center">
                    <FiMessageSquare className="w-3.5 h-3.5" />
                  </span>
                  <h2
                    id="latest-reviews-heading"
                    className="text-xl sm:text-[22px] font-bold tracking-tight text-[#14131D]"
                  >
                    Latest Reviews
                  </h2>
                </div>
                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#7C5CFA] hover:text-[#6344E5] transition-colors"
                >
                  <span>See all reviews</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {INITIAL_REVIEWS.map((review) => {
                  const isLiked = Boolean(likedIds[review.id]);
                  const displayedLikes = review.likes + (isLiked ? 1 : 0);

                  return (
                    <article
                      key={review.id}
                      className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex gap-4"
                    >
                      {/* Left Column: Avatar + Book Thumbnail */}
                      <div className="flex flex-col items-center gap-3 shrink-0">
                        <div
                          className={`w-11 h-11 rounded-full bg-gradient-to-br ${review.avatarBg} text-white text-xs font-bold flex items-center justify-center shadow-sm`}
                        >
                          {review.reviewerInitials}
                        </div>
                        <BookCoverArt type={review.coverType} size="thumb" />
                      </div>

                      {/* Right Column: Review Details */}
                      <div className="flex-1 min-w-0">
                        <div>
                          <h3 className="text-sm font-bold text-[#14131D]">
                            {review.reviewerName}
                          </h3>
                          <p className="text-[11px] text-slate-400">{review.timeAgo}</p>
                        </div>

                        {/* 5-Star Rating */}
                        <div className="flex items-center gap-0.5 my-1.5" aria-label="5 out of 5 stars">
                          {Array.from({ length: review.rating }).map((_, index) => (
                            <FaStar key={index} className="w-3.5 h-3.5 text-amber-400" />
                          ))}
                        </div>

                        <h4 className="text-[14.5px] font-bold text-[#14131D]">
                          {review.headline}
                        </h4>
                        <p className="text-[13px] text-slate-600 leading-relaxed mt-1">
                          {review.body}
                        </p>

                        {/* Actions Bar */}
                        <div className="mt-4 flex items-center gap-5 text-xs text-slate-600">
                          <button
                            type="button"
                            onClick={() => toggleLike(review.id)}
                            className={`inline-flex items-center gap-1.5 font-medium transition-colors ${isLiked ? 'text-[#7C5CFA]' : 'hover:text-[#14131D]'
                              }`}
                          >
                            <FiThumbsUp className="w-3.5 h-3.5" />
                            <span>{displayedLikes}</span>
                          </button>

                          <button
                            type="button"
                            className="inline-flex items-center gap-1.5 font-medium hover:text-[#14131D] transition-colors"
                          >
                            <FiMessageSquare className="w-3.5 h-3.5" />
                            <span>{review.comments}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleShare(review.id)}
                            className="inline-flex items-center gap-1.5 font-medium hover:text-[#14131D] transition-colors"
                          >
                            {sharedId === review.id ? (
                              <>
                                <FiCheck className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-emerald-600">Copied</span>
                              </>
                            ) : (
                              <>
                                <FiShare2 className="w-3.5 h-3.5" />
                                <span>Share</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Popular This Month + Join BookHive Promo */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-6">
            {/* Popular This Month Leaderboard */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
              <div className="flex items-center gap-2 mb-4">
                <FiTrendingUp className="w-4 h-4 text-[#14131D]" />
                <h2 className="text-[16px] font-bold text-[#14131D]">Popular This Month</h2>
              </div>

              <ol className="space-y-3.5">
                {POPULAR_BOOKS.map((item) => (
                  <li key={item.rank} className="flex items-center gap-3 group">
                    <span className="w-4 text-sm font-bold text-slate-700 text-center shrink-0">
                      {item.rank}
                    </span>
                    <BookCoverArt type={item.coverType} size="mini" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-[#14131D] leading-snug line-clamp-2 group-hover:text-[#7C5CFA] transition-colors">
                        {item.title}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5 text-xs">
                        <span className="font-semibold text-slate-700">{item.rating}</span>
                        <FaStar className="w-3 h-3 text-amber-400" />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Join BookHive Today! Promo Card */}
            <div className="relative overflow-hidden rounded-2xl bg-[#151221] text-white p-6 shadow-lg border border-white/[0.06]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(249,115,22,0.28),transparent_55%),radial-gradient(circle_at_15%_15%,rgba(124,92,250,0.3),transparent_55%)]"
              />
              <div className="relative z-10 space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#7C5CFA]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#A78BFA]">
                  <FiUsers className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold tracking-tight">
                  Join <span className="text-[#8B5CF6]">BookHive</span> Today!
                </h3>
                <p className="text-xs text-[#D5D3E0] leading-relaxed">
                  Share your thoughts, get recommendations, and be part of a community of book
                  lovers.
                </p>
                <div className="pt-1">
                  <Link
                    href="/auth"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-sm font-semibold shadow-[0_6px_20px_rgba(124,92,250,0.4)] transition-all"
                  >
                    Sign Up Free
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}