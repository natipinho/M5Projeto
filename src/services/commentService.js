//import database
import db from "../db.js";

//get comments from a task, optionally sorted by date
export const getComment = async ({taskId, sort} = {}) => {
  let query = 'SELECT * FROM comments WHERE task_id=?';
  const params = [taskId];

  if (sort === "oldest") {
    query += " ORDER BY creation_date ASC";
  } else if (sort === "newest") {
    query += " ORDER BY creation_date DESC";
  }
  const [rows] = await db.query(query, params);
  return rows;
};

//service ENDPOINTS: POST /comment/:id
//posts a new comment
export const postComment = async (taskId, userId, content) => {
   const [queryResult] = await db.query(
    "INSERT INTO comments (task_id, user_id, content) VALUES (?, ?, ?)",
    [taskId, userId, content],
   );

   const [rows] = await db.query("SELECT * FROM comments WHERE id = ?", [
    queryResult.insertId,
  ]);

  return rows[0];
};


//update comment content and/or pending status
export const updateComment = async (id, data) => {
await db.query (
      "UPDATE comments SET content=?, resolved=? WHERE id = ?",
      [data.content, data.resolved, id],
);
  const [rows] = await db.query("SELECT * FROM comments WHERE id = ?", [id]);
  return rows[0];
};

//service ENDPOINTS: DELETE /tasks/:id/comments/:commentId
//deletes a comment
export const deleteComment = async (commentId) => {
  const [result] = await db.query("DELETE FROM comments WHERE id = ?", [commentId]);
  return result;
};