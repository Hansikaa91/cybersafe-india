import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import type {
  BadgeItem,
  CheckerLog,
  Language,
  QuizAttempt,
  UserState,
} from '../types';

import { translations } from '../data/translations';

const STORAGE_KEY = 'cybersafe_india_user_state_v1';
const THEME_KEY = 'cybersafe_india_theme_v1';

const DEFAULT_USER_STATE: UserState = {
  name: 'Cyber Defender',
  avatar: '🛡️',
  language: 'en',
  streak: 1,
  lastActiveDate: '',
  phishingSimCompleted: 0,
  phishingSimCorrect: 0,
  digitalArrestCompleted: false,
  digitalArrestScore: 0,
  readArticles: [],
  savedArticles: [],
  quizHistory: [],
  checkerLogs: [],
};

interface AppContextValue {
  userState: UserState;
  language: Language;
  lang: Language;
  setLanguage: (lang: Language) => void;
  setLang: (lang: Language) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (value: boolean) => void;
  t: (key: string) => string;
  updateProfile: (name: string, avatar: string) => void;
  recordPhishingAnswer: (isCorrect: boolean) => void;
  markDigitalArrestCompleted: () => void;
  completeDigitalArrestSim: (score: number) => void;
  markArticleRead: (slug: string) => void;
  toggleSavedArticle: (slug: string) => void;
  addQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'date'>) => void;
  addCheckerLog: (log: Omit<CheckerLog, 'id' | 'date'>) => void;
  resetProgress: () => void;
  safetyScore: number;
  badges: BadgeItem[];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [userState, setUserState] = useState<UserState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (!raw) return DEFAULT_USER_STATE;

      const parsed = JSON.parse(raw) as Partial<UserState>;

      return {
        ...DEFAULT_USER_STATE,
        ...parsed,
        language: parsed.language === 'hi' ? 'hi' : 'en',
        readArticles: Array.isArray(parsed.readArticles)
          ? parsed.readArticles
          : [],
        savedArticles: Array.isArray(parsed.savedArticles)
          ? parsed.savedArticles
          : [],
        quizHistory: Array.isArray(parsed.quizHistory)
          ? parsed.quizHistory
          : [],
        checkerLogs: Array.isArray(parsed.checkerLogs)
          ? parsed.checkerLogs
          : [],
      };
    } catch {
      return DEFAULT_USER_STATE;
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);

      if (savedTheme === 'dark') return true;
      if (savedTheme === 'light') return false;

      return (
        window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch {
      // Ignore storage errors.
    }
  }, [userState]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors.
    }

    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const setLanguage = useCallback((lang: Language) => {
    setUserState((prev) => ({ ...prev, language: lang }));
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  const t = useCallback(
    (key: string): string => {
      const langTable = translations[userState.language] || translations.en;
      return langTable[key] ?? translations.en[key] ?? key;
    },
    [userState.language]
  );

  const updateProfile = useCallback((name: string, avatar: string) => {
    setUserState((prev) => ({
      ...prev,
      name: name.trim() || 'Cyber Defender',
      avatar,
    }));
  }, []);

  const recordPhishingAnswer = useCallback((isCorrect: boolean) => {
    setUserState((prev) => ({
      ...prev,
      phishingSimCompleted: prev.phishingSimCompleted + 1,
      phishingSimCorrect: prev.phishingSimCorrect + (isCorrect ? 1 : 0),
    }));
  }, []);

  const completeDigitalArrestSim = useCallback((score: number) => {
    setUserState((prev) => ({
      ...prev,
      digitalArrestCompleted: true,
      digitalArrestScore: Math.max(prev.digitalArrestScore, score),
    }));
  }, []);

  const markDigitalArrestCompleted = useCallback(() => {
    completeDigitalArrestSim(0);
  }, [completeDigitalArrestSim]);

  const markArticleRead = useCallback((slug: string) => {
    setUserState((prev) => {
      if (prev.readArticles.includes(slug)) return prev;

      return {
        ...prev,
        readArticles: [...prev.readArticles, slug],
      };
    });
  }, []);

  const toggleSavedArticle = useCallback((slug: string) => {
    setUserState((prev) => {
      const exists = prev.savedArticles.includes(slug);

      return {
        ...prev,
        savedArticles: exists
          ? prev.savedArticles.filter((item) => item !== slug)
          : [...prev.savedArticles, slug],
      };
    });
  }, []);

  const addQuizAttempt = useCallback(
    (attempt: Omit<QuizAttempt, 'id' | 'date'>) => {
      const entry: QuizAttempt = {
        ...attempt,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        date: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };

      setUserState((prev) => ({
        ...prev,
        quizHistory: [entry, ...prev.quizHistory].slice(0, 25),
      }));
    },
    []
  );

  const addCheckerLog = useCallback(
    (log: Omit<CheckerLog, 'id' | 'date'>) => {
      const entry: CheckerLog = {
        ...log,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        date: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };

      setUserState((prev) => ({
        ...prev,
        checkerLogs: [entry, ...prev.checkerLogs].slice(0, 30),
      }));
    },
    []
  );

  const resetProgress = useCallback(() => {
    setUserState((prev) => ({
      ...DEFAULT_USER_STATE,
      name: prev.name,
      avatar: prev.avatar,
      language: prev.language,
    }));
  }, []);

  const safetyScore = useMemo(() => {
    const phishingPts = Math.min(25, userState.phishingSimCorrect * 6);
    const callPts = userState.digitalArrestCompleted ? 20 : 0;
    const readPts = Math.min(20, userState.readArticles.length * 4);
    const checkerPts = Math.min(15, userState.checkerLogs.length * 5);

    let quizPts = 0;

    if (userState.quizHistory.length > 0) {
      const bestRatio = Math.max(
        ...userState.quizHistory.map((q) =>
          q.total > 0 ? q.score / q.total : 0
        )
      );

      quizPts = Math.round(bestRatio * 20);
    }

    return Math.min(
      100,
      phishingPts + callPts + readPts + checkerPts + quizPts
    );
  }, [userState]);

  const badges = useMemo<BadgeItem[]>(() => {
    const hasHighQuiz = userState.quizHistory.some(
      (q) => q.total > 0 && q.score / q.total >= 0.8
    );

    return [
      {
        id: 'phishing-spotter',
        title: 'Phishing Spotter',
        description: 'Correctly identify at least 2 phishing or scam messages.',
        unlocked: userState.phishingSimCorrect >= 2,
      },
      {
        id: 'call-breaker',
        title: 'Digital Arrest Breaker',
        description: 'Complete the Digital Arrest call simulation.',
        unlocked: userState.digitalArrestCompleted,
      },
      {
        id: 'permission-auditor',
        title: 'Permission Auditor',
        description: 'Save at least 1 link or app security check.',
        unlocked: userState.checkerLogs.length >= 1,
      },
      {
        id: 'guide-reader',
        title: 'Cyber Reader',
        description: 'Read at least 3 safety guides in the Learning Hub.',
        unlocked: userState.readArticles.length >= 3,
      },
      {
        id: 'quiz-ace',
        title: 'Quiz Ace',
        description: 'Score 80% or higher on any quiz round.',
        unlocked: hasHighQuiz,
      },
    ];
  }, [userState]);

  const value = useMemo<AppContextValue>(
    () => ({
      userState,
      language: userState.language,
      lang: userState.language,
      setLanguage,
      setLang: setLanguage,
      darkMode,
      toggleDarkMode,
      setDarkMode,
      t,
      updateProfile,
      recordPhishingAnswer,
      markDigitalArrestCompleted,
      completeDigitalArrestSim,
      markArticleRead,
      toggleSavedArticle,
      addQuizAttempt,
      addCheckerLog,
      resetProgress,
      safetyScore,
      badges,
    }),
    [
      userState,
      setLanguage,
      darkMode,
      toggleDarkMode,
      t,
      updateProfile,
      recordPhishingAnswer,
      markDigitalArrestCompleted,
      completeDigitalArrestSim,
      markArticleRead,
      toggleSavedArticle,
      addQuizAttempt,
      addCheckerLog,
      resetProgress,
      safetyScore,
      badges,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);

  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }

  return ctx;
};
