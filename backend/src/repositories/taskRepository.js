import { QueryTypes } from "sequelize";
import sequelize from "../config/db.js";

// create task

export const createTaskRepo = async (data) => {
  const result = await sequelize.query(
    `
    INSERT INTO tasks
    (
        title,
        description,
        status,
        priority,
        created_at
    )
    VALUES
    (
        $1,$2,$3,$4,NOW()
    )
    RETURNING *
    `,
    {
      bind: [
        data.title,
        data.description,
        data.status,
        data.priority,
      ],
      type: QueryTypes.INSERT,
    }
  );

  return result[0][0];
};

// get all task with status filter

export const getTasksRepo = async (status) => {
  let query = `SELECT * FROM tasks`;
  const bind = [];

  if (status) {
    query += ` WHERE status = $1`;
    bind.push(status);
  }

  query += ` ORDER BY created_at DESC`;

  return await sequelize.query(query, {
    bind,
    type: QueryTypes.SELECT,
  });
};

// get task by id

export const getTaskByIdRepo = async (id) => {
  const result = await sequelize.query(
    `
    SELECT *
    FROM tasks
    WHERE id = $1
    `,
    {
      bind: [id],
      type: QueryTypes.SELECT,
    }
  );

  return result[0] || null;
};

// update task status

export const updateTaskStatusRepo = async (id, status) => {
  const result = await sequelize.query(
    `
    UPDATE tasks
    SET status = $1
    WHERE id = $2
    RETURNING *
    `,
    {
      bind: [status, id],
      type: QueryTypes.UPDATE,
    }
  );

  return result[0][0];
};

// delete task

export const deleteTaskRepo = async (id) => {
  await sequelize.query(
    `
    DELETE FROM tasks
    WHERE id = $1
    `,
    {
      bind: [id],
      type: QueryTypes.DELETE,
    }
  );

  return true;
};

// get stats count

export const getTaskStatsRepo = async () => {
  const query = `
    SELECT 
      COUNT(*)::int AS total,
      COUNT(CASE WHEN status = 'TO DO' THEN 1 END)::int AS todo,
      COUNT(CASE WHEN status = 'IN PROGRESS' THEN 1 END)::int AS inprogress,
      COUNT(CASE WHEN status = 'DONE' THEN 1 END)::int AS done
    FROM tasks
  `;

  const result = await sequelize.query(query, {
    type: QueryTypes.SELECT,
  });

  return result[0]; 
  // Returns: { total: 10, todo: 5, inprogress: 3, done: 2 }
};