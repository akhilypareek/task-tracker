import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import connectDB from "./config/connectDB.js";
import { runMigration } from "./migration.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  await runMigration();

  app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
  });
};

startServer();
