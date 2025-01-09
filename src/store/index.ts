import { configureStore } from "@reduxjs/toolkit";
import ticketReducer from "./ticketSlice";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig = {
  key: "ticket",
  storage,
};

const persistedReducer = persistReducer(persistConfig, ticketReducer);

const store = configureStore({
  reducer: {
    ticket: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

//Slice exports
export { resetTicketDetails, updateTicketDetails } from "./ticketSlice";

export const persistor = persistStore(store);
export default store;
