'use client';


import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { hideNotification } from '@/store/slices/notificationSlice';
import { NOTIFICATION_TIMEOUT } from '@/constants';
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';

export function NotificationProvider() {

  const dispatch = useAppDispatch();
  const notification = useAppSelector((state) => state.notification);

  useEffect(() => {
    if (notification.open) {
      const timer = setTimeout(() => {
        dispatch(hideNotification());
      }, NOTIFICATION_TIMEOUT);
      return () => clearTimeout(timer);
    }
  }, [notification.open, dispatch]);

  if (!notification.open) return null;

  const iconMap = {
    success: <CheckCircle2 className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
  };

  const bgColorMap = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200',
  };

  const textColorMap = {
    success: 'text-green-800',
    error: 'text-red-800',
    warning: 'text-yellow-800',
    info: 'text-blue-800',
  };

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md">
      <div
        className={`flex items-center gap-3 p-4 rounded-lg border ${bgColorMap[notification.type]}`}
      >
        <div className={textColorMap[notification.type]}>
          {iconMap[notification.type]}
        </div>
        <p className={`text-sm font-medium ${textColorMap[notification.type]}`}>
          {notification.message}
        </p>
      </div>
    </div>
  );
}
