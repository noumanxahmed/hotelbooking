import express from "express";
const userRouter = express.Router();

import {
  getUserData,
  storeRecentSearchedCities,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

userRouter.get("/", protect, getUserData);
userRouter.post("/store-recent-search", protect, storeRecentSearchedCities);
export default userRouter;
