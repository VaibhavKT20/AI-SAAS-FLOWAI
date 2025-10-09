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
  "https://ai-saas-flowai-1i4h.vercel.app", // your deployed frontend
  "http://localhost:5173", // local dev
  "http://localhost:3000", // React dev server
];

// CORS middleware
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // allow non-browser requests
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        console.warn("Blocked by CORS:", origin);
        return callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // important for Clerk auth cookies
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-clerk-signature"],
  })
);

// JSON body parser
app.use(express.json());

// Clerk middleware
app.use(clerkMiddleware());

// Public route
app.get("/", (req, res) => res.send("Server is Live!"));

// Protect API routes
app.use("/api/ai", requireAuth(), aiRouter);
app.use("/api/user", requireAuth(), userRouter);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
