import "dotenv/config";
import express from "express";
import authRouter from "./routes/authRoutes.js";

const app = express();
app.use(express.json());
const PORT = 3000;

app.use("/api/v1", authRouter);

console.log("PORT") 

app.listen(PORT, () => console.log(`Server running @:${PORT}`));