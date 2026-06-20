/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ChefHat, Sun, Moon, HelpCircle } from "lucide-react";

interface HeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenHelp: () => void;
}

export default function Header({ isDarkMode, onToggleDarkMode, onOpenHelp }: HeaderProps) {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md sticky top-0 z-40 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Brand Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl shadow-inner transition-transform hover:scale-105 duration-200">
            <ChefHat className="w-6 h-6" id="header-chef-hat-icon" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-sans font-bold tracking-tight text-zinc-900 dark:text-white">
              Smart <span className="text-emerald-600 dark:text-emerald-400">Cooking</span> Planner
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium hidden sm:block">
              Daily Culinary Roadmaps powered by Gemini
            </p>
          </div>
        </div>

        {/* Action Toggles */}
        <div className="flex items-center gap-2">
          {/* Information / Help Trigger */}
          <button
            onClick={onOpenHelp}
            className="p-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-all"
            title="How it works"
            id="help-button-trigger"
          >
            <HelpCircle className="w-5.5 h-5.5" />
          </button>

          {/* Theme Switcher Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2.5 text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-all relative overflow-hidden group"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            id="theme-toggle-button"
          >
            {isDarkMode ? (
              <Sun className="w-5.5 h-5.5 text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
            ) : (
              <Moon className="w-5.5 h-5.5 text-indigo-600 transition-transform duration-300 group-hover:-rotate-12" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
