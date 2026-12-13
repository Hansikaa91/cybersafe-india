import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Phone, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { t } = useApp();

  const helplines = [
    {
      name: 'National Cyber Crime Helpline',
      detail: 'Call 1930 (Financial fraud immediate reporting)',
      href: 'tel:1930',
      external: false,
    },
    {
      name: 'National Cyber Crime Reporting Portal',
      detail: 'cybercrime.gov.in',
      href: 'https://cybercrime.gov.in',
      external: true,
    },
    {
      name: 'Sanchar Saathi / Chakshu',
      detail: 'sancharsaathi.gov.in (Report suspected fraud calls/SMS)',
      href: 'https://sancharsaathi.gov.in',
      external: true,
    },
    {
      name: 'CERT-In (Indian Computer Emergency Response Team)',
      detail: 'cert-in.org.in',
      href: 'https://www.cert-in.org.in',
      external: true,
    },
    {
      name: 'National Emergency Number',
      detail: 'Call 112',
      href: 'tel:112',
      external: false,
    },
  ];

  return (
    <footer className="no-print mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{t('brandName')}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t('tagline')}</p>
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{t('disclaimer')}</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {t('helplineTitle')}
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {helplines.map((item) => (
                <li
                  key={item.name}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
                    >
                      <span>{item.name}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <a
                      href={item.href}
                      className="flex items-center justify-between text-sm font-semibold text-red-600 hover:underline dark:text-red-400"
                    >
                      <span>{item.name}</span>
                      <Phone className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  )}
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span>CyberSafe India • Digital Safety Awareness</span>
          <div className="flex flex-wrap gap-4">
            <Link to="/about" className="hover:text-teal-600 dark:hover:text-teal-400">
              About & Sources
            </Link>
            <Link to="/report" className="hover:text-teal-600 dark:hover:text-teal-400">
              Report Fraud
            </Link>
            <Link to="/contact" className="hover:text-teal-600 dark:hover:text-teal-400">
              Contact & Feedback
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};