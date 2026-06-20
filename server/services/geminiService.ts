/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { MealPlanRequest, MealPlanResponse } from "../../src/types";

let aiInstance: GoogleGenAI | null = null;

/**
 * Lazy initialization of GoogleGenAI client to avoid startup crashes if key is omitted.
 */
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined in system secrets.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

/**
 * Service method to call Gemini and generate a personalized cooking meal plan.
 */
export async function generateCookingPlan(planConfig: MealPlanRequest): Promise<MealPlanResponse> {
  const ai = getGeminiClient();

  const { time, budget, diet, people, ingredients } = planConfig;

  const timeDescriptions = {
    busy: "Busy day: rapid cooking, very low prep, less than 30 minutes total daily time. Simple, quick-to-assemble meals.",
    moderate: "Moderate availability: balanced meals, 30-60 minutes total daily time. Standard home-cooked recipes.",
    free: "Free schedule: experimental cooking, gourmet touch, over 60 minutes total daily time. Creative cooking techniques allowed.",
  };

  const dietDescriptions = {
    veg: "Strictly Vegetarian (no meat, poultry, or fish. Dairy and eggs are acceptable unless specified).",
    "non-veg": "Non-vegetarian (can contain meat, poultry, fish, seafood, plus vegetarian ingredients).",
    vegan: "Strictly Vegan (entirely plant-based, no meat, poultry, seafood, dairy, eggs, honey, or animal by-products).",
  };

  const prompt = `Generate a structured daily cooking to-do plan and grocery list for one day.
Input requirements:
- Time Availability: ${time} (${timeDescriptions[time]})
- Budget Limit: ${budget} (Keep the meals realistic and cost-effective based on this amount/description).
- Dietary Choice: ${diet} (${dietDescriptions[diet]})
- Portions/People configuration: Scaled exactly for ${people} person/people.
- Available pantry ingredients to utilize: ${ingredients ? ingredients : "None specified. Use general basic kitchen staples."}

The response must be customized to meet these bounds:
- Under breakfast, lunch, and dinner, describe a delicious meal. For each meal, include:
  1. A catchy dish name.
  2. Cooking/prep time in minutes.
  3. A concise sequence of 2-3 easy steps.
  4. Portions scaled for exactly ${people} people.
- Under grocery_list, list individual raw items to purchase with recommended quantities. Include simple estimates for the specified number of people (${people}).
- Under substitutions, propose 3-4 sensible, practical ingredient swaps (e.g., dairy-free swaps, budget-friendly choices, or alternatives for harder-to-find ingredients).
- Under budget_analysis, include a human-friendly feedback statement describing why this plan represents high-value cooking and remains compatible with the chosen budget constraint ("${budget}") for ${people} people.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            breakfast: {
              type: Type.STRING,
              description: "Dish name, prep/cook time, and simple instructions for Breakfast",
            },
            lunch: {
              type: Type.STRING,
              description: "Dish name, prep/cook time, and simple instructions for Lunch",
            },
            dinner: {
              type: Type.STRING,
              description: "Dish name, prep/cook time, and simple instructions for Dinner",
            },
            grocery_list: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Raw ingredients with typical quantities to buy for the meals",
            },
            substitutions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Ingredient substitutions or swaps to accommodate dietary changes or cost",
            },
            budget_analysis: {
              type: Type.STRING,
              description: "Detailed description of budget compatibility and cost efficiency guidelines",
            },
          },
          required: ["breakfast", "lunch", "dinner", "grocery_list", "substitutions", "budget_analysis"],
        },
      },
    });

    const outputText = response.text;
    if (!outputText) {
      throw new Error("Received empty response from the cooking design backend.");
    }

    const data: MealPlanResponse = JSON.parse(outputText.trim());
    return data;
  } catch (error: any) {
    console.error("Gemini Service Generation Error:", error);
    throw new Error(error.message || "Failed to formulate a valid cooking schedule from the AI planner.");
  }
}
