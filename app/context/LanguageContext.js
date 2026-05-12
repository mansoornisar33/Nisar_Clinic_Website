"use client";

import { createContext, useContext, useState } from "react";

import ps from "../messages/ps.json";
import en from "../messages/en.json";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {

  // DEFAULT LANGUAGE = PASHTO
  const [language, setLanguage] = useState("ps");

  const translations = {
    ps,
    en,
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}