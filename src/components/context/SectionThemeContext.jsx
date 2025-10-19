import { createContext, useContext, useState, useEffect } from 'react';

const SectionThemeContext = createContext();

export function SectionThemeProvider({ children }) {
  const [currentSection, setCurrentSection] = useState('default');

  return (
    <SectionThemeProvider.Provider value={{ currentSection, setCurrentSection }}>
      {children}
    </SectionThemeProvider.Provider>
  );
}

export const useSectionTheme = () => useContext(SectionThemeContext);