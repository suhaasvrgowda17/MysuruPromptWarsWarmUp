/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Sparkles, UtensilsCrossed, Apple, CookingPot, FlameKindling } from "lucide-react";

export default function SkeletalLoader() {
  const [statusIdx, setStatusIdx] = useState(0);
  const statusPhrases = [
    "Warming up the stove...",
    "Reviewing time constraint allocations...",
    "Optimizing ingredient costs for your budget...",
    "Balancing dietary preferences with rich nutrition...",
    "Sifting the pantry for active combinations...",
    "Simmering perfect instruction checklists for you...",
    "Almost ready to plate up!"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % statusPhrases.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 shadow-md rounded-2xl p-6 md:p-8 space-y-6" id="skeletal-cooking-loader">
      {/* Top Banner Status */}
      <div className="flex flex-col items-center justify-center text-center py-6 border-b border-zinc-100 dark:border-zinc-800/60">
        <div className="relative">
          <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full scale-110 animate-pulse" />
          <div className="bg-emerald-50 dark:bg-emerald-950/60 p-4 rounded-full relative border border-emerald-100 dark:border-emerald-900/40 text-emerald-600 dark:text-emerald-400">
            <CookingPot className="w-8 h-8 animate-bounce" />
          </div>
        </div>
        <h3 className="text-base font-bold text-zinc-800 dark:text-white mt-4 font-sans">
          Baking Your Personalized Culinary Blueprint
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 min-h-[16px] animate-pulse">
          {statusPhrases[statusIdx]}
        </p>
      </div>

      {/* Pulsing Bento Layout Cards */}
      <div className="space-y-4 animate-pulse">
        {/* Meal Outline Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { tag: "Breakfast Skeleton", icon: Apple },
            { tag: "Lunch Skeleton", icon: UtensilsCrossed },
            { tag: "Dinner Skeleton", icon: FlameKindling }
          ].map((meal, index) => (
            <div key={index} className="border border-zinc-100 dark:border-zinc-800/60 rounded-xl p-4 bg-zinc-50/50 dark:bg-zinc-800/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-800 rounded" />
              </div>
              <div className="h-5 w-4/5 bg-zinc-200 dark:bg-zinc-800 rounded mb-2" />
              <div className="space-y-1.5 mt-4">
                <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800/60 rounded" />
                <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800/60 rounded" />
                <div className="h-2 w-3/4 bg-zinc-100 dark:bg-zinc-800/60 rounded" />
              </div>
            </div>
          ))}
        </div>

        {/* Grocery Breakdown Skeleton */}
        <div className="border border-zinc-100 dark:border-zinc-800/60 rounded-xl p-5 bg-zinc-50/20 dark:bg-zinc-800/10 mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded mb-4" />
            <div className="space-y-2">
              <div className="h-3 w-4/5 bg-zinc-100 dark:bg-zinc-850 rounded" />
              <div className="h-3 w-5/6 bg-zinc-100 dark:bg-zinc-850 rounded" />
              <div className="h-3 w-2/3 bg-zinc-100 dark:bg-zinc-850 rounded" />
            </div>
          </div>
          <div>
            <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded mb-4" />
            <div className="space-y-2">
              <div className="h-3 w-5/6 bg-zinc-100 dark:bg-zinc-850 rounded" />
              <div className="h-3 w-3/4 bg-zinc-100 dark:bg-zinc-850 rounded" />
              <div className="h-3 w-4/5 bg-zinc-100 dark:bg-zinc-850 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
