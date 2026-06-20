/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, Sparkles, AlertCircle, ShoppingCart, HelpCircle } from "lucide-react";

interface HelpModalProps {
  onClose: () => void;
}

export default function HelpModal({ onClose }: HelpModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity animate-fade-in" id="help-modal-backdrop">
      <div
        className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-805 shadow-2xl rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        id="help-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-150 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-500" />
            <span className="font-bold text-zinc-900 dark:text-white font-sans text-base">
              Cooking Planner Companion
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-zinc-650 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-all"
            id="close-help-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Smart Cooking Planner utilizes the Google Gemini API to orchestrate custom culinary itineraries. Tailored to prevent grocery wastage and secure maximum meal satisfaction.
          </p>

          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="p-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-lg h-fit">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Gemini API Orchestrated</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  Calculates portion scaling, prep times, and step sequence compatibility automatically based on kitchen ingredients.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="p-1.5 bg-amber-50 dark:bg-amber-950/40 text-amber-650 dark:text-amber-400 rounded-lg h-fit">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white">No Exposed Secrets</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  Strictly full-stack. All AI logic executes server-side, securing API credentials down inside the Express controller.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="p-1.5 bg-teal-50 dark:bg-teal-950/40 text-teal-650 dark:text-teal-400 rounded-lg h-fit">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Interactive Sourcing</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  Interactive checklist with checking options stores your grocery purchases for simple retail audits during shopping.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-800/40 p-4 rounded-xl border border-zinc-200/50 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-400 text-center">
            Designed for culinary speed, ingredient conservation, and budget sustainability.
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-800/20 border-t border-zinc-150 dark:border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-zinc-850 dark:bg-zinc-700 hover:bg-zinc-750 dark:hover:bg-zinc-650 text-white font-sans font-bold text-xs rounded-lg transition-all cursor-pointer"
            id="help-modal-ok-btn"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
}
