import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AppThemeProvider from "./theme/AppThemeProvider.jsx";
import ConversationManager from "./context/ConversationContext.jsx";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import React from "react";
import "regenerator-runtime/runtime"; 


createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <AppThemeProvider>
        <ConversationManager>
          <App />
        </ConversationManager>
      </AppThemeProvider>
    </Provider>
  </React.StrictMode>
);
