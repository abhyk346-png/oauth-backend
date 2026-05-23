import express from "express";

import dotenv from "dotenv";

import morgan from "morgan";

import cors from "cors";

import cookieParser from "cookie-parser";

import session from "express-session";

import passport from "passport";

import "./config/passport.js";

import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use(morgan("dev"));

app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(
  session({
    secret: process.env.SESSION_SECRET,

    resave: false,

    saveUninitialized: false,
  })
);

app.use(passport.initialize());

app.use(passport.session());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("API Running");
});


app.use("/api/auth", authRoutes);

export default app;