import express from "express";
import passport from "passport";

import {
  googleSuccess,
  register,
  login,
  get,
  refreshToken,
  logout,
  logoutAll,
} from "../controllers/authController.js";

import { isAuth } from "../middlewares/authMiddleware.js";

const router = express.Router();

// TEST ROUTE
router.get("/test", (req, res) => {
  res.send("Auth Route Working");
});

// GOOGLE LOGIN
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account",
  })
);

// GOOGLE CALLBACK
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
    session: true,
  }),
  googleSuccess
);

// REGISTER
router.post("/register", register);

// LOGIN
router.post("/login", login);

// GET CURRENT USER
router.get("/get-me", isAuth, get);

// REFRESH TOKEN
router.post("/refresh", refreshToken);

// LOGOUT CURRENT DEVICE
router.post("/logout", logout);

// LOGOUT ALL DEVICES
router.post("/logout-all", logoutAll);

export default router;