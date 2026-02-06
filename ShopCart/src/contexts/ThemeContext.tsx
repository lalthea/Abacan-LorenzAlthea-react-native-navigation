import React, { createContext, useContext, useState } from "react";

interface Theme {
  isDark: boolean;
  colors: {
    background: string;
    text: string;
    card: string;
    button: string;
    buttonText: string;
  };
  bold: "bold";
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDark, setIsDark] = useState<boolean>(false);

  const theme: Theme = {
    isDark,
    colors: {
      background: isDark ? "#1A1A1A" : "#F5F5DC", // Dark gray for dark, beige for light
      text: isDark ? "#E0E0E0" : "#8B4513", // Light gray for dark, saddle brown for light
      card: isDark ? "#2D2D2D" : "#FFFFFF", // Darker gray for dark, white for light
      button: isDark ? "#6200EE" : "#FF9800", // Purple for dark, orange for light
      buttonText: "#FFFFFF",
    },
    bold: "bold" as const,
  };

  const toggleTheme = () => setIsDark((p: boolean) => !p);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
