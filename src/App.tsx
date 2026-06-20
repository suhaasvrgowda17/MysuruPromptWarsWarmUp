/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { AlertTriangle, HelpCircle, CheckCircle2, ShieldAlert, Sparkles, RefreshCcw } from "lucide-react";
import Header from "./components/Header";
import InputForm from "./components/InputForm";
import SkeletalLoader from "./components/SkeletalLoader";
import OutputView from "./components/OutputView";
import HelpModal from "./components/HelpModal";
import { MealPlanRequest, MealPlanResponse } from "./types";

export default function App() {
  // Appearance Dark Mode - syncing with local state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("cooking-theme");
    return saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [mealPlan, setMealPlan] = useState<MealPlanResponse | null>(null);
  const [errorObj, setErrorObj] = useState<{ message: string; details?: string[] } | null>(null);
  const [showHelp, setShowHelp] = useState<boolean>(false);

  // Self-test states
  const [healthStatus, setHealthStatus] = useState<string | null>(null);
  const [healthLoading, setHealthLoading] = useState<boolean>(false);

  // Sync class name with document root
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("cooking-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("cooking-theme", "light");
    }
  }, [isDarkMode]);

  // Ping API backend health diagnostics
  const handleHealthTest = async () => {
    setHealthLoading(true);
    setHealthStatus(null);
    try {
      const response = await fetch("/api/health");
      const result = await response.json();
      if (result.success) {
        setHealthStatus(`Connected: Server is fully responsive. Timestamp: ${new Date(result.timestamp).toLocaleTimeString()}`);
      } else {
        setHealthStatus("Check Failed: Received unsuccessful output frame.");
      }
    } catch (err: any) {
      setHealthStatus(`Offline/Error: Could not reach API backend. (${err.message})`);
    } finally {
      setHealthLoading(false);
    }
  };

  // Submit to POST /api/plan
  const handleFormSubmission = async (requestPayload: MealPlanRequest) => {
    setIsLoading(true);
    setErrorObj(null);
    setMealPlan(null);

    try {
      const response = await fetch("/api/plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestPayload),
      });

      const body = await response.json();

      if (!response.ok) {
        throw new Error(
          body.message || `Server responded with standard issue code (${response.status})`
        );
      }

      if (body.success && body.data) {
        setMealPlan(body.data);
      } else {
        throw new Error("API responded successfully but with empty planning configurations.");
      }
    } catch (err: any) {
      console.error("Meal Generation Request Failed:", err);
      // Give contextual instruction on secrets in Gemini context
      let message = err.message || "Failed to make contact with cooking planner service.";
      const details: string[] = [];

      if (message.includes("GEMINI_API_KEY")) {
        message = "Your standard Gemini API Secret Key is not declared in the workspace.";
        details.push("To declare a key: Locate the 'Secrets' panel in Google AI Studio.");
        details.push("Define 'GEMINI_API_KEY' inside the key values.");
        details.push("Once set, the system binds your key safely for production use.");
      } else {
        details.push("Verify you are inputting valid budget parameters and correct numbers of people.");
        details.push("If server crashes persist, check dev server logs.");
      }

      setErrorObj({
        message,
        details,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 transition-colors duration-300">
      {/* 1. BRAND HEADER */}
      <Header
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        onOpenHelp={() => setShowHelp(true)}
      />

      {/* 2. BODY CONTENT CONTAINER */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Side - Span 4 */}
          <section className="lg:col-span-4 lg:sticky lg:top-24">
            <InputForm onSubmit={handleFormSubmission} isLoading={isLoading} />

            {/* Micro connection validation kit */}
            <div className="mt-5 p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-900 dark:text-zinc-200">Server Status Integration:</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <button
                type="button"
                onClick={handleHealthTest}
                disabled={healthLoading}
                className="w-full py-1.5 px-3 bg-zinc-105 border border-zinc-300 dark:border-zinc-750 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-350 hover:text-zinc-900 dark:hover:text-white rounded-lg text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-750 flex items-center justify-center gap-1.5 transition-all outline-none"
                id="self-health-test-trigger"
              >
                {healthLoading ? (
                  <>
                    <RefreshCcw className="w-3.5 h-3.5 animate-spin" />
                    Pinging Port 3000...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Pristine Connection Self-Test
                  </>
                )}
              </button>
              {healthStatus && (
                <p className="text-[10px] text-zinc-600 dark:text-zinc-400 font-mono leading-relaxed bg-zinc-50 dark:bg-zinc-950 p-2 rounded-md border border-zinc-100 dark:border-zinc-850">
                  {healthStatus}
                </p>
              )}
            </div>
          </section>

          {/* Results Side - Span 8 */}
          <section className="lg:col-span-8 space-y-6">
            {/* If there is an active error */}
            {errorObj && (
              <div className="p-6 bg-red-50/50 dark:bg-red-950/10 border border-red-200 dark:border-red-900/30 rounded-2xl flex items-start gap-4 shadow-sm animate-fade-in" id="error-banner">
                <div className="p-2 bg-red-100 dark:bg-red-950 text-red-650 dark:text-red-400 rounded-xl">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-red-800 dark:text-red-400 font-sans">
                    {errorObj.message}
                  </h3>
                  {errorObj.details && errorObj.details.length > 0 && (
                    <ul className="list-disc pl-4 space-y-1">
                      {errorObj.details.map((detail, idx) => (
                        <li key={idx} className="text-xs text-zinc-650 dark:text-zinc-400">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {/* Loading stage */}
            {isLoading && <SkeletalLoader />}

            {/* Standard instruction placeholder if no plans has been drafted yet */}
            {!isLoading && !mealPlan && !errorObj && (
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-801/60 p-8 rounded-2xl text-center space-y-6 shadow-sm flex flex-col items-center justify-center min-h-[350px] relative overflow-hidden group">
                {/* Background ambient shape */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/10 transition-colors" />
                
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-100/50 dark:border-emerald-900/3s">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>

                <div className="max-w-md space-y-2 mx-auto">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white font-sans tracking-tight">
                    Awaiting Kitchen Configuration
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Set your time limits, culinary budgets, and ingredients constraints on the left menu. We will immediately draft a perfect daily cooking checklist and grocery index.
                  </p>
                </div>

                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-100 dark:border-emerald-900/70 py-1.5 px-3 rounded-full hover:scale-105 duration-200 transition-transform">
                  Portion Sizes Auto-Balanced
                </span>
              </div>
            )}

            {/* Display plan output */}
            {!isLoading && mealPlan && (
              <OutputView
                plan={mealPlan}
                onRegenerate={() => setMealPlan(null)}
              />
            )}
          </section>
        </div>
      </main>

      {/* 3. APP FOOTER */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 py-6 transition-colors duration-300 mt-12 text-center text-xs text-zinc-550 dark:text-zinc-400 space-y-2">
        <p className="font-sans">
          Smart Cooking Planner — Developed for durable home nutrition and waste elimination.
        </p>
        <p className="opacity-75">
          Structured cooking roadmap, grocery quantities, and dietary swaps powered securely by Gemini 3.5 Flash.
        </p>
      </footer>

      {/* Help Instructions Overlay */}
      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
    </div>
  );
}
