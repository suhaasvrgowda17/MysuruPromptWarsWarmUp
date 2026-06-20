/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Check, CornerDownRight, HelpCircle, RefreshCcw, ShoppingBag, Shuffle, Landmark, AlertCircle } from "lucide-react";
import MealCard from "./MealCard";
import { MealPlanResponse } from "../types";

interface OutputViewProps {
  plan: MealPlanResponse;
  onRegenerate: () => void;
}

export default function OutputView({ plan, onRegenerate }: OutputViewProps) {
  // Use state to keep track of checked groceries to make it interactive as requested
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleGroceryItem = (item: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  const totalGroceryCount = plan.grocery_list.length;
  const checkedGroceryCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = totalGroceryCount > 0 ? Math.round((checkedGroceryCount / totalGroceryCount) * 100) : 0;

  return (
    <div className="space-y-8 animate-fade-in" id="cooking-plan-output">
      {/* Top Banner Action Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 dark:border-emerald-500/10 rounded-2xl relative overflow-hidden backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <span>✨ Daily Culinary Roadmap Rendered</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Carefully scaled measurements and budget diagnostics completed.
          </p>
        </div>
        <button
          onClick={onRegenerate}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-sm tracking-wide rounded-xl shadow-sm hover:shadow-emerald-600/10 transition-all cursor-pointer break-all"
          id="regenerate-plan-top-btn"
        >
          <RefreshCcw className="w-4 h-4 animate-spin-hover" />
          Regenerate Plan
        </button>
      </div>

      {/* 1. THREE MEAL ROSTER */}
      <div>
        <h3 className="text-md font-bold text-zinc-800 dark:text-zinc-200 mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-emerald-500 rounded-full" />
          The Daily Plate Roster
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MealCard type="breakfast" content={plan.breakfast} />
          <MealCard type="lunch" content={plan.lunch} />
          <MealCard type="dinner" content={plan.dinner} />
        </div>
      </div>

      {/* 2. GROCERY & SUBSTITUTIONS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* INTERACTIVE GROCERY CHECKLIST - Span 7 */}
        <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-801/60 p-6 rounded-2xl flex flex-col justify-between shadow-sm transition-all hover:shadow-md" id="grocery-checker-container">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="text-md font-bold text-zinc-900 dark:text-white flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-emerald-500" />
                Grocery Checklist
              </h3>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium font-mono" id="grocery-progress-label">
                {checkedGroceryCount}/{totalGroceryCount} Completed
              </span>
            </div>

            {/* Micro Progress Bar */}
            <div className="w-full bg-zinc-150 dark:bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Checked items list */}
            {plan.grocery_list && plan.grocery_list.length > 0 ? (
              <ul className="space-y-2 mt-5" id="grocery-checklist-ul">
                {plan.grocery_list.map((item, index) => {
                  const isChecked = !!checkedItems[item];
                  return (
                    <li
                      key={index}
                      onClick={() => toggleGroceryItem(item)}
                      className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                        isChecked
                          ? "bg-zinc-50/50 dark:bg-zinc-800/10 border-zinc-200/50 dark:border-zinc-800/50 opacity-60"
                          : "bg-white dark:bg-zinc-900 border-zinc-150 dark:border-zinc-800 hover:bg-zinc-50/60 dark:hover:bg-zinc-800/40 hover:border-zinc-300 dark:hover:border-zinc-750"
                      }`}
                      id={`grocery-item-${index}`}
                    >
                      <button
                        type="button"
                        className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-all ${
                          isChecked
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : "border-zinc-300 dark:border-zinc-650"
                        }`}
                        id={`grocery-box-${index}`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </button>
                      <span className={`text-sm text-zinc-700 dark:text-zinc-300 select-none ${isChecked ? "line-through text-zinc-400 dark:text-zinc-500" : ""}`}>
                        {item}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-sm text-zinc-500 italic mt-6">
                No grocery list recommended.
              </p>
            )}
          </div>

          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/50">
            * Interactive checklist is stored temporarily. Quantities estimated based on chosen servings.
          </p>
        </div>

        {/* INGREDIENT SUBSTITUTIONS - Span 5 */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Swaps & Alternatives */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-801/60 p-6 rounded-2xl flex-1 shadow-sm transition-all hover:shadow-md" id="substitutions-panel">
            <h3 className="text-md font-bold text-zinc-900 dark:text-white flex items-center gap-2.5 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <Shuffle className="w-5 h-5 text-teal-500" />
              Dietary & Pantry Swaps
            </h3>

            {plan.substitutions && plan.substitutions.length > 0 ? (
              <ul className="space-y-3 mt-4" id="substitutions-list-ul">
                {plan.substitutions.map((sub, index) => (
                  <li key={index} className="flex gap-2.5 items-start text-sm text-zinc-700 dark:text-zinc-300" id={`substitution-item-${index}`}>
                    <CornerDownRight className="w-4.5 h-4.5 text-emerald-500/70 flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{sub}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-zinc-500 italic mt-4">
                No practical swaps declared.
              </p>
            )}
          </div>

          {/* BUDGET DIAGNOSTIC ANALYSIS */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-801/60 p-6 rounded-2xl shadow-sm transition-all hover:shadow-md" id="budget-explanation-panel">
            <h3 className="text-md font-bold text-zinc-900 dark:text-white flex items-center gap-2.5 pb-3 border-b border-zinc-100 dark:border-zinc-800">
              <Landmark className="w-5 h-5 text-amber-500" />
              Budget Feasibility Analysis
            </h3>

            <div className="mt-4 bg-amber-50/40 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-900/30 p-4 rounded-xl flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-zinc-750 dark:text-zinc-300 leading-relaxed font-sans" id="budget-explanation-text">
                {plan.budget_analysis || "The meal plan was evaluated automatically to confirm highest affordability and minimum wastage of key ingredients."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Rerun Button Center footer */}
      <div className="flex justify-center pt-4">
        <button
          onClick={onRegenerate}
          className="flex items-center gap-2 px-6 py-3 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-350 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white font-sans font-bold text-sm rounded-xl transition-all shadow-sm cursor-pointer"
          id="regenerate-plan-bottom-btn"
        >
          <RefreshCcw className="w-4 h-4" />
          Change Settings & Draft New Plan
        </button>
      </div>
    </div>
  );
}
