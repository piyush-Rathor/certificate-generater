'use client';

import * as React from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setTheme, Theme } from '@/store/slices/themeSlice';
import { Sun, Moon, Monitor } from 'lucide-react';
import { cn } from '@/utils/cn';

const themes: { value: Theme; label: string; icon: React.ReactNode }[] = [
  { value: 'light', label: 'Light', icon: <Sun className="w-4 h-4" /> },
  { value: 'dark', label: 'Dark', icon: <Moon className="w-4 h-4" /> },
  { value: 'system', label: 'System', icon: <Monitor className="w-4 h-4" /> },
];

export function ThemeToggle() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);

  return (
    <div className="flex gap-2 items-center">
      {themes.map((t) => (
        <button
          key={t.value}
          aria-label={t.label}
          className={cn(
            'rounded-full p-2 transition-colors',
            mode === t.value
              ? 'bg-primary text-white shadow'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          )}
          onClick={() => dispatch(setTheme(t.value))}
        >
          {t.icon}
        </button>
      ))}
    </div>
  );
}
