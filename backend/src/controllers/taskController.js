import * as taskService from "../services/taskService.js";

// create task

export const createTask = async (req, res, next) => {
  try {
    const result = await taskService.createTask(req.body);

    return res.status(201).json({
      success: true,
      message: "Task created successfully.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// get all task

export const getTasks = async (req, res, next) => {
  try {
    const { tasks, stats } = await taskService.getTasks(req.query.status);

    return res.status(200).json({
      success: true,
      data: tasks,    
      stats: stats,   
    });
  } catch (error) {
    next(error);
  }
};

// get task by id

export const getTaskById = async (req, res, next) => {
  try {
    const result = await taskService.getTaskById(req.params.id);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// update task status

export const updateTaskStatus = async (req, res, next) => {
  try {
    const result = await taskService.updateTaskStatus(
      req.params.id,
      req.body.status
    );

    return res.status(200).json({
      success: true,
      message: "Task status updated successfully.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// delete task

export const deleteTask = async (req, res, next) => {
  try {
    await taskService.deleteTask(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};
