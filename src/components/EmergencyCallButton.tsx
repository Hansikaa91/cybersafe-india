import React from 'react';
import { PhoneCall } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const EmergencyCallButton: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="no-print fixed bottom-4 right-4 z-40">
      <a
        href="tel:1930"
        aria-label={t('emergencyCta')}
        className="group flex items-center gap-2.5 rounded-full bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-900"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
          <PhoneCall className="h-4 w-4 animate-pulse" aria-hidden="true" />
        </span>
        <span className="hidden sm:inline">{t('emergencyCta')}</span>
        <span className="sm:hidden">Call 1930</span>
      </a>
    </div>
  );
};