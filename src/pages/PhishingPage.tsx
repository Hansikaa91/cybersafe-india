import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  MailWarning,
  SearchCheck,
  ShieldAlert,
} from 'lucide-react';
import { phishingSamples } from '../data/phishingData';
import { useApp } from '../context/AppContext';
import type { RiskLevel } from '../types';

export const PhishingPage: React.FC = () => {
  const { recordPhishingAnswer, addCheckerLog } = useApp();

  const [selectedId, setSelectedId] = useState<string>(phishingSamples[0]?.id ?? '');
  const [userVerdict, setUserVerdict] = useState<'scam' | 'safe' | null>(null);
  const [customText, setCustomText] = useState<string>('');
  const [savedCustom, setSavedCustom] = useState<boolean>(false);

  const activeSample = useMemo(() => {
    return phishingSamples.find((s) => s.id === selectedId) ?? phishingSamples[0];
  }, [selectedId]);

  const handleSelectSample = (id: string) => {
    setSelectedId(id);
    setUserVerdict(null);
  };

  const handleVerdict = (choice: 'scam' | 'safe') => {
    if (!activeSample || userVerdict !== null) return;
    setUserVerdict(choice);
    const isCorrect = (choice === 'scam') === activeSample.isScam;
    recordPhishingAnswer(isCorrect);
  };

  const customAnalysis = useMemo(() => {
    const text = customText.trim();
    if (!text) return null;

    const lower = text.toLowerCase();
    let score = 0;
    const flags: string[] = [];

    if (/(otp|pin|cvv|password|mpin|upi pin)/.test(lower)) {
      score += 40;
      flags.push('Requests sensitive credentials such as OTP, PIN, CVV, or password.');
    }
    if (/(urgent|immediately|within \d+ hours|suspended|blocked|account closed|arrest|warrant)/.test(lower)) {
      score += 25;
      flags.push('Uses high-urgency or fear/authority pressure to rush your action.');
    }
    if (/(bit\.ly|tinyurl|t\.me|wa\.me|apk|claim|prize|lottery|cashback|kyc|refund)/.test(lower)) {
      score += 25;
      flags.push('Contains high-risk lure keywords, short/messaging links, or APK/KYC triggers.');
    }
    if (/https?:\/\/[^\s]+/.test(lower) && !/(gov\.in|rbi\.org\.in|cert-in\.org\.in|sancharsaathi\.gov\.in)/.test(lower)) {
      score += 15;
      flags.push('Includes an external web link—verify the exact domain carefully.');
    }

    const capped = Math.min(100, score);
    let riskLevel: RiskLevel = 'Low Risk';
    if (capped >= 55) {
      riskLevel = 'High Risk';
    } else if (capped >= 20) {
      riskLevel = 'Moderate Risk';
    }

    return { score: capped, riskLevel, flags };
  }, [customText]);

  const handleSaveCustom = () => {
    if (!customAnalysis || !customText.trim()) return;
    const snippet = customText.trim().slice(0, 48);
    addCheckerLog({
      type: 'Link / Message',
      summary: snippet,
      riskLevel: customAnalysis.riskLevel,
      score: customAnalysis.score,
    });
    setSavedCustom(true);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          <MailWarning className="h-4 w-4" />
          <span>Phishing Lab & Link Analyzer</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Phishing & Scam Message Simulator
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Inspect realistic SMS, WhatsApp, email, and UPI prompts, decide whether each is safe or a scam, and test your own suspicious text or URL.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Sample Messages ({phishingSamples.length})
          </h2>
          {phishingSamples.map((item) => {
            const active = item.id === activeSample?.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSample(item.id)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'border-teal-600 bg-teal-50/70 dark:border-teal-400 dark:bg-teal-950/30'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-teal-700 dark:text-teal-300">
                  <span>{item.channel}</span>
                  <span className="truncate text-slate-500 dark:text-slate-400">{item.sender}</span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs font-semibold text-slate-900 dark:text-white sm:text-sm">
                  {item.preview}
                </p>
              </button>
            );
          })}
        </div>

        {activeSample && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {activeSample.channel}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                From: {activeSample.sender}
              </span>
            </div>

            <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:bg-slate-950/70 dark:text-slate-100">
              {activeSample.body}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={userVerdict !== null}
                onClick={() => handleVerdict('scam')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-50 sm:text-sm"
              >
                <ShieldAlert className="h-4 w-4" />
                <span>Flag as Scam</span>
              </button>

              <button
                type="button"
                disabled={userVerdict !== null}
                onClick={() => handleVerdict('safe')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Looks Safe</span>
              </button>
            </div>

            {userVerdict !== null && (
              <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {(userVerdict === 'scam') === activeSample.isScam
                    ? 'Correct call!'
                    : 'Not quite — review the clues below.'}{' '}
                  <span className="font-normal text-slate-600 dark:text-slate-300">
                    ({activeSample.isScam ? 'Scam / Phishing' : 'Legitimate Message'})
                  </span>
                </p>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                  {activeSample.explanation}
                </p>
                {activeSample.redFlags.length > 0 && (
                  <ul className="list-inside list-disc space-y-1 text-xs text-amber-900 dark:text-amber-200">
                    {activeSample.redFlags.map((flag) => (
                      <li key={flag}>{flag}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
        <div className="flex items-center gap-2">
          <SearchCheck className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Quick Rule-Based Text & Link Checker
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          Paste a suspicious SMS, WhatsApp forward, or link to spot common red-flag phrases locally. Never paste real passwords or OTPs.
        </p>

        <textarea
          rows={3}
          value={customText}
          onChange={(e) => {
            setCustomText(e.target.value);
            setSavedCustom(false);
          }}
          placeholder="Paste a suspicious message or URL here..."
          className="mt-4 w-full rounded-2xl border border-slate-300 bg-slate-50 p-4 text-sm text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />

        {customAnalysis && (
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {customAnalysis.riskLevel} ({customAnalysis.score}/100)
                </span>
              </div>

              <button
                type="button"
                onClick={handleSaveCustom}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700"
              >
                <BookmarkCheck className="h-3.5 w-3.5" />
                <span>{savedCustom ? 'Saved to Dashboard' : 'Save Check to Dashboard'}</span>
              </button>
            </div>

            {customAnalysis.flags.length > 0 && (
              <ul className="mt-3 list-inside list-disc space-y-1 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                {customAnalysis.flags.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
