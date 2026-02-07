'use client';

import React from 'react';
import { ThemeProvider } from './ThemeProvider';
import { AppProviders } from './index';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <AppProviders>
      <ThemeProvider>{children}</ThemeProvider>
    </AppProviders>
  );
}
