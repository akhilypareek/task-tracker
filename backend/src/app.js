import cors from "cors";
import express from "express";
import errorHandler from "./middlewares/errorHandler.js";
import notFound from "./middlewares/notFound.js";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  }),
);

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/tasks", taskRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;
