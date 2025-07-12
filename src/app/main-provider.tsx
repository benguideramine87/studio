
'use client';

import { ReactNode, useEffect } from 'react';
import { LanguageProvider, useLanguage } from '@/context/language-context';
import { AuthProvider } from '@/context/auth-context';

function AppInitializer({ children }: { children: ReactNode }) {
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'arabic' ? 'rtl' : 'ltr';
  }, [language]);

  return <>{children}</>;
}

export function MainProvider({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppInitializer>{children}</AppInitializer>
      </AuthProvider>
    </LanguageProvider>
  );
}
