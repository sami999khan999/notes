"use client";
import { setGlobalColorTheme } from "@/lib/theme-colors";
import { useTheme } from "next-themes";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

const ThemeContext = createContext<ThemeColorStateParams>(
  {} as ThemeColorStateParams
);

export default function ThemeDataProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [themeColor, setThemeColor] = useState<ThemeColors>("Zinc");
  const [isMounted, setIsMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setIsMounted(true);
    try {
      const savedTheme = localStorage.getItem("themeColor") as ThemeColors;
      setThemeColor(savedTheme || "Zinc");
    } catch (error) {
      console.error("Failed to read themeColor from localStorage", error);
    }
  }, []);

  useEffect(() => {
    if (isMounted && resolvedTheme && themeColor) {
      setGlobalColorTheme(resolvedTheme as "light" | "dark", themeColor);
    }
    console.log(themeColor);
  }, [themeColor, resolvedTheme, isMounted]);

  if (!isMounted || themeColor === null) {
    return <div suppressHydrationWarning />;
  }

  return (
    <ThemeContext.Provider value={{ themeColor, setThemeColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  return useContext(ThemeContext);
}
