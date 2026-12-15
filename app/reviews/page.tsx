'use client';

import React, { useState } from 'react';
import {
  FiMessageSquare,
  FiSearch,
  FiThumbsUp,
  FiShare2,
  FiCheck,
  FiPlus,
  FiX,
  FiAward,
} from 'react-icons/fi';
import { FaStar } from 'react-icons/fa6';

export type ReviewFilter = 'All' | '5 Stars' | '4 Stars' | 'Most Liked';
export type BookCoverType = 'atomic' | 'hailmary' | 'midnight' | 'dune' | '1984';

export interface CommunityReview {
  id: string;
  reviewerName: string;
  reviewerInitials: string;
  avatarBg: string;
  badge: string;
  timeAgo: string;
  bookTitle: string;
  bookAuthor: string;
  coverType: BookCoverType;
  rating: number;
  headline: string;
  body: string;
  likes: number;
  comments: number;
}

const INITIAL_COMMUNITY_REVIEWS: CommunityReview[] = [
  {
    id: 'rev-1',
    reviewerName: 'David Nwafor',
    reviewerInitials: 'DN',
    avatarBg: 'from-slate-600 to-slate-800',
    badge: 'Top Reviewer',
    timeAgo: '2 days ago',
    bookTitle: 'Atomic Habits',
    bookAuthor: 'James Clear',
    coverType: 'atomic',
    rating: 5,
    headline: 'A Masterpiece!',
    body: 'Atomic Habits is a game-changer. Simple advice, big impact. The 1% improvement framework completely changed how I structure my daily reading and work routines.',
    likes: 124,
    comments: 23,
  },
  {
    id: 'rev-2',
    reviewerName: 'Sarah Johnson',
    reviewerInitials: 'SJ',
    avatarBg: 'from-amber-600 to-stone-800',
    badge: 'Book Club Host',
    timeAgo: '3 days ago',
    bookTitle: 'The Midnight Library',
    bookAuthor: 'Matt Haig',
    coverType: 'midnight',
    rating: 5,
    headline: 'A Thought-Provoking Read',
    body: 'The Midnight Library made me rethink so many things. Beautifully written and deeply inspiring, especially if you ever wonder how small choices shape our lives.',
    likes: 89,
    comments: 17,
  },
  {
    id: 'rev-3',
    reviewerName: 'Michael Chen',
    reviewerInitials: 'MC',
    avatarBg: 'from-indigo-600 to-violet-900',
    badge: 'Sci-Fi Enthusiast',
    timeAgo: '5 days ago',
    bookTitle: 'Project Hail Mary',
    bookAuthor: 'Andy Weir',
    coverType: 'hailmary',
    rating: 5,
    headline: 'Impossible to Put Down',
    body: 'Ryland Grace and Rocky are easily one of the best duos in modern science fiction. Clever problem-solving on every page with genuine heart.',
    likes: 156,
    comments: 31,
  },
  {
    id: 'rev-4',
    reviewerName: 'Amaka Okafor',
    reviewerInitials: 'AO',
    avatarBg: 'from-emerald-600 to-teal-900',
    badge: 'Verified Reader',
    timeAgo: '1 week ago',
    bookTitle: 'Dune',
    bookAuthor: 'Frank Herbert',
    coverType: 'dune',
    rating: 4,
    headline: 'World-Building on Another Level',
    body: 'Arrakis feels alive from the very first chapter. Dense political intrigue paired with timeless ecological themes that still resonate decades later.',
    likes: 74,
    comments: 14,
  },
];

function MiniBookCover({ type }: { type: BookCoverType }) {
  if (type === 'atomic') {
    return (
      <div className="w-16 h-24 rounded-lg bg-[#F5EFE2] border border-[#E5DEC9] p-1.5 flex flex-col items-center justify-center text-center shrink-0 select-none">
        <span className="text-[10px] font-extrabold text-[#D49B35] leading-tight">
          Atomic
          <br />
          Habits
        </span>
      </div>
    );
  }
  if (type === 'midnight') {
    return (
      <div className="w-16 h-24 rounded-lg bg-gradient-to-b from-[#0C2233] to-[#081724] p-1.5 flex flex-col justify-between items-center text-center shrink-0 select-none">
        <span className="text-[8px] font-serif text-[#F3D27A] leading-tight">
          The Midnight Library
        </span>
        <div className="w-8 h-10 bg-gradient-to-t from-amber-300/90 to-teal-300/60 rounded-t-sm" />
      </div>
    );
  }
  if (type === 'hailmary') {
    return (
      <div className="w-16 h-24 rounded-lg bg-gradient-to-b from-[#1A1612] via-[#3A2E14] to-[#0E0D0C] p-1.5 flex flex-col justify-between items-center text-center shrink-0 select-none">
        <span className="text-[8px] font-black uppercase text-amber-300">Project</span>
        <div className="w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_10px_#FDE047]" />
        <span className="text-[7px] font-extrabold uppercase text-white">Hail Mary</span>
      </div>
    );
  }
  if (type === 'dune') {
    return (
      <div className="w-16 h-24 rounded-lg bg-gradient-to-b from-[#1E130C] via-[#9A3412] to-[#F59E0B] p-1.5 flex flex-col justify-between items-center text-center shrink-0 select-none">
        <span className="text-[9px] font-serif tracking-widest text-amber-100">DUNE</span>
        <div className="w-2.5 h-5 rounded-t-full bg-stone-950/90" />
      </div>
    );
  }
  return (
    <div className="w-16 h-24 rounded-lg bg-gradient-to-b from-[#7F1D1D] to-[#1C1917] p-1.5 flex flex-col justify-center items-center text-center shrink-0 select-none">
      <span className="text-[10px] font-black text-red-200">1984</span>
    </div>
  );
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<CommunityReview[]>(INITIAL_COMMUNITY_REVIEWS);
  const [activeFilter, setActiveFilter] = useState<ReviewFilter>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [sharedId, setSharedId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  // New review form state
  const [bookTitle, setBookTitle] = useState<string>('Atomic Habits');
  const [rating, setRating] = useState<number>(5);
  const [headline, setHeadline] = useState<string>('');
  const [body, setBody] = useState<string>('');

  const filters: ReviewFilter[] = ['All', '5 Stars', '4 Stars', 'Most Liked'];

  const visibleReviews = reviews
    .filter((item) => {
      const matchesQuery =
        item.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.reviewerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.headline.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesQuery) return false;
      if (activeFilter === '5 Stars') return item.rating === 5;
      if (activeFilter === '4 Stars') return item.rating === 4;
      return true;
    })
    .sort((a, b) => (activeFilter === 'Most Liked' ? b.likes - a.likes : 0));

  const toggleLike = (id: string): void => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = (id: string): void => {
    setSharedId(id);
    setTimeout(() => {
      setSharedId((current) => (current === id ? null : current));
    }, 1800);
  };

  const handleCreateReview = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!headline.trim() || !body.trim()) return;

    const coverMap: Record<string, { author: string; cover: BookCoverType }> = {
      'Atomic Habits': { author: 'James Clear', cover: 'atomic' },
      'The Midnight Library': { author: 'Matt Haig', cover: 'midnight' },
      'Project Hail Mary': { author: 'Andy Weir', cover: 'hailmary' },
      Dune: { author: 'Frank Herbert', cover: 'dune' },
      '1984': { author: 'George Orwell', cover: '1984' },
    };

    const meta = coverMap[bookTitle] ?? { author: 'Featured Author', cover: 'atomic' };

    const newEntry: CommunityReview = {
      id: `rev-${Date.now()}`,
      reviewerName: 'David Nwafor',
      reviewerInitials: 'DN',
      avatarBg: 'from-[#7C5CFA] to-indigo-900',
      badge: 'Community Member',
      timeAgo: 'Just now',
      bookTitle,
      bookAuthor: meta.author,
      coverType: meta.cover,
      rating,
      headline: headline.trim(),
      body: body.trim(),
      likes: 1,
      comments: 0,
    };

    setReviews((prev) => [newEntry, ...prev]);
    setHeadline('');
    setBody('');
    setRating(5);
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#14131D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-7">
        {/* Page Header Banner */}
        <section className="rounded-2xl bg-[#13111C] text-white p-6 sm:p-8 border border-white/[0.06] shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFA]/20 border border-[#8B5CF6]/40 text-xs font-semibold text-[#C4B5FD]">
              <FiMessageSquare className="w-3.5 h-3.5" />
              <span>Community Book Reviews</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Reader <span className="text-[#8B5CF6]">Reviews</span> &amp; Discussions
            </h1>
            <p className="text-sm sm:text-base text-[#D5D3E0] max-w-2xl">
              Explore honest ratings, thoughtful takeaways, and recommendations from fellow BookHive
              readers.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(124,92,250,0.4)] transition-all shrink-0"
          >
            <FiPlus className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </section>

        {/* Filter Pills + Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#7C5CFA] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:text-[#14131D]'
                  }`}
                >
                  {filter}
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
              placeholder="Filter reviews by book or reader..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-white border border-slate-200/90 text-xs sm:text-sm text-[#14131D] placeholder-slate-400 focus:outline-none focus:border-[#7C5CFA] focus:ring-1 focus:ring-[#7C5CFA]"
            />
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {visibleReviews.map((review) => {
            const isLiked = Boolean(likedIds[review.id]);
            const totalLikes = review.likes + (isLiked ? 1 : 0);

            return (
              <article
                key={review.id}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex gap-4 sm:gap-5"
              >
                {/* Left Column: Avatar & Book Cover */}
                <div className="flex flex-col items-center gap-3 shrink-0">
                  <div
                    className={`w-11 h-11 rounded-full bg-gradient-to-br ${review.avatarBg} text-white text-xs font-bold flex items-center justify-center shadow-sm`}
                  >
                    {review.reviewerInitials}
                  </div>
                  <MiniBookCover type={review.coverType} />
                </div>

                {/* Right Column: Review Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-sm font-bold text-[#14131D]">{review.reviewerName}</h2>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-50 text-[#7C5CFA] text-[10px] font-semibold">
                          <FiAward className="w-2.5 h-2.5" />
                          {review.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Reviewed <span className="font-semibold text-slate-600">{review.bookTitle}</span>{' '}
                        by {review.bookAuthor} · {review.timeAgo}
                      </p>
                    </div>
                  </div>

                  {/* Star Rating */}
                  <div className="flex items-center gap-0.5 my-2">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <FaStar
                        key={index}
                        className={`w-3.5 h-3.5 ${
                          index < review.rating ? 'text-amber-400' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  <h3 className="text-[15px] font-bold text-[#14131D]">{review.headline}</h3>
                  <p className="text-[13.5px] text-slate-600 leading-relaxed mt-1">{review.body}</p>

                  {/* Action Buttons */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-5 text-xs text-slate-600">
                    <button
                      type="button"
                      onClick={() => toggleLike(review.id)}
                      className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                        isLiked ? 'text-[#7C5CFA]' : 'hover:text-[#14131D]'
                      }`}
                    >
                      <FiThumbsUp className="w-3.5 h-3.5" />
                      <span>{totalLikes}</span>
                    </button>

                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 font-semibold hover:text-[#14131D] transition-colors"
                    >
                      <FiMessageSquare className="w-3.5 h-3.5" />
                      <span>{review.comments}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare(review.id)}
                      className="inline-flex items-center gap-1.5 font-semibold hover:text-[#14131D] transition-colors"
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
      </div>

      {/* Write a Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-[#14131D]">Write a Book Review</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateReview} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Select Book
                </label>
                <select
                  value={bookTitle}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setBookTitle(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm text-[#14131D] focus:outline-none focus:border-[#7C5CFA]"
                >
                  <option value="Atomic Habits">Atomic Habits — James Clear</option>
                  <option value="The Midnight Library">The Midnight Library — Matt Haig</option>
                  <option value="Project Hail Mary">Project Hail Mary — Andy Weir</option>
                  <option value="Dune">Dune — Frank Herbert</option>
                  <option value="1984">1984 — George Orwell</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Rating</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 focus:outline-none"
                    >
                      <FaStar
                        className={`w-5 h-5 ${
                          star <= rating ? 'text-amber-400' : 'text-slate-200'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Review Headline
                </label>
                <input
                  type="text"
                  required
                  value={headline}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setHeadline(e.target.value)}
                  placeholder="e.g., A must-read for building daily habits"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#7C5CFA]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Review
                </label>
                <textarea
                  rows={4}
                  required
                  value={body}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setBody(e.target.value)}
                  placeholder="Share what stood out to you about this book..."
                  className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#7C5CFA]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs font-semibold shadow-sm"
                >
                  Publish Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}