// store.js
import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web
import authReducer from "./reducer/authSlice";
import patientReducer from "./reducer/patientSlice";
import formReducer from "./pageReducers/formSlice";
import { setAuthToken } from "../services/apiService";
import errorReducer from "./reducer/errorSlice";
import pageFunctionReducer from "./pageReducers/pageFunctionSlice";

// Auth persist config
const authPersistConfig = {
  key: "auth",
  storage,
};

// Create a persisted reducer
const persistedReducer = persistReducer(authPersistConfig, authReducer);

const store = configureStore({
  reducer: {
    auth: persistedReducer,
    patientDetails: patientReducer,
    formStates: formReducer,
    error: errorReducer,
    pageFunctions: pageFunctionReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

const persistor = persistStore(store);
persistor.subscribe(() => {
  const persistedState = store.getState();
  // console.log("persistedState", persistedState);
  if (persistedState.auth && persistedState.auth.token) {
    setAuthToken(persistedState.auth.token);
  }
});

export { store, persistor };
