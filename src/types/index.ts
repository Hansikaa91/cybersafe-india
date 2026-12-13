export type Language = 'en' | 'hi';

export type ScamDomain =
  | 'phishing'
  | 'digital-arrest'
  | 'malicious-apps';

export type RiskLevel =
  | 'Low'
  | 'Medium'
  | 'High'
  | 'Low Risk'
  | 'Moderate Risk'
  | 'High Risk';

export type Difficulty =
  | 'All'
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'
  | 'Easy'
  | 'Medium'
  | 'Hard';

export type QuizCategory =
  | 'All'
  | ScamDomain
  | 'Phishing & Links'
  | 'Digital Arrest'
  | 'UPI & Banking'
  | 'Malicious Apps'
  | 'Passwords & 2FA';

export interface PhishingSample {
  id: string;
  channel: 'Email' | 'SMS' | 'WhatsApp';
  sender: string;
  subject?: string;
  body: string;
  isPhishing: boolean;
  redFlags: string[];
  suspiciousPhrases: string[];
  explanation: string;
  isScam?: boolean;
  preview?: string;
}

export interface QuizQuestion {
  id: string;
  category: ScamDomain;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  date: string;
  category: QuizCategory | 'mixed';
  difficulty: Difficulty;
  score: number;
  total: number;
}

export interface CheckerLog {
  id: string;
  date: string;
  type?: string;
  summary?: string;
  riskLevel?: RiskLevel | string;
  score?: number;
  mode?: 'app' | 'link';
  target?: string;
  risk?: RiskLevel;
  reasons?: string[];
}

export interface Article {
  slug: string;
  title: string;
  category:
    | 'Phishing'
    | 'Digital Arrest'
    | 'Malicious Apps'
    | 'UPI and Banking'
    | 'Social Media'
    | 'Passwords and 2FA'
    | 'Safe Browsing';
  readTime: string;
  quickTip: string;
  keyTakeaways: string[];
  content: string[];
}

export interface ScamAlertItem {
  id: string;
  title: string;
  domain: ScamDomain;
  summary: string;
  date: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface UserState {
  name: string;
  avatar: string;
  language: Language;
  streak: number;
  lastActiveDate: string;
  phishingSimCompleted: number;
  phishingSimCorrect: number;
  digitalArrestCompleted: boolean;
  digitalArrestScore: number;
  checkerLogs: CheckerLog[];
  quizHistory: QuizAttempt[];
  savedArticles: string[];
  readArticles: string[];
}
