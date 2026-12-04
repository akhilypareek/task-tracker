import { body, param, query, validationResult } from "express-validator";

const ALLOWED_STATUS = ["TO DO", "IN PROGRESS", "DONE"];
const ALLOWED_PRIORITY = ["LOW", "MEDIUM", "HIGH"];

// middleware for checking validation result
export const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: errors.array().map((err) => ({
                field: err.path,
                message: err.msg,
            })),
        });
    }
    next();
};

// create task validation
export const createTaskValidation = [
    body("title")
        .exists({ checkFalsy: true })
        .withMessage("Task title is required.")
        .isString()
        .withMessage("Title must be a string.")
        .trim()
        .notEmpty()
        .withMessage("Title cannot be empty.")
        .isLength({ max: 100 })
        .withMessage("Title cannot exceed 100 characters."),

    body("description")
        .optional({ nullable: true })
        .isString()
        .withMessage("Description must be a string.")
        .trim(),

    body("status")
        .optional()
        .isIn(ALLOWED_STATUS)
        .withMessage(`Status must be one of: ${ALLOWED_STATUS.join(", ")}`),

    body("priority")
        .optional()
        .isIn(ALLOWED_PRIORITY)
        .withMessage(`Priority must be one of: ${ALLOWED_PRIORITY.join(", ")}`),

    validate,
];

// update task status validation
export const updateTaskStatusValidation = [
    param("id")
        .isInt({ min: 1 })
        .withMessage("Invalid task id."),

    body("status")
        .exists({ checkFalsy: true })
        .withMessage("Status is required.")
        .isIn(ALLOWED_STATUS)
        .withMessage(`Status must be one of: ${ALLOWED_STATUS.join(", ")}`),

    validate,
];

// get task by id validation
export const getTaskByIdValidation = [
    param("id")
        .isInt({ min: 1 })
        .withMessage("Invalid task id."),

    validate,
];

// delete task validation
export const deleteTaskValidation = [
    param("id")
        .isInt({ min: 1 })
        .withMessage("Invalid task id."),

    validate,
];

// get task validation
export const getTasksValidation = [
    query("status")
        .optional()
        .isIn(ALLOWED_STATUS)
        .withMessage(`Invalid status filter. Use one of: ${ALLOWED_STATUS.join(", ")}`),

    validate,
];
