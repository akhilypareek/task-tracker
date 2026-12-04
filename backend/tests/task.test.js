
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import app from "../src/app.js";
import sequelize from "../src/config/db.js";

let server;
let baseUrl;

// for starting the server before before run test case
before(async () => {
  server = await new Promise((resolve) => {
    const listeningServer = app.listen(0, "127.0.0.1", () => {
      resolve(listeningServer);
    });
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

// stop the server after completed the test cases
after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
});

// test that fails when title is empty 
test("rejects task creation when the title is blank", async () => {
  const response = await fetch(`${baseUrl}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "   " }),
  });

  const result = await response.json();

  assert.equal(response.status, 400);
  assert.equal(result.success, false);
  assert.equal(result.message, "Task title is required.");
});

// test for status update
test("updates a task status successfully", async () => {
  const originalQuery = sequelize.query;

  const task = {
    id: 1,
    title: "Write API tests",
    description: null,
    status: "TO DO",
    priority: "MEDIUM",
    created_at: "2026-12-03T00:00:00.000Z",
  };

  const queriedOperations = [];

  sequelize.query = async (sql, options) => {
    if (/^\s*SELECT/i.test(sql)) {
      queriedOperations.push("SELECT");
      return [{ ...task }];
    }

    if (/^\s*UPDATE/i.test(sql)) {
      queriedOperations.push("UPDATE");
      const updatedTask = { ...task, status: options.bind[0] };
      return [[updatedTask], 1];
    }

    throw new Error(`Unexpected database query: ${sql}`);
  };

  try {
    const response = await fetch(`${baseUrl}/tasks/1`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "DONE" }),
    });

    const result = await response.json();

    assert.equal(response.status, 200);
    assert.equal(result.success, true);
    assert.equal(result.data.status, "DONE");

    assert.deepEqual(queriedOperations, ["SELECT", "UPDATE"]);
  } finally {
    sequelize.query = originalQuery;
  }
});

