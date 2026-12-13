import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  History,
  Lock,
  RotateCcw,
  Shield,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const AVATARS = ['🛡️', '🕵️', '🔐', '⚡', '🧠', '🦅'];

export const DashboardPage: React.FC = () => {
  const {
    userState,
    safetyScore,
    badges,
    updateProfile,
    resetProgress,
  } = useApp();

  const [nameInput, setNameInput] = useState(userState.name);
  const [selectedAvatar, setSelectedAvatar] = useState(userState.avatar);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(nameInput, selectedAvatar);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleReset = () => {
    resetProgress();
    setConfirmReset(false);
  };

  const phishingAccuracy =
    userState.phishingSimCompleted > 0
      ? Math.round((userState.phishingSimCorrect / userState.phishingSimCompleted) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
            <Shield className="h-4 w-4" />
            <span>Saved Locally in Your Browser</span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            My Cyber Safety Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Track your readiness score, badges, quiz attempts, and app/link checker history. All data stays in your browser’s localStorage.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Progress</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-xs dark:border-red-800 dark:bg-red-950/40">
            <span className="font-semibold text-red-800 dark:text-red-200">Reset all stats?</span>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg bg-red-600 px-2.5 py-1 font-bold text-white hover:bg-red-700"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg px-2 py-1 font-semibold text-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSaveProfile}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-5"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-2xl dark:bg-teal-950/70">
              {selectedAvatar}
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Defender Profile
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Customize your display name & avatar
              </p>
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="profile-name"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400"
            >
              Display Name
            </label>
            <input
              id="profile-name"
              type="text"
              maxLength={32}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="mt-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Avatar
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {AVATARS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setSelectedAvatar(av)}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border text-lg transition ${
                    selectedAvatar === av
                      ? 'border-teal-600 bg-teal-50 dark:border-teal-400 dark:bg-teal-950/60'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="submit"
              className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-teal-700"
            >
              Save Profile
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                Saved
              </span>
            )}
          </div>
        </form>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {userState.name}’s Safety Score
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <Flame className="h-3.5 w-3.5" />
                {userState.streak}-day active streak
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-5xl font-black text-teal-700 dark:text-teal-400">
                {safetyScore}
              </span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                / 100 readiness points
              </span>
            </div>

            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 transition-all duration-500"
                style={{ width: `${safetyScore}%` }}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
              <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Phishing Accuracy
              </span>
              <span className="mt-1 block text-lg font-extrabold text-slate-900 dark:text-white">
                {phishingAccuracy}%
              </span>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
              <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Call Sim
              </span>
              <span className="mt-1 block text-lg font-extrabold text-slate-900 dark:text-white">
                {userState.digitalArrestCompleted ? 'Done' : 'Pending'}
              </span>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
              <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Articles Read
              </span>
              <span className="mt-1 block text-lg font-extrabold text-slate-900 dark:text-white">
                {userState.readArticles.length}
              </span>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
              <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Checker Logs
              </span>
              <span className="mt-1 block text-lg font-extrabold text-slate-900 dark:text-white">
                {userState.checkerLogs.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-500" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Achievement Badges ({badges.filter((b) => b.unlocked).length} / {badges.length})
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl border p-4 transition ${
                badge.unlocked
                  ? 'border-amber-300 bg-amber-50/60 dark:border-amber-700/70 dark:bg-amber-950/20'
                  : 'border-slate-200 bg-slate-50/70 opacity-75 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="flex items-center justify-between">
                {badge.unlocked ? (
                  <Award className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                ) : (
                  <Lock className="h-4 w-4 text-slate-400" />
                )}
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {badge.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>
              <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                {badge.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Quiz Attempts</h2>
          </div>

          {userState.quizHistory.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              No quiz attempts recorded yet. Complete a quiz round to see your scores here.
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {userState.quizHistory.slice(0, 6).map((q) => (
                <li
                  key={q.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-950/50 sm:text-sm"
                >
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {q.category} • {q.difficulty}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{q.date}</p>
                  </div>
                  <span className="rounded-lg bg-teal-100 px-3 py-1 font-extrabold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                    {q.score} / {q.total}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Saved App & Link Checks
            </h2>
          </div>

          {userState.checkerLogs.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              No saved checks yet. Use the Phishing Detector or Malicious App Checker and click “Save Check to Dashboard.”
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {userState.checkerLogs.slice(0, 6).map((log) => (
                <li
                  key={log.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-950/50 sm:text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-bold text-slate-900 dark:text-white">
                      {log.summary}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {log.type} • {log.date}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
                      log.riskLevel === 'High Risk'
                        ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                        : log.riskLevel === 'Moderate Risk'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {log.riskLevel}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};