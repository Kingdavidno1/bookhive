'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
  FiBookOpen,
  FiBookmark,
  FiTarget,
  FiSettings,
  FiLogOut,
  FiLogIn,
  FiChevronDown,
  FiSearch,
  FiBell,
  FiMenu,
  FiX,
  FiUser,
} from 'react-icons/fi';

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Browse', href: '/browse' },
  { label: 'Community', href: '/community' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [profileOpen, setProfileOpen] = useState<boolean>(false);
  const [notifOpen, setNotifOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const profileRef = useRef<HTMLDivElement | null>(null);
  const notifRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      const target = event.target as Node;
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const userName = session?.user?.name ?? 'Guest Reader';
  const userEmail = session?.user?.email ?? 'Not signed in';
  const userInitials: string | null = session?.user?.name
    ? session.user.name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : null;

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      router.push('/browse');
      return;
    }
    router.push(`/browse?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#13111C]/95 backdrop-blur-md border-b border-white/[0.08] text-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-[#7C5CFA] flex items-center justify-center shadow-[0_4px_14px_rgba(124,92,250,0.45)]">
            <FiBookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight">
            Book<span className="text-[#8B5CF6]">Hive</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#7C5CFA]/20 text-[#C4B5FD]'
                    : 'text-gray-300 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Desktop Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative">
            <FiSearch className="w-3.5 h-3.5 text-gray-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              placeholder="Search books, authors..."
              className="w-56 xl:w-64 h-9 pl-9 pr-3 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white placeholder:text-gray-400 focus:outline-none focus:border-[#7C5CFA]"
            />
          </form>

          {/* Direct Sign In Link when logged out */}
          {status !== 'loading' && !session?.user && (
            <Link
              href="/auth"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs font-semibold transition-colors"
            >
              <FiLogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </Link>
          )}

          {/* Notifications Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-colors relative"
            >
              <FiBell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-[#7C5CFA] absolute top-2 right-2" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-[#1C1929] border border-white/10 shadow-2xl p-3 z-50 space-y-2">
                <p className="text-xs font-bold text-white px-1">Notifications</p>
                <div className="p-2.5 rounded-lg bg-white/[0.04] text-xs text-gray-300">
                  You are 2 books away from hitting your 2026 Reading Goal!
                </div>
                <div className="p-2.5 rounded-lg bg-white/[0.04] text-xs text-gray-300">
                  New discussion started in the Sci-Fi &amp; Fantasy club.
                </div>
              </div>
            )}
          </div>

          {/* Profile Avatar + Chevron Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-label="User profile menu"
              aria-expanded={profileOpen}
              className="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-all cursor-pointer"
            >
              {session?.user?.image ? (
                <img
                  src={session.user.image}
                  alt={userName}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : userInitials ? (
                <span className="w-8 h-8 rounded-full bg-[#8B6CEF] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  {userInitials}
                </span>
              ) : (
                <span className="w-8 h-8 rounded-full bg-white/[0.08] text-gray-300 flex items-center justify-center">
                  <FiUser className="w-4 h-4" />
                </span>
              )}
              <FiChevronDown
                className={`w-3.5 h-3.5 text-gray-300 transition-transform duration-150 ${
                  profileOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-[#1C1929] border border-white/10 shadow-2xl py-1.5 z-50">
                <div className="px-4 py-2.5 border-b border-white/10">
                  <p className="text-sm font-semibold text-white truncate">
                    {status === 'loading' ? 'Checking session...' : userName}
                  </p>
                  <p className="text-xs text-gray-400 truncate">{userEmail}</p>
                </div>

                <Link
                  href="/bookshelf"
                  onClick={() => setProfileOpen(false)}
                  className="w-full px-4 py-2 text-left text-xs text-gray-200 hover:bg-white/[0.06] flex items-center gap-2.5"
                >
                  <FiBookOpen className="w-3.5 h-3.5 text-gray-400" />
                  <span>My Bookshelf</span>
                </Link>

                <Link
                  href="/saved-lists"
                  onClick={() => setProfileOpen(false)}
                  className="w-full px-4 py-2 text-left text-xs text-gray-200 hover:bg-white/[0.06] flex items-center gap-2.5"
                >
                  <FiBookmark className="w-3.5 h-3.5 text-gray-400" />
                  <span>Saved Lists</span>
                </Link>

                <Link
                  href="/reading-goals"
                  onClick={() => setProfileOpen(false)}
                  className="w-full px-4 py-2 text-left text-xs text-gray-200 hover:bg-white/[0.06] flex items-center gap-2.5"
                >
                  <FiTarget className="w-3.5 h-3.5 text-gray-400" />
                  <span>Reading Goals</span>
                </Link>

                <Link
                  href="/settings"
                  onClick={() => setProfileOpen(false)}
                  className="w-full px-4 py-2 text-left text-xs text-gray-200 hover:bg-white/[0.06] flex items-center gap-2.5"
                >
                  <FiSettings className="w-3.5 h-3.5 text-gray-400" />
                  <span>Account Settings</span>
                </Link>

                <div className="my-1 border-t border-white/10" />

                {session?.user ? (
                  <button
                    type="button"
                    onClick={async () => {
                      setProfileOpen(false);
                      await signOut({ callbackUrl: '/auth' });
                    }}
                    className="w-full px-4 py-2 text-left text-xs text-rose-400 hover:bg-white/[0.06] flex items-center gap-2.5 cursor-pointer"
                  >
                    <FiLogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                ) : (
                  <Link
                    href="/auth"
                    onClick={() => setProfileOpen(false)}
                    className="w-full px-4 py-2 text-left text-xs text-emerald-400 hover:bg-white/[0.06] flex items-center gap-2.5 font-semibold"
                  >
                    <FiLogIn className="w-3.5 h-3.5" />
                    <span>Sign In</span>
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile navigation"
            className="md:hidden w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-gray-300"
          >
            {mobileMenuOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 border-t border-white/10 bg-[#13111C] space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <FiSearch className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              placeholder="Search books, authors..."
              className="w-full h-9 pl-9 pr-3 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white placeholder:text-gray-400 focus:outline-none focus:border-[#7C5CFA]"
            />
          </form>

          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold ${
                    isActive
                      ? 'bg-[#7C5CFA]/20 text-[#C4B5FD]'
                      : 'text-gray-300 hover:bg-white/[0.05]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {!session?.user && (
              <Link
                href="/auth"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-emerald-400 hover:bg-white/[0.05]"
              >
                Sign In
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}