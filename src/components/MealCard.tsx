/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Coffee, Utensils, Flame } from "lucide-react";

interface MealCardProps {
  type: "breakfast" | "lunch" | "dinner";
  content: string;
}

export default function MealCard({ type, content }: MealCardProps) {
  const getMealConfig = () => {
    switch (type) {
      case "breakfast":
        return {
          title: "Breakfast Ritual",
          icon: Coffee,
          badgeColor: "bg-amber-100 text-amber-850 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200/50 dark:border-amber-900/40",
          cardBorder: "border-amber-100 dark:border-amber-950/20 hover:border-amber-300 dark:hover:border-amber-800",
        };
      case "lunch":
        return {
          title: "Midday Power Lunch",
          icon: Utensils,
          badgeColor: "bg-emerald-100 text-emerald-850 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200/50 dark:border-emerald-900/40",
          cardBorder: "border-emerald-100 dark:border-emerald-950/20 hover:border-emerald-300 dark:hover:border-emerald-800",
        };
      case "dinner":
        return {
          title: "Unwinding Dinner",
          icon: Flame,
          badgeColor: "bg-indigo-100 text-indigo-850 dark:bg-indigo-950/40 dark:text-indigo-300 border-indigo-200/50 dark:border-indigo-900/40",
          cardBorder: "border-indigo-100 dark:border-indigo-950/20 hover:border-indigo-300 dark:hover:border-indigo-800",
        };
    }
  };

  const config = getMealConfig();
  const IconComponent = config.icon;

  // Split content by line breaks or sentences of raw text safely to generate a pleasant paragraph structure,
  // since Gemini returns a detailed markdown or structured instruction block string.
  const formatContent = (text: string) => {
    if (!text) return <p className="text-zinc-500 italic">No details compiled.</p>;

    // Let's parse out lines to identify titles, preps or bullet lists
    const lines = text.split("\n").filter((line) => line.trim().length > 0);

    return (
      <div className="space-y-3">
        {lines.map((line, idx) => {
          // Detect steps
          const cleanLine = line.replace(/^[-\*\s\d\.\:]+/, "").trim();
          if (idx === 0) {
            return (
              <h4 key={idx} className="text-base font-bold text-zinc-800 dark:text-zinc-150 font-sans tracking-tight">
                {line.startsWith("#") ? line.replace(/#/g, "").trim() : line}
              </h4>
            );
          }

          // Render remaining as easy instructions or sub-directives
          return (
            <p key={idx} className="text-sm text-zinc-650 dark:text-zinc-350 leading-relaxed font-sans">
              {line}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <div
      className={`bg-white dark:bg-zinc-900 border ${config.cardBorder} hover:shadow-lg transition-all duration-300 p-6 rounded-2xl flex flex-col justify-between h-full relative group`}
      id={`meal-card-${type}`}
    >
      <div>
        {/* Badge & Title */}
        <div className="flex items-center gap-2 mb-4">
          <span className={`px-2.5 py-1 rounded-lg border text-xs font-bold font-sans flex items-center gap-1.5 ${config.badgeColor}`}>
            <IconComponent className="w-3.5 h-3.5" />
            {config.title}
          </span>
        </div>

        {/* Content Section */}
        <div className="mt-2">{formatContent(content)}</div>
      </div>

      {/* Action Indicator bar */}
      <div className="mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400">
        <span>Prepared fresh</span>
        <span className="opacity-0 group-hover:opacity-100 group-hover:text-emerald-500 transition-opacity font-bold">
          Bon Appétit!
        </span>
      </div>
    </div>
  );
}
