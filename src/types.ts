/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MealPlanRequest {
  time: "busy" | "moderate" | "free";
  budget: string; // numeric value represented as a string or "low" | "medium" | "high"
  diet: "veg" | "non-veg" | "vegan";
  people: number;
  ingredients?: string;
}

export interface MealPlanResponse {
  breakfast: string;
  lunch: string;
  dinner: string;
  grocery_list: string[];
  substitutions: string[];
  budget_analysis: string;
}
