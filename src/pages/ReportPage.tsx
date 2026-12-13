import React, { useState } from 'react';
import {
  AlertOctagon,
  CheckSquare,
  Clock,
  ExternalLink,
  PhoneCall,
  Printer,
  ShieldCheck,
} from 'lucide-react';

export const ReportPage: React.FC = () => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const evidenceChecklist = [
    {
      id: 'utr',
      label: 'UTR / UPI Reference ID / Bank Transaction Number, exact date, time, and amount',
    },
    {
      id: 'screenshots',
      label: 'Screenshots of SMS, WhatsApp/Telegram chats, emails, or fake payment receipts',
    },
    {
      id: 'caller',
      label: 'Scammer phone numbers, UPI IDs, bank account numbers, or website URLs',
    },
    {
      id: 'bank_alert',
      label: 'Bank SMS/email debit alerts and your bank account / card last 4 digits',
    },
    {
      id: 'timeline',
      label: 'Short bullet-point timeline of what happened from first contact to transfer',
    },
  ];

  const officialPortals = [
    {
      title: 'National Cyber Crime Helpline — 1930',
      subtitle: 'Call immediately for financial cyber fraud (UPI, netbanking, card, wallet)',
      actionLabel: 'Call 1930 Now',
      href: 'tel:1930',
      isPhone: true,
      urgent: true,
    },
    {
      title: 'National Cyber Crime Reporting Portal',
      subtitle: 'File online complaints for financial fraud, women/child cyber crime, and other cyber incidents',
      actionLabel: 'Open cybercrime.gov.in',
      href: 'https://cybercrime.gov.in',
      isPhone: false,
      urgent: false,
    },
    {
      title: 'Sanchar Saathi — Chakshu Portal',
      subtitle: 'Report suspected fraud calls, SMS, or WhatsApp messages before losing money (DoT)',
      actionLabel: 'Open sancharsaathi.gov.in',
      href: 'https://sancharsaathi.gov.in',
      isPhone: false,
      urgent: false,
    },
    {
      title: 'National Emergency Response — 112',
      subtitle: 'Immediate police or physical emergency assistance anywhere in India',
      actionLabel: 'Call 112',
      href: 'tel:112',
      isPhone: true,
      urgent: false,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      {/* Top Emergency Banner */}
      <div className="rounded-3xl border border-red-200 bg-red-600 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              <AlertOctagon className="h-4 w-4" />
              <span>Immediate Cyber Fraud Response</span>
            </div>
            <h1 className="text-2xl font-extrabold sm:text-3xl">
              Lost Money or Being Threatened? Act Within the Golden Hour
            </h1>
            <p className="text-sm text-red-100 sm:text-base">
              Do not panic and do not transfer any more money. Call <strong>1930</strong> right away, contact your bank to freeze compromised channels, and file on <strong>cybercrime.gov.in</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="tel:1930"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-red-700 shadow transition hover:bg-red-50"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Call 1930</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <Printer className="h-4 w-4" />
              <span>Print Safety Card</span>
            </button>
          </div>
        </div>
      </div>

      {/* Golden Hour 4-Step Action Plan */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            First 60 Minutes: Step-by-Step Recovery Actions
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <span className="inline-block rounded-lg bg-red-100 px-2.5 py-1 text-xs font-bold text-red-700 dark:bg-red-950 dark:text-red-300">
              Step 1 • Immediate
            </span>
            <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
              Call 1930 & Report Online
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Dial <strong>1930</strong> with your transaction UTR/reference number, bank name, and amount so authorities can initiate rapid lien/freeze requests.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <span className="inline-block rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              Step 2 • Within 15 Mins
            </span>
            <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
              Contact Your Bank’s Fraud Desk
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Call your bank’s official toll-free number to block compromised debit/credit cards, disable UPI/netbanking temporarily, and log a fraud ticket.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <span className="inline-block rounded-lg bg-teal-100 px-2.5 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
              Step 3 • Disconnect & Secure
            </span>
            <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
              Stop Remote Access / Remove Malicious APKs
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              If you installed a suspicious APK or screen-sharing tool, turn on Airplane Mode, uninstall it, and reset passwords from a clean device.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <span className="inline-block rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
              Step 4 • Preserve Records
            </span>
            <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
              Save All Evidence & Acknowledgement ID
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Do not delete messages or call logs. Keep your 1930 / cybercrime.gov.in acknowledgement number safe for bank and police follow-ups.
            </p>
          </div>
        </div>
      </section>

      {/* Official Portals */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Official Indian Reporting Channels
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {officialPortals.map((portal) => (
            <div
              key={portal.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {portal.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{portal.subtitle}</p>
              </div>
              <div className="mt-4">
                {portal.isPhone ? (
                  <a
                    href={portal.href}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white ${
                      portal.urgent
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-slate-800 hover:bg-slate-900 dark:bg-slate-700'
                    }`}
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>{portal.actionLabel}</span>
                  </a>
                ) : (
                  <a
                    href={portal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700"
                  >
                    <span>{portal.actionLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Evidence Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Evidence Checklist Before Calling 1930 or Filing Online
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Tick items as you gather them so your complaint is complete and accurate.
        </p>

        <ul className="mt-4 space-y-2.5">
          {evidenceChecklist.map((item) => {
            const checked = !!checkedItems[item.id];
            return (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCheck(item.id)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                  />
                  <span
                    className={`text-sm ${
                      checked
                        ? 'text-slate-400 line-through dark:text-slate-500'
                        : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Printable Family Safety Card */}
      <section className="rounded-2xl border-2 border-dashed border-teal-500/60 bg-teal-50/50 p-6 dark:border-teal-500/40 dark:bg-teal-950/20">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Family Cyber Safety Quick-Reference Card (Printable)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>
        </div>

        <div className="mt-4 grid gap-3 text-xs text-slate-700 dark:text-slate-200 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-3.5 dark:bg-slate-900">
            <p className="font-bold text-red-600 dark:text-red-400">
              Emergency Cyber Helpline: 1930 | Police: 112
            </p>
            <p className="mt-1">Portal: cybercrime.gov.in | Spam/Fraud Calls: sancharsaathi.gov.in</p>
          </div>
          <div className="rounded-xl bg-white p-3.5 dark:bg-slate-900">
            <p className="font-bold text-slate-900 dark:text-white">4 Golden Rules for Everyone:</p>
            <p className="mt-1">
              1. Never share OTP, CVV, or UPI PIN. 2. UPI PIN is only to SEND money. 3. No police arrest happens on video call. 4. Never install .apk files from WhatsApp.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};