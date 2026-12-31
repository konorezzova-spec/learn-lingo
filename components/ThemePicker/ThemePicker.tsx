"use client";

import { useEffect, useRef, useState } from "react";
import { Theme, useThemeStore } from "@/lib/store/themeStore";
import css from "./ThemePicker.module.css";

const themes = [
  { name: "yellow", color: "#f4c550" },
  { name: "green", color: "#9fbaae" },
  { name: "blue", color: "#9fb7ce" },
  { name: "red", color: "#e0a39a" },
  { name: "orange", color: "#f0aa8d" },
] as const;

export default function ThemePicker() {
  const { theme, setTheme } = useThemeStore();
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      className={css.wrapper}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setIsOpen(true);
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={css.trigger}
        aria-label="Choose color theme"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setIsOpen(prev => !prev)}
      >
        <span className={css.circle} />
      </button>

      {isOpen && (
        <div className={css.menu}>
          {themes.map(item => (
            <button
              key={item.name}
              type="button"
              className={`${css.option} ${
                theme === item.name ? css.active : ""
              }`}
              onClick={() => handleThemeChange(item.name)}
              aria-label={`Choose ${item.name} theme`}
              aria-pressed={theme === item.name}
            >
              <span
                className={css.circle}
                style={{ backgroundColor: item.color }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
