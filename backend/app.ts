import express from "express";
import cors from "cors";
import userRoutes from "./presentation/web/route/UserRoutes";

const app = express();

// Middlewares base
app.use(express.json());

// CORS
app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Rutas
app.use("/api/user", userRoutes);

export default app;
