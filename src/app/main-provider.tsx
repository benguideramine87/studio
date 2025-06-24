
'use client';

import { ReactNode, useEffect } from 'react';
import { LanguageProvider, useLanguage } from '@/context/language-context';

function AppInitializer({ children }: { children: ReactNode }) {
  const { language, direction } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction]);

  return <>{children}</>;
}

export function MainProvider({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <AppInitializer>{children}</AppInitializer>
    </LanguageProvider>
  );
}
