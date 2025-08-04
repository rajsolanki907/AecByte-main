import { MoonIcon, SunIcon } from "lucide-react";
import React from "react";
import { Button } from "./button";
import { useDarkMode } from "../../hooks/useDarkMode";

export const DarkModeToggle = (): JSX.Element => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleDarkMode}
      className="h-10 w-10 lg:h-12 lg:w-12 bg-white/90 backdrop-blur-sm rounded-full border-2 border-white/20 shadow-lg hover:bg-white hover:scale-105 transition-all duration-200"
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDarkMode ? (
        <SunIcon className="h-5 w-5 lg:h-6 lg:w-6 text-yellow-500" />
      ) : (
        <MoonIcon className="h-5 w-5 lg:h-6 lg:w-6 text-slate-700" />
      )}
    </Button>
  );
};