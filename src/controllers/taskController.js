//imports services from tasks and comments
import * as taskService from "../services/taskService.js";
import * as commentService from "../services/commentService.js";

//controller ENDPOINTS: GET /tasks -- GET /tasks?sort=asc|desc -- GET /tasks?search=title
export const getAllTasks = async (req, res) => {
  try {
    const { search, sort } = req.query;
    const queryResult = await taskService.getAllTasks({ search, sort });
    res.json(queryResult);
  } catch (err) {
    res.status(500).json({ error: "Error fetching tasks." });
  }
};

//creates new task and validates title minimum length
export const createTasks = async (req, res) => {
  const title = req.body.title;
  try {
    if (!title || title.length < 5) {
      return res
        .status(400)
        .json({ error: "Titles must contain more than 5 characters." });
    }
    const newTask = await taskService.createTasks(req.body);
    res.status(201).json(newTask);
  } catch (err) {
    return res.status(500).json({ error: "Error creating task." });
  }
};

//updates tasks
export const updateTasks = async (req, res) => {
  try {
    const updatedTask = await taskService.updateTasks(req.params.id, req.body);
    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(200).json(updatedTask);
  } catch (err) {
    return res.status(500).json({ error: "Error updating task." });
  }
};

//delete tasks by ID
export const deleteTasks = async (req, res) => {
  try {
    const result = await taskService.deleteTasks(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(200).json({ message: "Task deleted" });
  } catch (err) {
    return res.status(500).json({ error: "Error deleting task." });
  }
};

//statistics of the tasks
export const getTaskStats = async (req, res) => {
  try {
    const stats = await taskService.getTaskStats();
    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ error: "Error fetching stats" });
  }
};

//gets task-tag association
export const getTaskTag = async (req, res) => {
  try {
    const taskTag = await taskService.getTaskTag();
    res.status(200).json(taskTag);
  } catch (error) {
    res.status(500).json({ error: "Error fetching task-tag relationship" });
  }
};

//lists all tasks containing a certain tag
export const listTasksOfTag = async (req, res) => {
  try {
    const { id: tagId } = req.params;
    const tasks = await taskService.listTasksOfTag(tagId);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

//creates task-tag association
export const postTaskTag = async (req, res) => {
  try {
    const { id: taskId } = req.params;
    const { tagId } = req.body;
    const taskTag = await taskService.postTaskTag(taskId, tagId);
    res.status(201).json(taskTag);
  } catch (error) {
    const message = error.message;

    if (message === "Task not found" || message === "Tag not found") {
      return res.status(404).json({ error: message });
    }

    if (message === "Task and tag are already associated") {
      return res.status(400).json({ error: message });
    }
    res.status(500).json({ error: "Internal server error" });
  }
};

//gets tasks by user
export const getUserTasks = async (req, res) => {
  try {
    const tasks = await taskService.getTasksByUser(req.params.id);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Error fetching user tasks." });
  }
};

//gets comments
export const getComment = async (req, res) => {
  try {
    const { id: taskId } = req.params;
    const { sort } = req.query;

    const comments = await commentService.getComment({ taskId, sort });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

//posts a new comment
export const postComment = async (req, res) => {
  try {
    const { id: taskId } = req.params;
    const { userId, content } = req.body;

    if (!userId || !content) {
      return res
        .status(400)
        .json({ error: "User ID and content are required" });
    }

    const comment = await commentService.postComment(taskId, userId, content);
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

//updates comments
export const updateComment = async (req, res) => {
  try {
    const updatedComment = await commentService.updateComment(
      req.params.commentId,
      req.body,
    );

    if (!updatedComment) {
      return res.status(404).json({ error: "Comment not found" });
    }
    res.status(200).json(updatedComment);
  } catch (err) {
    return res.status(500).json({ error: "Error updating comment." });
  }
};

//deletes a comment
export const deleteComment = async (req, res) => {
  try {
    const result = await commentService.deleteComment(req.params.commentId);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Comment not found" });
    }
    res.status(200).json({ message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting comment." });
  }
};
