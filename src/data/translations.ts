import type { Language } from '../types';

export type TranslationDictionary = Record<string, string>;

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    brandName: 'CyberSafe India',
    brandTagline: 'Cyber Fraud Awareness & Safety Hub',
    navHome: 'Home',
    navPhishing: 'Phishing Lab',
    navDigitalArrest: 'Digital Arrest',
    navAppChecker: 'App Checker',
    navQuiz: 'Quiz',
    navLearn: 'Learn Hub',
    navReport: 'Report Fraud',
    navDashboard: 'Dashboard',
    helplineLabel: 'Cyber Helpline 1930',
  },
  hi: {
    brandName: 'साइबरसेफ इंडिया',
    brandTagline: 'साइबर धोखाधड़ी जागरूकता और सुरक्षा केंद्र',
    navHome: 'होम',
    navPhishing: 'फ़िशिंग लैब',
    navDigitalArrest: 'डिजिटल अरेस्ट',
    navAppChecker: 'ऐप चेकर',
    navQuiz: 'क्विज़',
    navLearn: 'सीखें',
    navReport: 'शिकायत करें',
    navDashboard: 'डैशबोर्ड',
    helplineLabel: 'साइबर हेल्पलाइन 1930',
  },
};
