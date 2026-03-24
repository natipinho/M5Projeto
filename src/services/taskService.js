//import database
import db from "../db.js";

//service ENDPOINTS: GET /tasks -- GET /tasks?sort=asc|desc -- GET /tasks?search=title
//gets tasks, sorts them by title A-Z or Z-A, searches tasks by title
export const getAllTasks = async ({ search, sort } = {}) => {
  let query = "SELECT * FROM tasks";
  const params = [];

  if (search) {
    query += " WHERE title LIKE ?";
    params.push(`%${search}%`);
  }

  if (sort === "asc") {
    query += " ORDER BY title ASC";
  } else if (sort === "desc") {
    query += " ORDER BY title DESC";
  }

  const [rows] = await db.query(query, params);
  return rows;
};

//service ENDPOINTS: POST /tasks
//creates a new task
export const createTasks = async (data) => {
  const [queryResult] = await db.query(
    "INSERT INTO tasks (title, category, user_id) VALUES (?, ?, ?)",
    [data.title, data.category, data.userId],
  );

  const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", 
    [queryResult.insertId]
  );

  return rows[0]; //O [0] serve simplesmente para pegar o primeiro (e único) elemento do array, em vez de retornar um array com um objeto dentro.
  //não faz sentido receber uma LISTA em um POST, que apenas cria um único registo
};

//service ENDPOINTS: PUT /tasks/:id
//update tasks title, category, pending status and task owner name
export const updateTasks = async (taskId, data) => {
  await db.query(
    "UPDATE tasks SET title = ?, category = ?, done = ?, user_id = ? WHERE id = ?",
    [data.title, data.category, data.done, data.userId, taskId],
  );
  const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [taskId]);
  return rows[0];
};

//service ENDPOINT: DELETE /tasks/:id
//deletes a task
export const deleteTasks = async (taskId) => {
  const [queryResult] = await db.query("DELETE FROM tasks WHERE id=?", [
    taskId
  ]);
  return queryResult;
};

//service ENDPOINT: GET /tasks/stats
//displays statistics of the tasks
export const getTaskStats = async () => {
  const query = `
    SELECT 
      COUNT(*) AS total,
      SUM(CASE WHEN done = 0 THEN 1 ELSE 0 END) AS pending,
      SUM(CASE WHEN done = 1 THEN 1 ELSE 0 END) AS done
    FROM tasks
  `;

  const [rows] = await db.query(query);
  return rows[0];
};


//task-tag association
export const getTaskTag = async () => {
  const [queryResult] = await db.query("SELECT * FROM task_tags");
  return queryResult;
};

//lists all tasks of a tag
export const listTasksOfTag = async (tagId) => {
  const [tasksofTags] = await db.query(
    "SELECT tasks.* FROM tasks JOIN task_tags ON tasks.id = task_tags.task_id WHERE task_tags.tag_id = ?",
    [tagId],
  );
  return tasksofTags;
};

//associates a tag to a task
export const postTaskTag = async (taskId, tagId) => {
  const [task] = await db.query("SELECT id FROM tasks WHERE id = ?", [taskId]);
  if (task.length === 0) {
    throw new Error("Task not found");
  }

  const [tag] = await db.query("SELECT id FROM tags WHERE id = ?", [tagId]);
  if (tag.length === 0) {
    throw new Error("Tag not found");
  }

  const [exists] = await db.query(
    "SELECT * FROM task_tags WHERE task_id = ? AND tag_id = ?",
    [taskId, tagId],
  );
  if (exists.length > 0) {
    throw new Error("Task and tag are already associated");
  }

  const [result] = await db.query(
    "INSERT INTO task_tags (task_id, tag_id) VALUES (?, ?)",
    [taskId, tagId],
  );

  return {
    id: result.insertId,
    taskId: parseInt(taskId),
    tagId: parseInt(tagId),
  };
};

//service ENDPOINTS: GET /users/:id/tasks
//gets all tasks from a specific user
export const getTasksByUser = async (userId) => {
  const [rows] = await db.query("SELECT * FROM tasks WHERE user_id = ?", [userId]);
  return rows;
};

//function to remove tag association to tasks before deleting tags
//no controller needed because it is performed inside the deleteTag service
export const removeTaskTagsByTagId = async (tagId) => {
  const [result] = await db.query(
    "DELETE FROM task_tags WHERE tag_id = ?",

    [tagId],
  );

  return result;
};
