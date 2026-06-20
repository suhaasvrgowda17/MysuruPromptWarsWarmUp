/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router } from "express";
import { createMealPlanController } from "../controllers/planController";

const router = Router();

/**
 * @route POST /api/plan
 * @desc Generate a day's cooking to-do schedule
 */
router.post("/plan", createMealPlanController);

/**
 * @route GET /api/health
 * @desc simple validation & health check endpoint for testing integration
 */
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "Healthy",
    timestamp: new Date().toISOString(),
    message: "Smart Cooking Planner API is online and fully responsive.",
  });
});

export default router;
