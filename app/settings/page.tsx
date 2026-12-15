'use client';

import React, { useState } from 'react';
import {
  FiSettings,
  FiUser,
  FiBell,
  FiLock,
  FiBookOpen,
  FiCheck,
  FiShield,
  FiTrash2,
  FiSun,
  FiMoon,
  FiMonitor,
} from 'react-icons/fi';
import { BOOK_GENRES, type BookGenre } from '../data/books';
import { useTheme, type ThemeMode } from '../components/ThemeProvider';

export type SettingsTab =
  | 'Profile'
  | 'Appearance'
  | 'Reading Preferences'
  | 'Notifications'
  | 'Privacy & Security';

export type ProfileVisibility = 'Public' | 'Community Only' | 'Private';

export interface NotificationSettings {
  reviewLikes: boolean;
  clubReminders: boolean;
  weeklyDigest: boolean;
  newRecommendations: boolean;
}

interface ThemeOptionCard {
  mode: ThemeMode;
  title: string;
  subtitle: string;
  previewBg: string;
  previewAccent: string;
  icon: React.ReactNode;
}

export default function AccountSettingsPage() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<SettingsTab>('Appearance');
  const [savedBanner, setSavedBanner] = useState<boolean>(false);

  // Profile state
  const [fullName, setFullName] = useState<string>('David Nwafor');
  const [username, setUsername] = useState<string>('davidnwafor');
  const [email, setEmail] = useState<string>('david.nwafor@bookhive.app');
  const [location, setLocation] = useState<string>('Abuja, Nigeria');
  const [bio, setBio] = useState<string>(
    'Avid reader of behavioral psychology, speculative sci-fi, and modern literary fiction. Tracking 30 books in 2026.'
  );

  // Reading preferences state
  const [favoriteGenres, setFavoriteGenres] = useState<Exclude<BookGenre, 'All'>[]>([
    'Self-Development & Habits',
    'Science Fiction & Fantasy',
    'Fiction & Literature',
  ]);
  const [spoilerProtection, setSpoilerProtection] = useState<boolean>(true);
  const [defaultShelfPrivacy, setDefaultShelfPrivacy] = useState<ProfileVisibility>('Public');

  // Notification preferences state
  const [notifications, setNotifications] = useState<NotificationSettings>({
    reviewLikes: true,
    clubReminders: true,
    weeklyDigest: true,
    newRecommendations: false,
  });

  // Security state
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(true);
  const [currentPassword, setCurrentPassword] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');

  const tabs: { id: SettingsTab; icon: React.ReactNode }[] = [
    { id: 'Profile', icon: <FiUser className="w-4 h-4" /> },
    { id: 'Appearance', icon: <FiSun className="w-4 h-4" /> },
    { id: 'Reading Preferences', icon: <FiBookOpen className="w-4 h-4" /> },
    { id: 'Notifications', icon: <FiBell className="w-4 h-4" /> },
    { id: 'Privacy & Security', icon: <FiLock className="w-4 h-4" /> },
  ];

  const themeOptions: ThemeOptionCard[] = [
    {
      mode: 'light',
      title: 'Light Theme',
      subtitle: 'Crisp off-white reading surfaces with high-contrast dark text.',
      previewBg: 'bg-[#F6F7FB] border-slate-200',
      previewAccent: 'bg-white border-slate-200',
      icon: <FiSun className="w-5 h-5 text-amber-500" />,
    },
    {
      mode: 'dark',
      title: 'Dark Theme',
      subtitle: 'Deep midnight #13111C surfaces designed for comfortable night reading.',
      previewBg: 'bg-[#13111C] border-white/10',
      previewAccent: 'bg-[#1E1B2E] border-white/10',
      icon: <FiMoon className="w-5 h-5 text-[#A78BFA]" />,
    },
    {
      mode: 'default',
      title: 'Default (System)',
      subtitle: 'Automatically matches your device’s light or dark appearance setting.',
      previewBg: 'bg-gradient-to-r from-[#F6F7FB] via-[#7C5CFA]/30 to-[#13111C] border-violet-300',
      previewAccent: 'bg-[#7C5CFA]',
      icon: <FiMonitor className="w-5 h-5 text-[#7C5CFA]" />,
    },
  ];

  const selectableGenres = BOOK_GENRES.filter(
    (g): g is Exclude<BookGenre, 'All'> => g !== 'All'
  );

  const triggerSaveFeedback = (): void => {
    setSavedBanner(true);
    setTimeout(() => {
      setSavedBanner(false);
    }, 2400);
  };

  const handleSaveForm = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setCurrentPassword('');
    setNewPassword('');
    triggerSaveFeedback();
  };

  const toggleGenre = (genre: Exclude<BookGenre, 'All'>): void => {
    setFavoriteGenres((prev) =>
      prev.includes(genre) ? prev.filter((item) => item !== genre) : [...prev, genre]
    );
  };

  const toggleNotification = (key: keyof NotificationSettings): void => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] dark:bg-[#0E0C15] text-[#14131D] dark:text-white transition-colors duration-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-7">
        {/* Top Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-[#13111C] text-white p-6 sm:p-9 border border-white/[0.06] shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(124,92,250,0.32),transparent_55%),radial-gradient(circle_at_15%_80%,rgba(249,115,22,0.18),transparent_50%)]"
          />

          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFA]/20 border border-[#8B5CF6]/40 text-xs font-semibold text-[#C4B5FD]">
              <FiSettings className="w-3.5 h-3.5" />
              <span>Account &amp; Preferences</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Account <span className="text-[#8B5CF6]">Settings</span>
            </h1>
            <p className="text-sm text-[#D5D3E0]">
              Manage your BookHive profile, theme mode, favorite genres, and privacy controls.
            </p>
          </div>

          {savedBanner && (
            <div className="relative z-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs sm:text-sm font-semibold shrink-0">
              <FiCheck className="w-4 h-4" />
              <span>Changes saved successfully</span>
            </div>
          )}
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Settings Menu */}
          <aside className="lg:col-span-3 bg-white dark:bg-[#171422] rounded-2xl p-3 border border-slate-200/80 dark:border-white/10 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-all ${
                    isActive
                      ? 'bg-[#7C5CFA] text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.06] hover:text-[#14131D] dark:hover:text-white'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.id}</span>
                </button>
              );
            })}
          </aside>

          {/* Right Form Area */}
          <section className="lg:col-span-9 bg-white dark:bg-[#171422] rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-white/10 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <form onSubmit={handleSaveForm} className="space-y-6">
              {activeTab === 'Appearance' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-white/10">
                    <div>
                      <h2 className="text-lg font-bold text-[#14131D] dark:text-white">
                        Theme Mode
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Choose how BookHive looks across your device. Currently active:{' '}
                        <span className="font-semibold text-[#7C5CFA] capitalize">
                          {theme === 'default' ? `Default (${resolvedTheme})` : theme}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {themeOptions.map((option) => {
                      const isSelected = theme === option.mode;
                      return (
                        <button
                          key={option.mode}
                          type="button"
                          onClick={() => {
                            setTheme(option.mode);
                            triggerSaveFeedback();
                          }}
                          className={`text-left rounded-2xl p-4 border-2 transition-all flex flex-col justify-between gap-4 ${
                            isSelected
                              ? 'border-[#7C5CFA] bg-violet-50/50 dark:bg-[#7C5CFA]/15 shadow-sm'
                              : 'border-slate-200/80 dark:border-white/10 bg-[#F8F9FC] dark:bg-[#1E1A2B] hover:border-violet-300'
                          }`}
                        >
                          {/* Mini UI Preview Box */}
                          <div
                            className={`w-full h-24 rounded-xl border p-3 flex flex-col justify-between ${option.previewBg}`}
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#7C5CFA]" />
                              <span className="w-12 h-2 rounded-full bg-slate-400/40" />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div className={`h-8 rounded-lg border ${option.previewAccent}`} />
                              <div className={`h-8 rounded-lg border ${option.previewAccent}`} />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                {option.icon}
                                <span className="text-sm font-bold text-[#14131D] dark:text-white">
                                  {option.title}
                                </span>
                              </div>
                              {isSelected && (
                                <span className="w-5 h-5 rounded-full bg-[#7C5CFA] text-white flex items-center justify-center">
                                  <FiCheck className="w-3 h-3" />
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                              {option.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'Profile' && (
                <>
                  <div className="flex items-center gap-4 pb-5 border-b border-slate-100 dark:border-white/10">
                    <div className="w-16 h-16 rounded-full bg-[#8B6CEF] text-white text-xl font-extrabold flex items-center justify-center shrink-0 shadow-sm">
                      {fullName.trim().charAt(0).toUpperCase() || 'D'}
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-[#14131D] dark:text-white">
                        {fullName}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        @{username} · BookHive Member
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFullName(e.target.value)
                        }
                        className="w-full h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1E1A2B] text-sm focus:outline-none focus:border-[#7C5CFA]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Username
                      </label>
                      <input
                        type="text"
                        required
                        value={username}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setUsername(e.target.value)
                        }
                        className="w-full h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1E1A2B] text-sm focus:outline-none focus:border-[#7C5CFA]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setEmail(e.target.value)
                        }
                        className="w-full h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1E1A2B] text-sm focus:outline-none focus:border-[#7C5CFA]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Location
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setLocation(e.target.value)
                        }
                        className="w-full h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1E1A2B] text-sm focus:outline-none focus:border-[#7C5CFA]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Reader Bio
                    </label>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                        setBio(e.target.value)
                      }
                      className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1E1A2B] text-sm focus:outline-none focus:border-[#7C5CFA]"
                    />
                  </div>
                </>
              )}

              {activeTab === 'Reading Preferences' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-[#14131D] dark:text-white">
                      Favorite Book Genres
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Select the genres you enjoy most to personalize your BookHive recommendations.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectableGenres.map((genre) => {
                        const selected = favoriteGenres.includes(genre);
                        return (
                          <button
                            key={genre}
                            type="button"
                            onClick={() => toggleGenre(genre)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                              selected
                                ? 'bg-[#7C5CFA] text-white border-[#7C5CFA]'
                                : 'bg-[#F8F9FC] dark:bg-[#1E1A2B] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10'
                            }`}
                          >
                            {genre}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#14131D] dark:text-white">
                        Spoiler Shield in Reviews &amp; Discussions
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Automatically blur plot spoilers for books currently on your Want to Read
                        shelf.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSpoilerProtection((prev) => !prev)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        spoilerProtection
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-400/30'
                          : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {spoilerProtection ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-white/10">
                    <label className="block text-sm font-bold text-[#14131D] dark:text-white mb-1">
                      Default Bookshelf Visibility
                    </label>
                    <select
                      value={defaultShelfPrivacy}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setDefaultShelfPrivacy(e.target.value as ProfileVisibility)
                      }
                      className="w-full sm:w-72 h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1E1A2B] text-sm focus:outline-none focus:border-[#7C5CFA]"
                    >
                      <option value="Public">Public (Anyone on BookHive)</option>
                      <option value="Community Only">Community Members Only</option>
                      <option value="Private">Private (Only Me)</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab === 'Notifications' && (
                <div className="space-y-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#14131D] dark:text-white">
                      Notification Alerts
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Choose which updates appear in your BookHive bell menu and email digest.
                    </p>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-white/10 border border-slate-200/80 dark:border-white/10 rounded-xl px-4">
                    {(
                      [
                        {
                          key: 'reviewLikes',
                          title: 'Review Likes & Replies',
                          desc: 'Notify me when readers like or comment on my book reviews.',
                        },
                        {
                          key: 'clubReminders',
                          title: 'Book Club Session Reminders',
                          desc: 'Send alerts before live buddy-read discussions begin.',
                        },
                        {
                          key: 'weeklyDigest',
                          title: 'Weekly Reading Progress Summary',
                          desc: 'Receive a Sunday recap of pages read and streak milestones.',
                        },
                        {
                          key: 'newRecommendations',
                          title: 'Curated Book Picks',
                          desc: 'Occasional highlights based on your favorite genres.',
                        },
                      ] as const
                    ).map((item) => {
                      const active = notifications[item.key];
                      return (
                        <div
                          key={item.key}
                          className="py-4 flex items-center justify-between gap-4"
                        >
                          <div>
                            <h3 className="text-sm font-bold text-[#14131D] dark:text-white">
                              {item.title}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleNotification(item.key)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-colors ${
                              active
                                ? 'bg-[#7C5CFA] text-white'
                                : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {active ? 'On' : 'Off'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'Privacy & Security' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-[#14131D] dark:text-white">
                      Password &amp; Security
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Update your password or manage two-factor authentication.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Current Password
                      </label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setCurrentPassword(e.target.value)
                        }
                        placeholder="••••••••"
                        className="w-full h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1E1A2B] text-sm focus:outline-none focus:border-[#7C5CFA]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setNewPassword(e.target.value)
                        }
                        placeholder="Minimum 8 characters"
                        className="w-full h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1E1A2B] text-sm focus:outline-none focus:border-[#7C5CFA]"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F8F9FC] dark:bg-[#1E1A2B] border border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <FiShield className="w-5 h-5 text-[#7C5CFA] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-[#14131D] dark:text-white">
                          Two-Factor Authentication (2FA)
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Add an extra layer of protection when signing in to BookHive.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTwoFactorEnabled((prev) => !prev)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold shrink-0 ${
                        twoFactorEnabled
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-400/30'
                          : 'bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {twoFactorEnabled ? 'Active' : 'Enable'}
                    </button>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-rose-500">Deactivate Account</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Temporarily hide your profile, shelves, and reviews from BookHive.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 text-xs font-semibold shrink-0"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                      <span>Deactivate</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Save Footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  <FiCheck className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}