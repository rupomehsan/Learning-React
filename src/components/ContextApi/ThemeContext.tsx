import React, { createContext, useState } from "react";

interface ThemeContextType {
  theme: string;
  toggleTheme: () => void;
  themeName: string;
}

// Context তৈরি
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState("light");
  const themeName = theme === "light" ? "light" :  "dark";

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, themeName }}>
      {children}
    </ThemeContext.Provider>
  );
};