/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Clock, Coins, Users, Leaf, Sparkles, Refrigerator, ShieldCheck } from "lucide-react";
import { MealPlanRequest } from "../types";

interface InputFormProps {
  onSubmit: (data: MealPlanRequest) => void;
  isLoading: boolean;
}

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const [time, setTime] = useState<"busy" | "moderate" | "free">("moderate");
  const [budgetType, setBudgetType] = useState<"level" | "custom">("level");
  const [budgetLevel, setBudgetLevel] = useState<string>("medium");
  const [customBudget, setCustomBudget] = useState<string>("");
  const [diet, setDiet] = useState<"veg" | "non-veg" | "vegan">("veg");
  const [people, setPeople] = useState<number>(2);
  const [ingredients, setIngredients] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedBudget = budgetType === "level" ? budgetLevel : `$${customBudget || "20"}`;

    onSubmit({
      time,
      budget: selectedBudget,
      diet,
      people,
      ingredients: ingredients.trim() ? ingredients : undefined,
    });
  };

  const handlePeopleChange = (change: number) => {
    setPeople((prev) => Math.max(1, prev + change));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-805/50 shadow-xl rounded-2xl p-6 transition-all duration-300"
      id="meal-planner-form"
    >
      <div className="flex items-center gap-2 pb-5 mb-5 border-b border-zinc-100 dark:border-zinc-800">
        <Sparkles className="w-5 h-5 text-emerald-500 animate-pulse" />
        <h2 className="text-lg font-bold font-sans text-zinc-900 dark:text-white">
          Configure Daily Blueprint
        </h2>
      </div>

      <div className="space-y-6">
        {/* 1. Time Availability */}
        <div>
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-emerald-500" />
            Time Availability
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: "busy", label: "Busy", desc: "<30m Prep" },
              { id: "moderate", label: "Moderate", desc: "30-65m" },
              { id: "free", label: "Free Time", desc: ">60m Cooking" },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setTime(option.id as any)}
                className={`py-3 px-2 rounded-xl border text-center transition-all ${
                  time === option.id
                    ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-semibold ring-2 ring-emerald-500/20"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 bg-zinc-50/50 dark:bg-zinc-800/30 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-zinc-300"
                }`}
                id={`time-btn-${option.id}`}
              >
                <div className="text-sm">{option.label}</div>
                <div className="text-[10px] opacity-75 mt-0.5">{option.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Dietary Choice */}
        <div>
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-2 mb-3">
            <Leaf className="w-4 h-4 text-emerald-500" />
            Dietary Preference
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: "veg", label: "Vegetarian", desc: "Plant + Dairy" },
              { id: "vegan", label: "Vegan", desc: "100% Plant" },
              { id: "non-veg", label: "Non-Veg", desc: "Includes Meat" },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setDiet(option.id as any)}
                className={`py-3 px-2 rounded-xl border text-center transition-all ${
                  diet === option.id
                    ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-semibold ring-2 ring-emerald-500/20"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 bg-zinc-50/50 dark:bg-zinc-800/30 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-zinc-300"
                }`}
                id={`diet-btn-${option.id}`}
              >
                <div className="text-sm">{option.label}</div>
                <div className="text-[10px] opacity-75 mt-0.5">{option.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Budget Input */}
        <div>
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 flex items-center justify-between mb-3">
            <span className="flex items-center gap-2">
              <Coins className="w-4 h-4 text-emerald-500" />
              Budget Estimation
            </span>
            <span className="text-xs font-normal text-zinc-400 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setBudgetType("level")}
                className={`px-1.5 py-0.5 rounded ${budgetType === "level" ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold" : "opacity-60"}`}
              >
                Grades
              </button>
              <span>|</span>
              <button
                type="button"
                onClick={() => setBudgetType("custom")}
                className={`px-1.5 py-0.5 rounded ${budgetType === "custom" ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold" : "opacity-60"}`}
              >
                Custom Limit
              </button>
            </span>
          </label>

          {budgetType === "level" ? (
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: "low", label: "Budget-Friendly", value: "Low Cost Plan" },
                { id: "medium", label: "Balanced", value: "Moderate Expense" },
                { id: "high", label: "Premium / Organic", value: "Flexible Budget" },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBudgetLevel(option.id)}
                  className={`py-3 px-2 rounded-xl border text-center transition-all ${
                    budgetLevel === option.id
                      ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-semibold ring-2 ring-emerald-500/20"
                      : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 bg-zinc-50/50 dark:bg-zinc-800/30 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-zinc-300"
                  }`}
                  id={`budget-btn-${option.id}`}
                >
                  <div className="text-sm">{option.label}</div>
                  <div className="text-[10px] opacity-75 mt-0.5">{option.value}</div>
                </button>
              ))}
            </div>
          ) : (
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 font-bold">$</span>
              <input
                type="number"
                min="1"
                placeholder="25 (Max dollars/currency for meals)"
                value={customBudget}
                onChange={(e) => setCustomBudget(e.target.value)}
                className="w-full pl-8 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none text-sm dark:text-white"
                id="custom-budget-numeric"
              />
            </div>
          )}
        </div>

        {/* 4. Serving Portions (People Count) */}
        <div>
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-2 mb-3">
            <Users className="w-4 h-4 text-emerald-500" />
            Number of People
          </label>
          <div className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-800/50 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 justify-between">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Portions scaled for:</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handlePeopleChange(-1)}
                className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 flex items-center justify-center text-zinc-700 dark:text-white font-bold hover:bg-zinc-100 transition-all shadow-sm focus:outline-none"
                id="people-decrement"
              >
                -
              </button>
              <span className="text-base font-bold text-zinc-800 dark:text-white min-w-[20px] text-center" id="people-count">
                {people}
              </span>
              <button
                type="button"
                onClick={() => handlePeopleChange(1)}
                className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 flex items-center justify-center text-zinc-700 dark:text-white font-bold hover:bg-zinc-100 transition-all shadow-sm focus:outline-none"
                id="people-increment"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* 5. Leftover Fridge Ingredients (Optional) */}
        <div>
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-2 mb-2">
            <Refrigerator className="w-4 h-4 text-emerald-500" />
            Pantry & Available Ingredients{" "}
            <span className="text-[10px] text-zinc-400 font-normal italic">(Optional)</span>
          </label>
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mb-2">
            Add ingredients you have on hand to find suggestions using them.
          </p>
          <textarea
            placeholder="e.g. Tomatoes, onions, rice, cheese, chicken breast"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            rows={2}
            className="w-full px-3 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none text-sm dark:text-white"
            id="pantry-textarea"
          />
        </div>

        {/* Submission Button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3.5 px-4 rounded-xl font-sans font-bold text-white text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2 ${
            isLoading
              ? "bg-emerald-400/80 cursor-not-allowed"
              : "bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] hover:shadow-emerald-600/10 cursor-pointer"
          }`}
          id="meal-submit-trigger"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Whisking Ingredients...
            </>
          ) : (
            <>
              Generate Plan
            </>
          )}
        </button>
      </div>

      {/* Safety Notice Footer */}
      <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center gap-2 text-[11px] text-zinc-400">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
        <span>Valid configurations with automatic grocery diagnostics.</span>
      </div>
    </form>
  );
}
