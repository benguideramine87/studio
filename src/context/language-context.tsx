
'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type Language = 'arabic' | 'english' | 'french';
type Direction = 'ltr' | 'rtl';

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (language: Language) => void;
  t: (key: string) => string; 
}

// Simple dictionary for translations
const translations: Record<string, Record<Language, string>> = {
    // Header
    'settings': { arabic: 'الإعدادات', english: 'Settings', french: 'Paramètres' },
    'choose_language': { arabic: 'اختيار اللغة', english: 'Choose Language', french: 'Choisir la langue' },
    'arabic': { arabic: 'العربية', english: 'العربية', french: 'Arabe' },
    'english': { arabic: 'English', english: 'English', french: 'Anglais' },
    'french': { arabic: 'Français', english: 'Français', french: 'Français' },
    'account_settings_link': { arabic: 'إعدادات الحساب', english: 'Account Settings', french: 'Paramètres du compte' },
    'day_mode': { arabic: 'الوضع النهاري', english: 'Light Mode', french: 'Mode Jour' },
    'night_mode': { arabic: 'الوضع الليلي', english: 'Dark Mode', french: 'Mode Nuit' },
    'logout': { arabic: 'تسجيل الخروج', english: 'Log Out', french: 'Déconnexion' },
    'search_advanced': { arabic: 'بحث متقدم', english: 'Advanced Search', french: 'Recherche Avancée' },
    'country': { arabic: 'الدولة', english: 'Country', french: 'Pays' },
    'city': { arabic: 'المدينة', english: 'City', french: 'Ville' },
    'report_type': { arabic: 'نوع التقرير', english: 'Report Type', french: 'Type de rapport' },
    'keywords': { arabic: 'كلمات مفتاحية', english: 'Keywords', french: 'Mots-clés' },
    'search': { arabic: 'بحث', english: 'Search', french: 'Rechercher' },
    'notifications': { arabic: 'الإشعارات', english: 'Notifications', french: 'Notifications' },
    'app_name': { arabic: 'Mawtini Radar', english: 'Mawtini Radar', french: 'Mawtini Radar' },
    
    // Bottom Nav
    'home': { arabic: 'الرئيسية', english: 'Home', french: 'Accueil' },
    'add_post': { arabic: 'إضافة منشور', english: 'Add Post', french: 'Ajouter' },
    'my_account': { arabic: 'حسابي', english: 'My Account', french: 'Mon Compte' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('arabic');
  const [direction, setDirection] = useState<Direction>('rtl');

  useEffect(() => {
    // On mount, check local storage
    const storedLanguage = localStorage.getItem('language') as Language | null;
    if (storedLanguage && ['arabic', 'english', 'french'].includes(storedLanguage)) {
      setLanguage(storedLanguage);
    } else {
      // Set default
      setLanguage('arabic');
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setDirection(lang === 'arabic' ? 'rtl' : 'ltr');
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
