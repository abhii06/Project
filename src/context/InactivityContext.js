// src/providers/inactivity/InactivityContext.js
import { createContext, useContext } from 'react';

export const InactivityContext = createContext({
  countdown: null, // default
});

export const useInactivity = () => useContext(InactivityContext);
