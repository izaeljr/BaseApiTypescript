import express from "express";
import userRoutes from "./routes/user.routes";
import { logger } from "./middlewares/logger";

const app = express();

app.use(express.json());

app.use(logger);
app.use("/users", userRoutes);

export default app;