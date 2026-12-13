import React, { useMemo, useState } from 'react';
import {
  BellRing,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Clock,
  Search,
  X,
} from 'lucide-react';
import { glossaryTerms, learnArticles, scamAlerts } from '../data/learnData';
import { useApp } from '../context/AppContext';
import type { Article } from '../types';

const CATEGORIES = [
  'All',
  'Phishing',
  'Digital Arrest',
  'Malicious Apps',
  'UPI and Banking',
  'Passwords and 2FA',
  'Social Media',
  'Safe Browsing',
];

export const LearnPage: React.FC = () => {
  const { userState, toggleSavedArticle, markArticleRead } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlySaved, setOnlySaved] = useState<boolean>(false);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [glossarySearch, setGlossarySearch] = useState<string>('');

  const filteredArticles = useMemo(() => {
    return learnArticles.filter((art) => {
      const catOk = selectedCategory === 'All' || art.category === selectedCategory;
      const savedOk = !onlySaved || userState.savedArticles.includes(art.slug);
      const q = searchQuery.trim().toLowerCase();
      const searchOk =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.quickTip.toLowerCase().includes(q) ||
        art.content.some((p) => p.toLowerCase().includes(q));
      return catOk && savedOk && searchOk;
    });
  }, [selectedCategory, searchQuery, onlySaved, userState.savedArticles]);

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    if (!q) return glossaryTerms;
    return glossaryTerms.filter(
      (item) => item.term.toLowerCase().includes(q) || item.meaning.toLowerCase().includes(q)
    );
  }, [glossarySearch]);

  const openArticle = (article: Article) => {
    setActiveArticle(article);
    markArticleRead(article.slug);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          <BookOpen className="h-4 w-4" />
          <span>Guides, Alerts & Glossary</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Cyber Safety Learning Hub
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Short, practical guides for staying safe online in India—plus current scam advisories and plain-English definitions.
        </p>
      </div>

      {/* Recent Scam Alerts */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BellRing className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Active Scam Patterns to Watch
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {scamAlerts.map((alert) => (
            <div
              key={alert.id}
              className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/60 dark:bg-amber-950/20"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-amber-800 dark:text-amber-300">
                <span className="uppercase tracking-wider">{alert.domain}</span>
                <span>{alert.date}</span>
              </div>
              <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                {alert.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                {alert.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Articles Section */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Practical Guides ({filteredArticles.length} of {learnArticles.length})
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides..."
                className="rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:text-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlySaved((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                onlySaved
                  ? 'border-teal-600 bg-teal-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>Saved ({userState.savedArticles.length})</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Article Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => {
            const isRead = userState.readArticles.includes(article.slug);
            const isSaved = userState.savedArticles.includes(article.slug);

            return (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-500 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-teal-50 px-2.5 py-0.5 font-bold text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {article.title}
                  </h3>

                  <p className="mt-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
                    <strong>Quick Tip:</strong> {article.quickTip}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => openArticle(article)}
                    className="text-xs font-bold text-teal-700 hover:underline dark:text-teal-400"
                  >
                    Read Full Guide →
                  </button>

                  <div className="flex items-center gap-2">
                    {isRead && (
                      <span
                        title="Read"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Read
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleSavedArticle(article.slug)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark article'}
                      className={`rounded-lg p-1.5 transition ${
                        isSaved
                          ? 'bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800'
                      }`}
                    >
                      <BookMarked className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Article Reader Drawer / Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                  {activeArticle.category} • {activeArticle.readTime}
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                  {activeArticle.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close guide"
                className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-teal-950 dark:border-teal-900 dark:bg-teal-950/30 dark:text-teal-100">
              <strong>Key Takeaway Tip:</strong> {activeArticle.quickTip}
            </div>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {activeArticle.content.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/60">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Checklist Points
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1.5 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                {activeArticle.keyTakeaways.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => toggleSavedArticle(activeArticle.slug)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <BookMarked className="h-4 w-4" />
                <span>
                  {userState.savedArticles.includes(activeArticle.slug) ? 'Saved' : 'Save Guide'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white hover:bg-teal-700"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Glossary Section */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Cybersecurity Glossary
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Plain-English meanings for common scam and security terms.
            </p>
          </div>

          <input
            type="text"
            value={glossarySearch}
            onChange={(e) => setGlossarySearch(e.target.value)}
            placeholder="Filter terms (e.g., KYC, APK, UPI)..."
            className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:text-sm"
          />
        </div>

        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          {filteredGlossary.map((entry) => (
            <div
              key={entry.term}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
            >
              <dt className="text-sm font-bold text-teal-800 dark:text-teal-300">{entry.term}</dt>
              <dd className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                {entry.meaning}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};
