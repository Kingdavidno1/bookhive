'use client';

import React, { useState } from 'react';
import {
  FiUsers,
  FiMessageCircle,
  FiCalendar,
  FiHeart,
  FiSend,
  FiCheck,
  FiPlus,
  FiX,
  FiAward,
  FiBookOpen,
  FiTrendingUp,
} from 'react-icons/fi';

export type DiscussionCategory =
  | 'All Topics'
  | 'Book Clubs'
  | 'Recommendations'
  | 'Reading Challenges'
  | 'Author Spotlights';

export interface DiscussionThread {
  id: string;
  authorName: string;
  authorInitials: string;
  avatarBg: string;
  roleBadge: string;
  timeAgo: string;
  category: Exclude<DiscussionCategory, 'All Topics'>;
  title: string;
  excerpt: string;
  bookTag?: string;
  likes: number;
  replies: number;
}

export interface BookClub {
  id: string;
  name: string;
  currentBook: string;
  membersCount: string;
  nextSession: string;
  accentBg: string;
}

export interface TopContributor {
  rank: number;
  name: string;
  initials: string;
  avatarBg: string;
  booksRead: number;
  reviewsCount: number;
}

const INITIAL_THREADS: DiscussionThread[] = [
  {
    id: 'th-1',
    authorName: 'Sarah Johnson',
    authorInitials: 'SJ',
    avatarBg: 'from-amber-600 to-stone-800',
    roleBadge: 'Book Club Host',
    timeAgo: '1 hour ago',
    category: 'Book Clubs',
    title: 'December Buddy Read: Chapters 1–8 of The Midnight Library',
    excerpt:
      'Welcome everyone! Let us know which alternate life Nora visited first that surprised you the most. Keep spoilers tagged for folks still catching up.',
    bookTag: 'The Midnight Library',
    likes: 64,
    replies: 29,
  },
  {
    id: 'th-2',
    authorName: 'David Nwafor',
    authorInitials: 'DN',
    avatarBg: 'from-slate-600 to-slate-800',
    roleBadge: 'Top Reviewer',
    timeAgo: '4 hours ago',
    category: 'Reading Challenges',
    title: 'How many books did you finish in 2026 so far — and what was your #1 read?',
    excerpt:
      'I just hit 28 out of my 30-book goal for the year! Atomic Habits and Project Hail Mary easily tied for my favorites. Drop your lists below.',
    bookTag: '2026 Reading Goal',
    likes: 112,
    replies: 54,
  },
  {
    id: 'th-3',
    authorName: 'Amaka Okafor',
    authorInitials: 'AO',
    avatarBg: 'from-emerald-600 to-teal-900',
    roleBadge: 'Verified Reader',
    timeAgo: 'Yesterday',
    category: 'Recommendations',
    title: 'Looking for fast-paced sci-fi like Project Hail Mary with great humor',
    excerpt:
      'Finished Andy Weir’s latest and now I have a massive book hangover. Would love recommendations with clever science, strong friendships, and optimistic energy.',
    bookTag: 'Project Hail Mary',
    likes: 48,
    replies: 33,
  },
  {
    id: 'th-4',
    authorName: 'Michael Chen',
    authorInitials: 'MC',
    avatarBg: 'from-indigo-600 to-violet-900',
    roleBadge: 'Sci-Fi Enthusiast',
    timeAgo: '2 days ago',
    category: 'Author Spotlights',
    title: 'Why Frank Herbert’s ecological world-building in Dune still feels ahead of its time',
    excerpt:
      'Re-reading Dune before starting Dune Messiah made me appreciate how every political decision on Arrakis ties directly back to water scarcity and desert survival.',
    bookTag: 'Dune',
    likes: 83,
    replies: 21,
  },
];

const BOOK_CLUBS: BookClub[] = [
  {
    id: 'club-1',
    name: 'Mindful Habits & Growth',
    currentBook: 'Atomic Habits',
    membersCount: '2,410 members',
    nextSession: 'Sun · 6:00 PM',
    accentBg: 'bg-amber-500/15 text-amber-400 border-amber-400/30',
  },
  {
    id: 'club-2',
    name: 'Cosmic Pages Sci-Fi Club',
    currentBook: 'Project Hail Mary',
    membersCount: '1,890 members',
    nextSession: 'Wed · 7:30 PM',
    accentBg: 'bg-[#7C5CFA]/20 text-[#C4B5FD] border-[#8B5CF6]/40',
  },
  {
    id: 'club-3',
    name: 'Modern Fiction & Classics',
    currentBook: 'The Midnight Library',
    membersCount: '3,120 members',
    nextSession: 'Fri · 5:00 PM',
    accentBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-400/30',
  },
];

const TOP_CONTRIBUTORS: TopContributor[] = [
  {
    rank: 1,
    name: 'David Nwafor',
    initials: 'DN',
    avatarBg: 'from-slate-600 to-slate-800',
    booksRead: 42,
    reviewsCount: 38,
  },
  {
    rank: 2,
    name: 'Sarah Johnson',
    initials: 'SJ',
    avatarBg: 'from-amber-600 to-stone-800',
    booksRead: 39,
    reviewsCount: 31,
  },
  {
    rank: 3,
    name: 'Michael Chen',
    initials: 'MC',
    avatarBg: 'from-indigo-600 to-violet-900',
    booksRead: 35,
    reviewsCount: 27,
  },
  {
    rank: 4,
    name: 'Amaka Okafor',
    initials: 'AO',
    avatarBg: 'from-emerald-600 to-teal-900',
    booksRead: 31,
    reviewsCount: 24,
  },
];

export default function CommunityPage() {
  const [threads, setThreads] = useState<DiscussionThread[]>(INITIAL_THREADS);
  const [selectedCategory, setSelectedCategory] = useState<DiscussionCategory>('All Topics');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [joinedClubs, setJoinedClubs] = useState<Record<string, boolean>>({ 'club-1': true });
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  // New discussion form state
  const [category, setCategory] =
    useState<Exclude<DiscussionCategory, 'All Topics'>>('Book Clubs');
  const [title, setTitle] = useState<string>('');
  const [bookTag, setBookTag] = useState<string>('');
  const [excerpt, setExcerpt] = useState<string>('');

  const categories: DiscussionCategory[] = [
    'All Topics',
    'Book Clubs',
    'Recommendations',
    'Reading Challenges',
    'Author Spotlights',
  ];

  const filteredThreads =
    selectedCategory === 'All Topics'
      ? threads
      : threads.filter((thread) => thread.category === selectedCategory);

  const toggleLike = (id: string): void => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleJoinClub = (clubId: string): void => {
    setJoinedClubs((prev) => ({ ...prev, [clubId]: !prev[clubId] }));
  };

  const handleCreateThread = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!title.trim() || !excerpt.trim()) return;

    const created: DiscussionThread = {
      id: `th-${Date.now()}`,
      authorName: 'David Nwafor',
      authorInitials: 'DN',
      avatarBg: 'from-[#7C5CFA] to-indigo-900',
      roleBadge: 'Community Member',
      timeAgo: 'Just now',
      category,
      title: title.trim(),
      excerpt: excerpt.trim(),
      bookTag: bookTag.trim() || undefined,
      likes: 1,
      replies: 0,
    };

    setThreads((prev) => [created, ...prev]);
    setTitle('');
    setBookTag('');
    setExcerpt('');
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#14131D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-8">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-[#13111C] text-white p-6 sm:p-9 border border-white/[0.06] shadow-xl">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_85%_30%,rgba(124,92,250,0.32),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(249,115,22,0.18),transparent_50%)]"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFA]/20 border border-[#8B5CF6]/40 text-xs font-semibold text-[#C4B5FD]">
                <FiUsers className="w-3.5 h-3.5" />
                <span>24,800+ Active Readers</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Welcome to the <span className="text-[#8B5CF6]">BookHive</span> Community
              </h1>
              <p className="text-sm sm:text-base text-[#D5D3E0] leading-relaxed">
                Join live book clubs, swap personalized reading recommendations, and track annual
                reading challenges alongside fellow book lovers.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(124,92,250,0.4)] transition-all shrink-0"
            >
              <FiPlus className="w-4 h-4" />
              <span>Start a Discussion</span>
            </button>
          </div>
        </section>

        {/* Main Content Grid: Left Discussions (8 cols) + Right Clubs & Leaderboard (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Category Filters + Discussion Feed */}
          <div className="lg:col-span-8 space-y-5">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((item) => {
                const active = selectedCategory === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSelectedCategory(item)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? 'bg-[#7C5CFA] text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200/80 hover:text-[#14131D]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            {/* Discussion Cards */}
            <div className="space-y-4">
              {filteredThreads.map((thread) => {
                const isLiked = Boolean(likedIds[thread.id]);
                const totalLikes = thread.likes + (isLiked ? 1 : 0);

                return (
                  <article
                    key={thread.id}
                    className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:border-violet-200 transition-all"
                  >
                    {/* Top Row: Author + Category Pill */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full bg-gradient-to-br ${thread.avatarBg} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                        >
                          {thread.authorInitials}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h2 className="text-sm font-bold text-[#14131D]">{thread.authorName}</h2>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-50 text-[#7C5CFA] text-[10px] font-semibold">
                              <FiAward className="w-2.5 h-2.5" />
                              {thread.roleBadge}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400">{thread.timeAgo}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {thread.bookTag && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-medium">
                            <FiBookOpen className="w-3 h-3 text-[#7C5CFA]" />
                            {thread.bookTag}
                          </span>
                        )}
                        <span className="px-2.5 py-1 rounded-lg bg-violet-50 text-[#7C5CFA] text-[11px] font-semibold">
                          {thread.category}
                        </span>
                      </div>
                    </div>

                    {/* Thread Body */}
                    <div className="mt-3.5">
                      <h3 className="text-base sm:text-[17px] font-bold text-[#14131D] leading-snug">
                        {thread.title}
                      </h3>
                      <p className="text-[13.5px] text-slate-600 leading-relaxed mt-1.5">
                        {thread.excerpt}
                      </p>
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-6 text-xs text-slate-600">
                      <button
                        type="button"
                        onClick={() => toggleLike(thread.id)}
                        className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                          isLiked ? 'text-[#7C5CFA]' : 'hover:text-[#14131D]'
                        }`}
                      >
                        <FiHeart className="w-3.5 h-3.5" />
                        <span>{totalLikes} Likes</span>
                      </button>

                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 font-semibold hover:text-[#14131D] transition-colors"
                      >
                        <FiMessageCircle className="w-3.5 h-3.5" />
                        <span>{thread.replies} Replies</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Book Clubs + Top Readers */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Active Book Clubs */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FiUsers className="w-4 h-4 text-[#7C5CFA]" />
                  <h2 className="text-[16px] font-bold text-[#14131D]">Active Book Clubs</h2>
                </div>
                <span className="text-xs font-semibold text-[#7C5CFA]">3 Live</span>
              </div>

              <div className="space-y-3">
                {BOOK_CLUBS.map((club) => {
                  const joined = Boolean(joinedClubs[club.id]);
                  return (
                    <div
                      key={club.id}
                      className="p-3.5 rounded-xl bg-[#F8F9FC] border border-slate-200/70 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-[#14131D]">{club.name}</h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Reading:{' '}
                            <span className="font-semibold text-slate-700">{club.currentBook}</span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleJoinClub(club.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 inline-flex items-center gap-1 ${
                            joined
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white'
                          }`}
                        >
                          {joined ? (
                            <>
                              <FiCheck className="w-3 h-3" />
                              <span>Joined</span>
                            </>
                          ) : (
                            <span>Join Club</span>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
                        <span>{club.membersCount}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                          <FiCalendar className="w-3 h-3 text-[#7C5CFA]" />
                          {club.nextSession}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top Readers This Month */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4">
              <div className="flex items-center gap-2">
                <FiTrendingUp className="w-4 h-4 text-[#7C5CFA]" />
                <h2 className="text-[16px] font-bold text-[#14131D]">Top Readers This Month</h2>
              </div>

              <ol className="space-y-3">
                {TOP_CONTRIBUTORS.map((reader) => (
                  <li key={reader.rank} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-4 text-xs font-bold text-slate-500 text-center">
                        {reader.rank}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-full bg-gradient-to-br ${reader.avatarBg} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                      >
                        {reader.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#14131D] truncate">
                          {reader.name}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {reader.booksRead} books · {reader.reviewsCount} reviews
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>

      {/* Start a Discussion Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-[#14131D]">Start a New Discussion</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateThread} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Topic Category
                  </label>
                  <select
                    value={category}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setCategory(e.target.value as Exclude<DiscussionCategory, 'All Topics'>)
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm text-[#14131D] focus:outline-none focus:border-[#7C5CFA]"
                  >
                    <option value="Book Clubs">Book Clubs</option>
                    <option value="Recommendations">Recommendations</option>
                    <option value="Reading Challenges">Reading Challenges</option>
                    <option value="Author Spotlights">Author Spotlights</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Related Book (Optional)
                  </label>
                  <input
                    type="text"
                    value={bookTag}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBookTag(e.target.value)}
                    placeholder="e.g., Dune"
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#7C5CFA]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Discussion Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                  placeholder="Ask a question or share a reading topic..."
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#7C5CFA]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Details</label>
                <textarea
                  rows={4}
                  required
                  value={excerpt}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setExcerpt(e.target.value)}
                  placeholder="Write your thoughts for the BookHive community..."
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
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs font-semibold shadow-sm"
                >
                  <FiSend className="w-3.5 h-3.5" />
                  <span>Post Discussion</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}