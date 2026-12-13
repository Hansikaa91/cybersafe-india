import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpenCheck, ExternalLink, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { t } = useApp();

  const sources = [
    {
      name: 'National Cyber Crime Reporting Portal (NCRP)',
      url: 'https://cybercrime.gov.in',
      desc: 'Official Indian portal and 1930 helpline workflow for reporting cyber financial fraud and other cyber offences.',
    },
    {
      name: 'Sanchar Saathi / Chakshu (Department of Telecommunications)',
      url: 'https://sancharsaathi.gov.in',
      desc: 'Official citizen portal for reporting suspected fraud communications, checking mobile connections, and blocking lost/stolen devices.',
    },
    {
      name: 'CERT-In (Indian Computer Emergency Response Team)',
      url: 'https://www.cert-in.org.in',
      desc: 'National nodal agency for cybersecurity advisories, incident response, and public awareness guidelines.',
    },
    {
      name: 'Reserve Bank of India (RBI) — BE(A)WARE',
      url: 'https://www.rbi.org.in',
      desc: 'Consumer awareness guidance on UPI safety, KYC protection, and avoiding unauthorized financial apps or phishing.',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
          <ShieldCheck className="h-4 w-4" />
          <span>About & Reference Sources</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          About {t('brandName')}
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          An interactive educational platform designed to help everyday users in India recognize common digital scams, practice safe decisions in simulations, and find official reporting channels fast.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
        <p className="font-bold">Educational Disclaimer</p>
        <p className="mt-1">{t('disclaimer')}</p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpenCheck className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Official Indian Authorities & Reference Resources
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {sources.map((src) => (
            <div
              key={src.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{src.name}</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{src.desc}</p>
              </div>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline dark:text-teal-400"
              >
                <span>Visit official site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/"
          className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
        >
          Back to Home
        </Link>
        <Link
          to="/report"
          className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
        >
          Emergency Reporting (1930)
        </Link>
      </div>
    </div>
  );
};