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
  "http://localhost:5173", // local dev frontend
  "http://localhost:3000",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // allow non-browser requests
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // allow cookies/auth headers
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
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
  console.log(`Server is running on port ${PORT}`);
});
