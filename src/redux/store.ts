import {configureStore} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authSlice from './auth/slice';
import expertSlice from './expert/expertSlice';

import {persistStore, persistReducer} from 'redux-persist';
const authPersistConfig = {
  key: 'auth',
  storage: AsyncStorage,
  whitelist: ['persisted'],
};

export const store = configureStore({
  reducer: {
    auth: persistReducer<any, any>(authPersistConfig, authSlice),
    expert: expertSlice,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;