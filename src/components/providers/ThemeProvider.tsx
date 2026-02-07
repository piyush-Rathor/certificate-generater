'use client';

import * as React from 'react';
import { useAppSelector } from '@/hooks';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mode = useAppSelector((state) => state.theme.mode);

  React.useEffect(() => {
    let theme = mode;
    if (mode === 'system') {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    localStorage.setItem('theme', mode);
  }, [mode]);

  return <>{children}</>;
}
