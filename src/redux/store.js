
import { configureStore } from '@reduxjs/toolkit';
import contactsReducer from './contactsSlice';
import filtersReducer from './filtersSlice';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // localStorage kullanmak için

// 🔹 persist config
const persistConfig = {
  key: 'contacts',
  storage,
};

// 🔹 contactsReducer'ı persist ile sar
const persistedContactsReducer = persistReducer(persistConfig, contactsReducer);

// 🔹 store oluştur
export const store = configureStore({
  reducer: {
    contacts: persistedContactsReducer, // persist uygulanmış reducer
    filters: filtersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// 🔹 persistor oluştur ve export et
export const persistor = persistStore(store);




//configureStore -> redux store'u oluşturur.
//reducer -> slice'ları bir araya toplar.

/*persistin çalışması için persistConfig gerekli

Redux Persist bazı özel action’lar (FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER) gönderir.
Eğer bunları ignoredActions listesine eklemezsen, console’da warning (uyarı) alırsın:*/