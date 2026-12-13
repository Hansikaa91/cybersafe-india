import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';
import { appPermissions } from '../data/appCheckerData';
import { useApp } from '../context/AppContext';
import type { RiskLevel } from '../types';

export const AppCheckerPage: React.FC = () => {
  const { addCheckerLog } = useApp();

  const [appName, setAppName] = useState('');
  const [sourceType, setSourceType] = useState<'playstore' | 'apk' | 'browser'>('playstore');
  const [selectedPerms, setSelectedPerms] = useState<string[]>([]);
  const [savedFlag, setSavedFlag] = useState(false);

  const togglePerm = (id: string) => {
    setSavedFlag(false);
    setSelectedPerms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const assessment = useMemo(() => {
    let score = 0;
    const reasons: string[] = [];

    if (sourceType === 'apk') {
      score += 35;
      reasons.push('Sideloaded APK outside official stores bypasses store security checks.');
    } else if (sourceType === 'browser') {
      score += 20;
      reasons.push('Downloaded via browser/messaging link—verify publisher authenticity.');
    }

    const activeItems = appPermissions.filter((p) => selectedPerms.includes(p.id));
    for (const item of activeItems) {
      score += item.riskPoints;
      reasons.push(item.reason);
    }

    const capped = Math.min(100, score);
    let riskLevel: RiskLevel = 'Low Risk';
    if (capped >= 60) {
      riskLevel = 'High Risk';
    } else if (capped >= 25) {
      riskLevel = 'Moderate Risk';
    }

    return { score: capped, riskLevel, reasons };
  }, [sourceType, selectedPerms]);

  const handleSave = () => {
    const label = appName.trim() || 'Unnamed App';
    addCheckerLog({
      type: 'App / APK',
      summary: `${label} (${sourceType === 'apk' ? 'APK' : sourceType})`,
      riskLevel: assessment.riskLevel,
      score: assessment.score,
    });
    setSavedFlag(true);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
          <Smartphone className="h-4 w-4" />
          <span>App & APK Risk Auditor</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Malicious App & Permission Checker
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Audit app source and requested Android permissions before installing. Never install unknown APK files sent over WhatsApp, Telegram, or SMS.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-7">
          <div>
            <label
              htmlFor="app-name-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400"
            >
              App or APK Name
            </label>
            <input
              id="app-name-input"
              type="text"
              value={appName}
              onChange={(e) => {
                setAppName(e.target.value);
                setSavedFlag(false);
              }}
              placeholder="e.g., RTO_Challan_Update.apk or QuickLoan App"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Installation Source
            </span>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {[
                { id: 'playstore', label: 'Official App Store' },
                { id: 'browser', label: 'Web / Link Download' },
                { id: 'apk', label: 'Direct .APK File' },
              ].map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => {
                    setSourceType(src.id as 'playstore' | 'apk' | 'browser');
                    setSavedFlag(false);
                  }}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    sourceType === src.id
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                  }`}
                >
                  {src.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Requested Permissions
            </span>
            <div className="mt-2.5 space-y-2">
              {appPermissions.map((perm) => {
                const checked = selectedPerms.includes(perm.id);
                return (
                  <label
                    key={perm.id}
                    className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3 text-xs transition sm:text-sm ${
                      checked
                        ? 'border-amber-400 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/30'
                        : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-950/40'
                    }`}
                  >
                    <span className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePerm(perm.id)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                      />
                      <span>
                        <strong className="block text-slate-900 dark:text-white">{perm.label}</strong>
                        <span className="text-xs text-slate-600 dark:text-slate-400">
                          {perm.reason}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 rounded-md bg-slate-200/80 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      +{perm.riskPoints}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Risk Assessment
              </span>
              {assessment.riskLevel === 'High Risk' ? (
                <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
              ) : assessment.riskLevel === 'Moderate Risk' ? (
                <AlertTriangle className="h-5 w-5 text-amber-500" />
              ) : (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              )}
            </div>

            <div className="mt-3 flex items-baseline gap-3">
              <span
                className={`text-2xl font-black ${
                  assessment.riskLevel === 'High Risk'
                    ? 'text-red-600 dark:text-red-400'
                    : assessment.riskLevel === 'Moderate Risk'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {assessment.riskLevel}
              </span>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">
                ({assessment.score}/100)
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {assessment.reasons.length === 0 ? (
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  No elevated risk flags selected. Still check developer reviews and only grant permissions an app genuinely needs.
                </p>
              ) : (
                assessment.reasons.map((reason) => (
                  <p
                    key={reason}
                    className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-950/60 dark:text-slate-300"
                  >
                    {reason}
                  </p>
                ))
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-teal-700 sm:text-sm"
            >
              <BookmarkCheck className="h-4 w-4" />
              <span>{savedFlag ? 'Saved to Dashboard' : 'Save Check to Dashboard'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
