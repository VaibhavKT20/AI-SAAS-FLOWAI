import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import aiRouter from "./routes/aiRoutes.js";
import connectCloudinary from "./configs/cloudinary.js";
import userRouter from "./routes/userRoutes.js";

const app = express();

// Connect to Cloudinary
await connectCloudinary();

// Allowed origins (frontend URLs)
const allowedOrigins = [
  "https://ai-saas-flowai-1i4h.vercel.app", // frontend deployed on Vercel
  "http://localhost:5173", // local dev frontend
  "http://localhost:3000", // if using React dev server on port 3000
];

// CORS middleware (must come before routes)
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps, curl, Postman)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // allow cookies / auth headers
  })
);

app.use(express.json());

// Clerk middleware
app.use(clerkMiddleware());

// Default route
app.get("/", (req, res) => res.send("Server is Live!"));

// Protect routes with requireAuth
app.use(requireAuth());

// Routes
app.use("/api/ai", aiRouter);
app.use("/api/user", userRouter);

// Port setup
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} => http://localhost:${PORT}`);
});
