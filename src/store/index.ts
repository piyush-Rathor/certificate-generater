import { configureStore } from '@reduxjs/toolkit';

import appReducer from './slices/appSlice';
import themeReducer from './slices/themeSlice';
import certificateReducer from './slices/certificateSlice';
import notificationReducer from './slices/notificationSlice';

export const store = configureStore({
  reducer: {
    app: appReducer,
    theme: themeReducer,
    certificate: certificateReducer,
    notification: notificationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [],
        ignoredPaths: [],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
