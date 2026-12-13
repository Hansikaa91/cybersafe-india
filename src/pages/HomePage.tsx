import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileWarning,
  Flame,
  HelpCircle,
  MailWarning,
  PhoneCall,
  ShieldAlert,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HomePage: React.FC = () => {
  const { t, safetyScore, userState, badges } = useApp();
  const [selectedScam, setSelectedScam] = useState<'phishing' | 'digital-arrest' | 'malicious-apps'>(
    'phishing'
  );

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  const scamQuickGuides = {
    phishing: {
      title: 'Phishing, Fake KYC & QR / UPI Traps',
      summary:
        'Scammers send urgent SMS, WhatsApp, or email links pretending to be banks, electricity boards, courier services, or tax offices.',
      actions: [
        'Do not click suspicious links or enter OTP, PIN, or CVV on forwarded/unverified pages.',
        'Remember: entering a UPI PIN sends money out—never to receive money.',
        'Verify directly in your official bank app or call the verified number on your card.',
      ],
      to: '/phishing',
      cta: 'Try Phishing Simulator & Detector',
    },
    'digital-arrest': {
      title: '"Digital Arrest" & Fake Police / CBI Video Calls',
      summary:
        'Fraudsters claim a parcel or SIM is linked to a crime and pressure you to stay on video call, stay isolated, and transfer funds to a "safe account."',
      actions: [
        'There is NO "digital arrest" in India—police or courts do not arrest people over video calls.',
        'Ignore secrecy threats, hang up, talk to family, and refuse any "safe account" transfer.',
        'Call 1930 immediately if threatened or if money was transferred.',
      ],
      to: '/digital-arrest',
      cta: 'Practice Call Simulator',
    },
    'malicious-apps': {
      title: 'Malicious APK Files & Over-Privileged Apps',
      summary:
        'Attackers push fake challan, bank, or delivery .apk files on WhatsApp/Telegram that abuse SMS, Accessibility, or Overlay permissions.',
      actions: [
        'Never install .apk files sent over WhatsApp, Telegram, or unknown links.',
        'Turn on Airplane Mode, revoke risky permissions, and uninstall suspicious apps if installed.',
        'Alert your bank and call 1930 if banking details or OTPs could be exposed.',
      ],
      to: '/app-checker',
      cta: 'Open Malicious App Checker',
    },
  };

  const activeGuide = scamQuickGuides[selectedScam];

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6">
      {/* Hero Banner */}
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-navy-900 via-navy-800 to-teal-900 p-6 text-white shadow-xl sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-200">
              <ShieldAlert className="h-4 w-4 text-teal-300" />
              <span>{t('heroBadge')}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {t('heroTitle')}
            </h1>

            <p className="max-w-2xl text-base text-slate-200 sm:text-lg">{t('heroSubtitle')}</p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/phishing"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-teal-400"
              >
                <span>{t('startSimulators')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/quiz"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <HelpCircle className="h-4 w-4" />
                <span>{t('takeQuiz')}</span>
              </Link>

              <Link
                to="/report"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700"
              >
                <PhoneCall className="h-4 w-4" />
                <span>{t('reportNow')}</span>
              </Link>
            </div>
          </div>

          {/* Safety Score & Progress Card */}
          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-200">
                Your Safety Readiness
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                <Flame className="h-3.5 w-3.5" />
                {userState.streak}d streak
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-5xl font-black text-white">{safetyScore}</span>
              <span className="text-base font-medium text-teal-200">/ 100</span>
            </div>

            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-950/50">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${safetyScore}%` }}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-slate-950/35 p-3">
                <span className="block text-slate-300">Badges Earned</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-base font-bold text-white">
                  <Award className="h-4 w-4 text-amber-300" />
                  {unlockedCount} / {badges.length}
                </span>
              </div>
              <div className="rounded-xl bg-slate-950/35 p-3">
                <span className="block text-slate-300">Articles Read</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-base font-bold text-white">
                  <BookOpen className="h-4 w-4 text-teal-300" />
                  {userState.readArticles.length}
                </span>
              </div>
            </div>

            <Link
              to="/dashboard"
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-navy-900 transition hover:bg-slate-100"
            >
              <span>Open My Safety Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Scam Selector */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              What Scam Are You Worried About Right Now?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Pick a threat below for immediate India-focused guidance and interactive tools.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => setSelectedScam('phishing')}
            className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
              selectedScam === 'phishing'
                ? 'border-teal-600 bg-teal-50/80 dark:border-teal-400 dark:bg-teal-950/40'
                : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60'
            }`}
          >
            <MailWarning className="h-6 w-6 shrink-0 text-teal-600 dark:text-teal-400" />
            <div>
              <span className="block text-sm font-bold text-slate-900 dark:text-white">
                Phishing & Fake KYC
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                SMS, WhatsApp, QR & UPI traps
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedScam('digital-arrest')}
            className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
              selectedScam === 'digital-arrest'
                ? 'border-teal-600 bg-teal-50/80 dark:border-teal-400 dark:bg-teal-950/40'
                : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60'
            }`}
          >
            <UserCheck className="h-6 w-6 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <span className="block text-sm font-bold text-slate-900 dark:text-white">
                Digital Arrest Calls
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Fake police, CBI & parcel threats
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedScam('malicious-apps')}
            className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
              selectedScam === 'malicious-apps'
                ? 'border-teal-600 bg-teal-50/80 dark:border-teal-400 dark:bg-teal-950/40'
                : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60'
            }`}
          >
            <Smartphone className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <span className="block text-sm font-bold text-slate-900 dark:text-white">
                Malicious Apps & APKs
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Sideloading & risky permissions
              </span>
            </div>
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{activeGuide.title}</h3>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{activeGuide.summary}</p>
          <ul className="mt-4 space-y-2">
            {activeGuide.actions.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <Link
              to={activeGuide.to}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              <span>{activeGuide.cta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Interactive Learning & Safety Tools
        </h2>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/phishing"
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
          >
            <MailWarning className="h-7 w-7 text-teal-600 dark:text-teal-400" />
            <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
              Phishing Simulator & Detector
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Test yourself on realistic Indian SMS, WhatsApp, and email lures—and scan suspicious links or text for red flags.
            </p>
          </Link>

          <Link
            to="/digital-arrest"
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
          >
            <AlertTriangle className="h-7 w-7 text-red-600 dark:text-red-400" />
            <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
              Digital Arrest Defense & Sim
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Learn the 4-stage script and practice safe responses in an interactive branching call simulation.
            </p>
          </Link>

          <Link
            to="/app-checker"
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
          >
            <Smartphone className="h-7 w-7 text-amber-600 dark:text-amber-400" />
            <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
              Malicious App Risk Checker
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Evaluate app permissions and sideloading risks, plus follow a step-by-step recovery guide if infected.
            </p>
          </Link>

          <Link
            to="/quiz"
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
          >
            <HelpCircle className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
            <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
              Cyber Safety Quiz
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Practice with 40+ scenario questions across Easy, Medium, and Hard levels with instant explanations.
            </p>
          </Link>

          <Link
            to="/learn"
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
          >
            <BookOpen className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
            <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
              Learning Hub & Glossary
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Read 15 practical guides, browse scam alerts, bookmark favorites, and look up cybersecurity terms.
            </p>
          </Link>

          <Link
            to="/report"
            className="group rounded-2xl border border-red-200 bg-red-50/60 p-6 transition hover:-translate-y-0.5 hover:border-red-500 hover:shadow-md dark:border-red-900/60 dark:bg-red-950/20"
          >
            <FileWarning className="h-7 w-7 text-red-600 dark:text-red-400" />
            <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
              Report Cyber Fraud (1930)
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Get immediate Golden Hour steps, official Indian reporting portals, and a printable safety & helpline card.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
};