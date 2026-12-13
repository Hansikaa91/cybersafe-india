import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, PhoneCall } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-950/70 dark:text-teal-400">
        <Compass className="h-7 w-7" />
      </span>

      <h1 className="mt-5 text-3xl font-extrabold text-slate-900 dark:text-white">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        That route isn’t part of CyberSafe India. Head back to the home hub, try a simulator, or jump to emergency reporting if you need immediate help.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
        >
          Go to Home
        </Link>
        <Link
          to="/report"
          className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
        >
          <PhoneCall className="h-4 w-4" />
          <span>Report Fraud (1930)</span>
        </Link>
      </div>
    </div>
  );
};