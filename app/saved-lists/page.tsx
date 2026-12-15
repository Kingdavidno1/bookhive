'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FiBookmark,
  FiPlus,
  FiX,
  FiTrash2,
  FiShare2,
  FiCheck,
  FiLock,
  FiGlobe,
  FiArrowRight,
  FiFolder,
} from 'react-icons/fi';
import { FaStar } from 'react-icons/fa6';
import { BOOKS_CATALOG, type BookRecord } from '../data/books';

export type ListVisibility = 'Public' | 'Private';

export interface CuratedReadingList {
  id: string;
  name: string;
  description: string;
  visibility: ListVisibility;
  updatedAt: string;
  books: BookRecord[];
}

const INITIAL_SAVED_LISTS: CuratedReadingList[] = [
  {
    id: 'list-1',
    name: 'Weekend Page-Turners',
    description: 'Fast-paced stories and gripping narratives I can finish over a cozy weekend.',
    visibility: 'Public',
    updatedAt: 'Updated 2 days ago',
    books: [
      BOOKS_CATALOG[1], // Project Hail Mary
      BOOKS_CATALOG[14], // The Silent Patient
      BOOKS_CATALOG[22], // The Patient and Impatient Twin
    ],
  },
  {
    id: 'list-2',
    name: 'Habits, Focus & Mindset',
    description: 'Practical non-fiction books for building better daily systems and deep focus.',
    visibility: 'Public',
    updatedAt: 'Updated 5 days ago',
    books: [
      BOOKS_CATALOG[0], // Atomic Habits
      BOOKS_CATALOG[6], // The Psychology of Money
      BOOKS_CATALOG[7], // Deep Work
      BOOKS_CATALOG[21], // The Subtle Art of Not Giving a F*ck
    ],
  },
  {
    id: 'list-3',
    name: 'Modern & Classic Fiction Essentials',
    description: 'Unforgettable character-driven novels worth re-reading and discussing.',
    visibility: 'Private',
    updatedAt: 'Updated 1 week ago',
    books: [
      BOOKS_CATALOG[2], // The Midnight Library
      BOOKS_CATALOG[20], // Native Son
      BOOKS_CATALOG[36], // Things Fall Apart
    ],
  },
];

function ListBookBadge({ book }: { book: BookRecord }) {
  const paletteByTheme: Record<string, string> = {
    atomic: 'from-[#F5EFE2] to-[#E5DEC9] text-[#B88122]',
    hailmary: 'from-[#1A1612] via-[#3A2E14] to-[#0E0D0C] text-amber-300',
    midnight: 'from-[#0C2233] to-[#081724] text-[#F3D27A]',
    nativeson: 'from-[#1F1A17] via-[#451A03] to-[#110E0C] text-amber-200',
    notgivingafuck: 'from-[#EA580C] via-[#C2410C] to-[#431407] text-white',
    twinbond: 'from-[#312E81] via-[#5B21B6] to-[#1E1B4B] text-violet-200',
    courtyard: 'from-[#3F2E21] to-[#1C140E] text-amber-300',
  };

  const styleClass =
    paletteByTheme[book.coverTheme] ?? 'from-[#1E1B4B] to-[#0F172A] text-violet-200';

  return (
    <div
      className={`w-12 h-16 rounded-lg bg-gradient-to-br ${styleClass} p-1.5 flex items-center justify-center text-center shrink-0 select-none shadow-xs`}
    >
      <span className="text-[8.5px] font-extrabold leading-tight line-clamp-3">
        {book.title}
      </span>
    </div>
  );
}

export default function SavedListsPage() {
  const [lists, setLists] = useState<CuratedReadingList[]>(INITIAL_SAVED_LISTS);
  const [selectedListId, setSelectedListId] = useState<string>(INITIAL_SAVED_LISTS[0].id);
  const [sharedListId, setSharedListId] = useState<string | null>(null);

  // Create new list modal state
  const [createModalOpen, setCreateModalOpen] = useState<boolean>(false);
  const [newListName, setNewListName] = useState<string>('');
  const [newListDescription, setNewListDescription] = useState<string>('');
  const [newListVisibility, setNewListVisibility] = useState<ListVisibility>('Public');

  // Add book to selected list modal state
  const [addBookModalOpen, setAddBookModalOpen] = useState<boolean>(false);
  const [selectedBookIdToAdd, setSelectedBookIdToAdd] = useState<string>(BOOKS_CATALOG[3].id);

  const activeList = lists.find((item) => item.id === selectedListId) ?? lists[0] ?? null;

  const handleCreateList = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!newListName.trim()) return;

    const created: CuratedReadingList = {
      id: `list-${Date.now()}`,
      name: newListName.trim(),
      description:
        newListDescription.trim() || 'A custom BookHive reading list curated for upcoming reads.',
      visibility: newListVisibility,
      updatedAt: 'Created just now',
      books: [],
    };

    setLists((prev) => [created, ...prev]);
    setSelectedListId(created.id);
    setNewListName('');
    setNewListDescription('');
    setNewListVisibility('Public');
    setCreateModalOpen(false);
  };

  const handleAddBookToList = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!activeList) return;

    const bookToAdd = BOOKS_CATALOG.find((b) => b.id === selectedBookIdToAdd);
    if (!bookToAdd) return;

    setLists((prev) =>
      prev.map((list) => {
        if (list.id !== activeList.id) return list;
        const alreadyExists = list.books.some((b) => b.id === bookToAdd.id);
        if (alreadyExists) return list;
        return {
          ...list,
          updatedAt: 'Updated just now',
          books: [bookToAdd, ...list.books],
        };
      })
    );

    setAddBookModalOpen(false);
  };

  const handleRemoveBookFromList = (listId: string, bookId: string): void => {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? {
              ...list,
              updatedAt: 'Updated just now',
              books: list.books.filter((b) => b.id !== bookId),
            }
          : list
      )
    );
  };

  const handleToggleVisibility = (listId: string): void => {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? {
              ...list,
              visibility: list.visibility === 'Public' ? 'Private' : 'Public',
            }
          : list
      )
    );
  };

  const handleShareList = (listId: string): void => {
    setSharedListId(listId);
    setTimeout(() => {
      setSharedListId((current) => (current === listId ? null : current));
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#14131D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-7">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-[#13111C] text-white p-6 sm:p-9 border border-white/[0.06] shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(124,92,250,0.32),transparent_55%),radial-gradient(circle_at_15%_80%,rgba(249,115,22,0.18),transparent_50%)]"
          />

          <div className="relative z-10 space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFA]/20 border border-[#8B5CF6]/40 text-xs font-semibold text-[#C4B5FD]">
              <FiBookmark className="w-3.5 h-3.5" />
              <span>{lists.length} Custom Reading Lists</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              My <span className="text-[#8B5CF6]">Saved Lists</span>
            </h1>
            <p className="text-sm sm:text-base text-[#D5D3E0]">
              Organize themed book collections, curate gift recommendations, and share public reading
              lists with the BookHive community.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCreateModalOpen(true)}
            className="relative z-10 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(124,92,250,0.4)] transition-all shrink-0"
          >
            <FiPlus className="w-4 h-4" />
            <span>Create New List</span>
          </button>
        </section>

        {/* Two-Column Layout: Left List Selector (4 cols) + Right List Detail (8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: All Lists */}
          <aside className="lg:col-span-4 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 px-1">
              Your Collections ({lists.length})
            </h2>

            {lists.map((list) => {
              const isSelected = activeList?.id === list.id;
              return (
                <button
                  key={list.id}
                  type="button"
                  onClick={() => setSelectedListId(list.id)}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all ${
                    isSelected
                      ? 'bg-[#13111C] text-white border-[#7C5CFA] shadow-lg'
                      : 'bg-white text-[#14131D] border-slate-200/80 hover:border-violet-200 shadow-[0_2px_10px_rgba(15,23,42,0.03)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#7C5CFA] text-white'
                            : 'bg-violet-50 text-[#7C5CFA]'
                        }`}
                      >
                        <FiFolder className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold truncate">{list.name}</h3>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            isSelected ? 'text-[#B8B5C8]' : 'text-slate-400'
                          }`}
                        >
                          {list.books.length} {list.books.length === 1 ? 'book' : 'books'} ·{' '}
                          {list.updatedAt}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold shrink-0 ${
                        isSelected
                          ? 'bg-white/10 text-[#C4B5FD]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {list.visibility === 'Public' ? (
                        <FiGlobe className="w-2.5 h-2.5" />
                      ) : (
                        <FiLock className="w-2.5 h-2.5" />
                      )}
                      {list.visibility}
                    </span>
                  </div>

                  <p
                    className={`text-xs mt-3 line-clamp-2 leading-relaxed ${
                      isSelected ? 'text-[#D5D3E0]' : 'text-slate-600'
                    }`}
                  >
                    {list.description}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Right Column: Selected List Books */}
          <section className="lg:col-span-8">
            {activeList ? (
              <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-6">
                {/* Selected List Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#14131D]">
                        {activeList.name}
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleToggleVisibility(activeList.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-50 text-[#7C5CFA] text-xs font-semibold hover:bg-violet-100 transition-colors"
                      >
                        {activeList.visibility === 'Public' ? (
                          <>
                            <FiGlobe className="w-3 h-3" />
                            <span>Public List</span>
                          </>
                        ) : (
                          <>
                            <FiLock className="w-3 h-3" />
                            <span>Private List</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600">{activeList.description}</p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleShareList(activeList.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      {sharedListId === activeList.id ? (
                        <>
                          <FiCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600">Link Copied</span>
                        </>
                      ) : (
                        <>
                          <FiShare2 className="w-3.5 h-3.5" />
                          <span>Share</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setAddBookModalOpen(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs font-semibold shadow-xs transition-colors"
                    >
                      <FiPlus className="w-3.5 h-3.5" />
                      <span>Add Book</span>
                    </button>
                  </div>
                </div>

                {/* Books inside Active List */}
                {activeList.books.length > 0 ? (
                  <div className="space-y-3">
                    {activeList.books.map((book) => (
                      <div
                        key={book.id}
                        className="p-3.5 rounded-xl bg-[#F8F9FC] border border-slate-200/70 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <ListBookBadge book={book} />
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-[#14131D] truncate">
                              {book.title}
                            </h3>
                            <p className="text-xs text-slate-500 truncate">
                              {book.author} · {book.genre}
                            </p>
                            <div className="flex items-center gap-1.5 mt-1 text-xs">
                              <FaStar className="w-3 h-3 text-amber-400" />
                              <span className="font-bold text-[#14131D]">{book.rating}</span>
                              <span className="text-[11px] text-slate-400">
                                ({book.reviewsCount})
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveBookFromList(activeList.id, book.id)}
                          aria-label={`Remove ${book.title} from ${activeList.name}`}
                          className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-10 text-center space-y-3">
                    <p className="text-sm font-semibold text-[#14131D]">
                      This list does not have any books yet.
                    </p>
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAddBookModalOpen(true)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7C5CFA] text-white text-xs font-semibold"
                      >
                        <FiPlus className="w-3.5 h-3.5" />
                        <span>Add From Catalog</span>
                      </button>
                      <Link
                        href="/browse"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <span>Browse Books</span>
                        <FiArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </section>
        </div>
      </div>

      {/* Create New List Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-[#14131D]">Create New Reading List</h2>
              <button
                type="button"
                onClick={() => setCreateModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateList} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">List Name</label>
                <input
                  type="text"
                  required
                  value={newListName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewListName(e.target.value)
                  }
                  placeholder="e.g., Best Sci-Fi Adventures"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#7C5CFA]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={newListDescription}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setNewListDescription(e.target.value)
                  }
                  placeholder="What kind of books belong in this list?"
                  className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#7C5CFA]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Visibility
                </label>
                <select
                  value={newListVisibility}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setNewListVisibility(e.target.value as ListVisibility)
                  }
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm text-[#14131D] focus:outline-none focus:border-[#7C5CFA]"
                >
                  <option value="Public">Public (Visible to community)</option>
                  <option value="Private">Private (Only you)</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs font-semibold shadow-sm"
                >
                  Create List
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Book to List Modal */}
      {addBookModalOpen && activeList && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-[#14131D]">
                Add Book to &ldquo;{activeList.name}&rdquo;
              </h2>
              <button
                type="button"
                onClick={() => setAddBookModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddBookToList} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Choose a Book ({BOOKS_CATALOG.length} available)
                </label>
                <select
                  value={selectedBookIdToAdd}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setSelectedBookIdToAdd(e.target.value)
                  }
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm text-[#14131D] focus:outline-none focus:border-[#7C5CFA]"
                >
                  {BOOKS_CATALOG.map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.title} — {book.author}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setAddBookModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] text-white text-xs font-semibold shadow-sm"
                >
                  Add to List
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}