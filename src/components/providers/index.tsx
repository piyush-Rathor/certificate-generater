import React from 'react';
import { ReduxProvider } from './ReduxProvider';
import { NotificationProvider } from './NotificationProvider';

interface AppProvidersProps {
  children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ReduxProvider>
      {children}
      <NotificationProvider />
    </ReduxProvider>
  );
}
