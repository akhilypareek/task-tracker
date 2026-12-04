import {
  createTaskRepo,
  deleteTaskRepo,
  getTaskByIdRepo,
  getTasksRepo,
  getTaskStatsRepo,
  updateTaskStatusRepo,
} from "../repositories/taskRepository.js";
import ApiError from "../utils/ApiError.js"; // path apne structure ke hisaab se

const ALLOWED_STATUS = ["TO DO", "IN PROGRESS", "DONE"];
const ALLOWED_PRIORITY = ["LOW", "MEDIUM", "HIGH"];

// create task
export const createTask = async (data) => {
  const {
    title,
    description,
    status = "TO DO",
    priority = "MEDIUM",
  } = data || {};

  // ---- 400: Validation ----
  if (!title || typeof title !== "string" || title.trim() === "") {
    throw new ApiError(400, "Task title is required.");
  }

  if (title.trim().length > 100) {
    throw new ApiError(400, "Title cannot exceed 100 characters.");
  }

  if (!ALLOWED_STATUS.includes(status)) {
    throw new ApiError(
      400,
      `Status must be one of: ${ALLOWED_STATUS.join(", ")}`
    );
  }

  if (!ALLOWED_PRIORITY.includes(priority)) {
    throw new ApiError(
      400,
      `Priority must be one of: ${ALLOWED_PRIORITY.join(", ")}`
    );
  }

  return await createTaskRepo({
    title: title.trim(),
    description: description ? description.trim() : null,
    status,
    priority,
  });
};

// get all task
export const getTasks = async (status) => {
  if (status && !ALLOWED_STATUS.includes(status)) {
    throw new ApiError(
      400,
      `Invalid status filter. Use one of: ${ALLOWED_STATUS.join(", ")}`
    );
  }

  // 1. Filtered data fetch karein (jo table mein dikhega)
  const tasks = await getTasksRepo(status);

  // 2. Stats fetch karein (jo cards mein dikhega - yeh unfiltered rahega)
  const stats = await getTaskStatsRepo();

  return { tasks, stats };
};

// get task by id
export const getTaskById = async (id) => {
  const task = await getTaskByIdRepo(id);

  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  return task;
};

// update task status
export const updateTaskStatus = async (id, status) => {
  // id format check (400)
  if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
    throw new ApiError(400, "Invalid task id.");
  }

  const task = await getTaskByIdRepo(id);
  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  if (!ALLOWED_STATUS.includes(status)) {
    throw new ApiError(
      400,
      `Status must be one of: ${ALLOWED_STATUS.join(", ")}`
    );
  }

  return await updateTaskStatusRepo(id, status);
};

// delete task
export const deleteTask = async (id) => {
  if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
    throw new ApiError(400, "Invalid task id.");
  }

  const task = await getTaskByIdRepo(id);
  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  await deleteTaskRepo(id);
  return true;
};
