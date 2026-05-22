import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "react-native";

export const lightColors = {
  background: "#f5f5f5",
  card: "#ffffff",
  text: "#1c1c1c",
  textSecondary: "#666666",
  primary: "#E23744", // ChatPatar Red
  border: "#eeeeee",
  headerBackground: "#ffffff",
  drawerBackground: "#ffffff",
};

export const darkColors = {
  background: "#121212",
  card: "#1e1e1e",
  text: "#ffffff",
  textSecondary: "#aaaaaa",
  primary: "#E23744", // ChatPatar Red stands out nicely on dark too
  border: "#333333",
  headerBackground: "#1e1e1e",
  drawerBackground: "#1e1e1e",
};

type ThemeContextType = {
  isDarkMode: boolean;
  colors: typeof lightColors;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  isDarkMode: false,
  colors: lightColors,
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load theme from storage
    const loadTheme = async () => {
      try {
        const storedTheme = await AsyncStorage.getItem("appTheme");
        if (storedTheme !== null) {
          setIsDarkMode(storedTheme === "dark");
        } else {
          // Fallback to system theme if no preference
          setIsDarkMode(systemColorScheme === "dark");
        }
      } catch (e) {
        console.error("Failed to load theme preference", e);
      } finally {
        setIsLoaded(true);
      }
    };
    loadTheme();
  }, [systemColorScheme]);

  const toggleTheme = async () => {
    try {
      const newTheme = !isDarkMode;
      setIsDarkMode(newTheme);
      await AsyncStorage.setItem("appTheme", newTheme ? "dark" : "light");
    } catch (e) {
      console.error("Failed to save theme preference", e);
    }
  };

  const colors = isDarkMode ? darkColors : lightColors;

  if (!isLoaded) {
    return null; // Don't render until theme is known to prevent flash
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
