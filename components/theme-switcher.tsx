"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@santakrishnan/bolt-design";
import { useEffect, useState } from "react";

const themes = [
  { value: "default", label: "Default" },
  { value: "modern", label: "Modern" },
  { value: "professional", label: "Professional" },
  { value: "minimal", label: "Minimal" },
];

export function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState("default");

  useEffect(() => {
    const html = document.documentElement;
    const currentClass = Array.from(html.classList).find((cls) =>
      cls.startsWith("theme-")
    );
    if (currentClass) {
      setCurrentTheme(currentClass.replace("theme-", ""));
    }
  }, []);

  const handleThemeChange = (value: string) => {
    const html = document.documentElement;
    const oldTheme = Array.from(html.classList).find((cls) =>
      cls.startsWith("theme-")
    );
    if (oldTheme) {
      html.classList.remove(oldTheme);
    }
    html.classList.add(`theme-${value}`);
    setCurrentTheme(value);
  };

  return (
    <div className="flex items-center gap-2">
      <label className="font-medium text-sm" htmlFor="theme-select">
        Design Theme:
      </label>
      <Select onValueChange={handleThemeChange} value={currentTheme}>
        <SelectTrigger className="w-[180px]" id="theme-select">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {themes.map((theme) => (
            <SelectItem key={theme.value} value={theme.value}>
              {theme.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
