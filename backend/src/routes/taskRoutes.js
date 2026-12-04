
import express from "express";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTaskStatus,
  deleteTask,
} from "../controllers/taskController.js";

import {
  createTaskValidation,
  updateTaskStatusValidation,
  getTaskByIdValidation,
  deleteTaskValidation,
  getTasksValidation,
} from "../validators/taskValidator.js";

const router = express.Router();

// create task
router.post("/", createTaskValidation, createTask);

// get all tasks (with optional status filter)
router.get("/", getTasksValidation, getTasks);

// get task by id
router.get("/:id", getTaskByIdValidation, getTaskById);

// update task status
router.patch("/:id", updateTaskStatusValidation, updateTaskStatus);

// delete task
router.delete("/:id", deleteTaskValidation, deleteTask);

export default router;
