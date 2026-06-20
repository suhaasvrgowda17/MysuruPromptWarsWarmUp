/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Request, Response } from "express";
import { generateCookingPlan } from "../services/geminiService";
import { MealPlanRequest } from "../../src/types";

/**
 * Validates and triggers the daily meal planner.
 */
export async function createMealPlanController(req: Request, res: Response): Promise<void> {
  try {
    const { time, budget, diet, people, ingredients } = req.body;

    // Validation checks
    const errors: string[] = [];

    if (!time || !["busy", "moderate", "free"].includes(time)) {
      errors.push("Time availability is required and must be either 'busy', 'moderate', or 'free'.");
    }

    if (!budget) {
      errors.push("Budget information is required (numeric estimate or level like 'low', 'medium', 'high').");
    }

    const peopleNum = Number(people);
    if (!people || isNaN(peopleNum) || peopleNum < 1 || !Number.isInteger(peopleNum)) {
      errors.push("Number of people is required and must be a positive integer greater than or equal to 1.");
    }

    if (!diet || !["veg", "non-veg", "vegan"].includes(diet)) {
      errors.push("Dietary preference is required and must be 'veg', 'non-veg', or 'vegan'.");
    }

    if (errors.length > 0) {
      res.status(400).json({
        success: false,
        message: "Invalid input parameters provided.",
        errors,
      });
      return;
    }

    const payload: MealPlanRequest = {
      time: time as "busy" | "moderate" | "free",
      budget: String(budget).trim(),
      diet: diet as "veg" | "non-veg" | "vegan",
      people: peopleNum,
      ingredients: ingredients ? String(ingredients).trim().substring(0, 500) : undefined, // simple sanitization/trim limit
    };

    const mealPlan = await generateCookingPlan(payload);

    res.status(200).json({
      success: true,
      data: mealPlan,
    });
  } catch (error: any) {
    console.error("Meal Plan Controller Error:", error);
    res.status(500).json({
      success: false,
      message: "An internal system error occurred while drafting your meal plan.",
      error: error.message || "Unknown error inside server planner controller.",
    });
  }
}
