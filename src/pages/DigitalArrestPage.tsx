import React, { useState } from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  PhoneCall,
  PhoneOff,
  RotateCcw,
  ShieldAlert,
  Video,
} from 'lucide-react';
import {
  digitalArrestCallNodes,
  digitalArrestSteps,
} from '../data/digitalArrestData';
import type { BranchOption } from '../data/digitalArrestData';
import { useApp } from '../context/AppContext';

export const DigitalArrestPage: React.FC = () => {
  const { completeDigitalArrestSim, userState } = useApp();

  const [currentNodeId, setCurrentNodeId] = useState<string>('start');
  const [selectedOption, setSelectedOption] = useState<BranchOption | null>(null);
  const [totalPoints, setTotalPoints] = useState<number>(0);
  const [simEnded, setSimEnded] = useState<boolean>(false);

  const currentNode =
    digitalArrestCallNodes.find((n) => n.id === currentNodeId) || digitalArrestCallNodes[0];

  const handleChooseOption = (option: BranchOption) => {
    if (selectedOption) return;
    setSelectedOption(option);
    const updatedScore = totalPoints + option.points;
    setTotalPoints(updatedScore);

    if (!option.nextNodeId) {
      setSimEnded(true);
      completeDigitalArrestSim(Math.max(25, updatedScore));
    }
  };

  const handleContinueNode = () => {
    if (!selectedOption?.nextNodeId) return;
    setCurrentNodeId(selectedOption.nextNodeId);
    setSelectedOption(null);
  };

  const handleRestartSim = () => {
    setCurrentNodeId('start');
    setSelectedOption(null);
    setTotalPoints(0);
    setSimEnded(false);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6">
      {/* Header & Legal Reality Banner */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700 dark:bg-red-950/60 dark:text-red-300">
          <Video className="h-4 w-4" />
          <span>Digital Arrest Scam Defense</span>
        </div>

        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          "Digital Arrest" Does Not Exist in Indian Law
        </h1>

        <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Police, CBI, ED, Customs, RBI, and courts never arrest, interrogate, or demand money over WhatsApp or Skype video calls. Learn how the 4-step script works and practice breaking free in the call simulator below.
        </p>

        <div className="rounded-2xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200">
          <div className="flex items-start gap-3">
            <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <p className="font-bold">Golden Rule if You Receive a Threatening Video Call:</p>
              <p className="mt-0.5 text-xs sm:text-sm">
                Disconnect immediately, tell a family member or friend, never transfer money to any "safe / verification account," and report on <strong>1930</strong> or <strong>cybercrime.gov.in</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part 1: 4-Stage Scam Anatomy */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          How the 4-Stage Digital Arrest Script Traps Victims
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {digitalArrestSteps.map((item) => (
            <div
              key={item.stepNumber}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
            >
              <span className="inline-block rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-teal-600">
                Stage {item.stepNumber}
              </span>
              <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>

              <div className="mt-3 space-y-2.5 text-xs sm:text-sm">
                <div className="rounded-xl bg-red-50/70 p-3 text-slate-800 dark:bg-red-950/25 dark:text-slate-200">
                  <span className="font-bold text-red-700 dark:text-red-400">
                    What Scammers Do:{' '}
                  </span>
                  {item.whatScammersDo}
                </div>

                <div className="rounded-xl bg-emerald-50/70 p-3 text-slate-800 dark:bg-emerald-950/25 dark:text-slate-200">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    Reality Check:{' '}
                  </span>
                  {item.realityCheck}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Part 2: Branching Call Simulator */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Interactive Call Simulator: Escape the Trap
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {userState.digitalArrestCompleted
                ? `Completed • Best simulation score: ${userState.digitalArrestScore} pts`
                : 'Choose how you respond at each stage of a fake enforcement call.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRestartSim}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart Call</span>
          </button>
        </div>

        {/* Simulated Incoming / Active Call Window */}
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600/20 text-red-400">
                <PhoneCall className="h-5 w-5 animate-pulse" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">{currentNode.speaker}</p>
                <p className="text-xs text-amber-300">{currentNode.role}</p>
              </div>
            </div>

            <span className="rounded-full bg-red-600/20 px-3 py-1 text-[11px] font-semibold text-red-300">
              Simulated Scam Call
            </span>
          </div>

          <blockquote className="mt-4 rounded-xl bg-slate-900 p-4 text-sm leading-relaxed text-slate-100">
            “{currentNode.message}”
          </blockquote>

          {/* Options */}
          <div className="mt-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              How do you respond?
            </p>

            {currentNode.options.map((opt) => {
              const isChosen = selectedOption?.text === opt.text;
              return (
                <button
                  key={opt.text}
                  type="button"
                  disabled={selectedOption !== null}
                  onClick={() => handleChooseOption(opt)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm transition ${
                    isChosen
                      ? opt.outcome === 'safe'
                        ? 'border-emerald-500 bg-emerald-950/60 text-white'
                        : 'border-amber-500 bg-amber-950/60 text-white'
                      : 'border-slate-800 bg-slate-900/80 text-slate-200 hover:border-teal-500 hover:bg-slate-900 disabled:opacity-60'
                  }`}
                >
                  <span>{opt.text}</span>
                  {opt.outcome === 'safe' && selectedOption && (
                    <PhoneOff className="h-4 w-4 shrink-0 text-emerald-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Next Step */}
          {selectedOption && (
            <div
              className={`mt-5 rounded-xl border p-4 text-sm ${
                selectedOption.outcome === 'safe'
                  ? 'border-emerald-500/50 bg-emerald-950/50 text-emerald-100'
                  : 'border-amber-500/50 bg-amber-950/50 text-amber-100'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {selectedOption.outcome === 'safe' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                )}
                <div className="space-y-3">
                  <p>{selectedOption.feedback}</p>

                  {selectedOption.nextNodeId && !simEnded && (
                    <button
                      type="button"
                      onClick={handleContinueNode}
                      className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950 hover:bg-slate-200"
                    >
                      See What Happens Next →
                    </button>
                  )}

                  {simEnded && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <span className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold">
                        Simulation Complete • Score: {totalPoints} pts
                      </span>
                      <a
                        href="tel:1930"
                        className="rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                      >
                        Real Emergency? Call 1930
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
