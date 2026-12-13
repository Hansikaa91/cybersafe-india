import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageSquarePlus, PhoneCall } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [topic, setTopic] = useState('New Scam Scenario Idea');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
          <MessageSquarePlus className="h-4 w-4" />
          <span>Feedback & Scam Tips</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Contact & Feedback
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Share feedback on simulator scenarios or suggest emerging scam patterns to cover. Note: this educational app does not process official cybercrime complaints.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200">
        <span>
          <strong>Need urgent fraud help?</strong> Call <strong>1930</strong> or visit{' '}
          <Link to="/report" className="underline font-bold">
            Report Fraud
          </Link>
          .
        </span>
        <a
          href="tel:1930"
          className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-700"
        >
          <PhoneCall className="h-3.5 w-3.5" />
          <span>Call 1930</span>
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8"
      >
        <label
          htmlFor="feedback-topic"
          className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400"
        >
          Feedback Category
        </label>
        <select
          id="feedback-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        >
          <option value="New Scam Scenario Idea">New Scam Scenario Idea</option>
          <option value="Quiz or Simulator Improvement">Quiz or Simulator Improvement</option>
          <option value="Translation / Hindi Clarity">Translation / Hindi Clarity</option>
          <option value="General Feedback">General Feedback</option>
        </select>

        <label
          htmlFor="feedback-message"
          className="mt-5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400"
        >
          Your Note (Do not enter OTPs, passwords, or bank details)
        </label>
        <textarea
          id="feedback-message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="Share a scam pattern you noticed or how we can make a tool clearer..."
          className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-700"
          >
            Submit Feedback Note
          </button>

          {submitted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Note recorded for this session ({topic}).
            </span>
          )}
        </div>
      </form>
    </div>
  );
};