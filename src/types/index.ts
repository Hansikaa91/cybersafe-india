export type Language = 'en' | 'hi';

export type ScamDomain = 'phishing' | 'digital-arrest' | 'malicious-apps';

export type RiskLevel = 'Low' | 'Medium' | 'High';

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
  category: ScamDomain | 'mixed';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  score: number;
  total: number;
}

export interface CheckerLog {
  id: string;
  date: string;
  mode: 'app' | 'link';
  target: string;
  risk: RiskLevel;
  reasons: string[];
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

export interface UserState {
  name: string;
  avatar: string;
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
export interface CheckerLog {
  // Keep everything already inside CheckerLog here
  summary?: string;
  type?: string;
  riskLevel?: string;
}