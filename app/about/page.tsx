'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FiBookOpen,
  FiUsers,
  FiMessageSquare,
  FiStar,
  FiShield,
  FiHeart,
  FiArrowRight,
  FiChevronDown,
  FiMail,
} from 'react-icons/fi';

export interface PlatformStat {
  label: string;
  value: string;
  sublabel: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  icon: 'book' | 'community' | 'shield' | 'heart';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const STATS: PlatformStat[] = [
  { label: 'Books Cataloged', value: '85,000+', sublabel: 'Across 40+ genres' },
  { label: 'Reader Reviews', value: '420,000+', sublabel: 'Verified community notes' },
  { label: 'Active Readers', value: '24,800+', sublabel: 'Monthly book club members' },
  { label: 'Reading Lists', value: '19,500+', sublabel: 'Curated by book lovers' },
];

const CORE_VALUES: CoreValue[] = [
  {
    id: 'val-1',
    title: 'Discovery Without Noise',
    description:
      'Recommendations powered by real readers with matching tastes rather than paid placements or opaque algorithms.',
    icon: 'book',
  },
  {
    id: 'val-2',
    title: 'Thoughtful Conversations',
    description:
      'Whether you finished a 900-page sci-fi epic or a 150-page novella, BookHive gives every perspective room to breathe.',
    icon: 'community',
  },
  {
    id: 'val-3',
    title: 'Spoiler-Safe Spaces',
    description:
      'Chapter-tagged buddy reads and clear spoiler controls let you discuss twists freely without ruining the journey for others.',
    icon: 'shield',
  },
  {
    id: 'val-4',
    title: 'Built for Lifelong Readers',
    description:
      'Track annual reading goals, organize custom bookshelves, and celebrate every milestone with friends.',
    icon: 'heart',
  },
];

const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Is BookHive completely free to use?',
    answer:
      'Yes. Creating an account, tracking your reading progress, writing reviews, and joining public book clubs are 100% free for every reader.',
  },
  {
    id: 'faq-2',
    question: 'How are book ratings calculated?',
    answer:
      'Every rating on BookHive is an unweighted average of ratings submitted by registered community members who have marked the book on their shelf.',
  },
  {
    id: 'faq-3',
    question: 'Can I start my own book club on BookHive?',
    answer:
      'Yes! Any member can launch a reading club, pick a monthly title, schedule buddy-read milestones, and invite friends or open it to the whole community.',
  },
  {
    id: 'faq-4',
    question: 'How do I suggest a missing book or edition?',
    answer:
      'Use the search bar or reach out via our community desk with the book title, author, and ISBN, and our catalog team will add it within 24 hours.',
  },
];

function ValueIcon({ type }: { type: CoreValue['icon'] }) {
  if (type === 'book') return <FiBookOpen className="w-5 h-5 text-[#7C5CFA]" />;
  if (type === 'community') return <FiUsers className="w-5 h-5 text-[#7C5CFA]" />;
  if (type === 'shield') return <FiShield className="w-5 h-5 text-[#7C5CFA]" />;
  return <FiHeart className="w-5 h-5 text-[#7C5CFA]" />;
}

export default function AboutPage() {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  const toggleFaq = (id: string): void => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#14131D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-2xl bg-[#13111C] text-white p-7 sm:p-11 lg:p-14 border border-white/[0.06] shadow-xl">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_80%_25%,rgba(124,92,250,0.34),transparent_55%),radial-gradient(circle_at_15%_85%,rgba(249,115,22,0.2),transparent_50%)]"
          />

          <div className="relative z-10 max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFA]/20 border border-[#8B5CF6]/40 text-xs font-semibold text-[#C4B5FD]">
              <FiBookOpen className="w-3.5 h-3.5" />
              <span>Our Story &amp; Mission</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Where Every Reader Finds Their Next{' '}
              <span className="text-[#8B5CF6]">Favorite Story.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#D5D3E0] leading-relaxed">
              BookHive was built on a simple belief: the best book recommendations come from fellow
              readers, not algorithms. We bring together honest reviews, cozy buddy reads, and
              personal bookshelves in one distraction-free home.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/reviews"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(124,92,250,0.4)] transition-all"
              >
                <span>Explore Reader Reviews</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/community"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#191624]/80 hover:bg-white/[0.08] text-white text-sm font-semibold border border-[#7C5CFA]/60 transition-all"
              >
                Meet the Community
              </Link>
            </div>
          </div>
        </section>

        {/* Community Impact Stats */}
        <section aria-label="BookHive statistics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-[#7C5CFA] tracking-tight">
                {stat.value}
              </p>
              <p className="text-sm font-bold text-[#14131D] mt-1">{stat.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{stat.sublabel}</p>
            </div>
          ))}
        </section>

        {/* How BookHive Works */}
        <section className="bg-white rounded-2xl p-6 sm:p-9 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-[#14131D]">
              Read. Review. Connect.
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Three simple ways BookHive turns solo reading into a shared adventure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl bg-[#F8F9FC] border border-slate-200/70 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-violet-100 text-[#7C5CFA] flex items-center justify-center">
                <FiBookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#14131D]">1. Discover Great Books</h3>
              <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                Browse curated shelves across fiction, sci-fi, biography, and personal growth
                backed by transparent reader ratings.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F8F9FC] border border-slate-200/70 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-violet-100 text-[#7C5CFA] flex items-center justify-center">
                <FiStar className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#14131D]">2. Share Honest Reviews</h3>
              <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                Capture favorite quotes, rate your latest reads, and help other members decide what
                to pick up next.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F8F9FC] border border-slate-200/70 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-violet-100 text-[#7C5CFA] flex items-center justify-center">
                <FiMessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#14131D]">3. Join Live Book Clubs</h3>
              <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                Participate in weekly chapter threads, buddy reads, and annual reading challenges
                with readers worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values + FAQ Two-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left 7 Columns: Core Values */}
          <section className="lg:col-span-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#14131D]">What We Stand For</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CORE_VALUES.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center">
                    <ValueIcon type={item.icon} />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#14131D]">{item.title}</h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Right 5 Columns: Frequently Asked Questions */}
          <section className="lg:col-span-5 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#14131D]">
              Frequently Asked Questions
            </h2>
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] divide-y divide-slate-100">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="p-4 sm:p-5">
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between gap-3 text-left focus:outline-none"
                    >
                      <span className="text-sm font-bold text-[#14131D]">{faq.question}</span>
                      <FiChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#7C5CFA]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Bottom Contact / CTA Banner */}
        <section className="rounded-2xl bg-[#13111C] text-white p-6 sm:p-8 border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold">
              Have a question or want to partner with <span className="text-[#8B5CF6]">BookHive</span>?
            </h2>
            <p className="text-xs sm:text-sm text-[#D5D3E0]">
              Our team loves hearing from authors, independent bookstores, and book club hosts.
            </p>
          </div>
          <a
            href="mailto:hello@bookhive.app"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs sm:text-sm font-semibold shrink-0 transition-all"
          >
            <FiMail className="w-4 h-4" />
            <span>hello@bookhive.app</span>
          </a>
        </section>
      </div>
    </div>
  );
}