//import arrays
import { users } from "./userService.js";
import { tasks } from "./taskService.js";

//comments array and auto-increment id counter
let comments = [];
let commentId = 1;

//get comments from a task, optionally sorted by date
export const getComment = (taskId, sort) => {
  const result = comments.filter((c) => c.taskId == taskId);
  if (sort == "newest") {
    result.sort((a, b) => new Date(b.creationDate) - new Date(a.creationDate));
  } else if (sort == "oldest") {
    result.sort((a, b) => new Date(a.creationDate) - new Date(b.creationDate));
  }
  return result;
};

//posts a new comment
export const postComment = (taskId, userId, content) => {
  const task = tasks.find((u) => u.id == taskId);

  if (!task) {
    return { error: "Task not found" };
  }

  const user = users.find((u) => u.id == userId);

  if (!user) {
    return { error: "User not found" };
  }

  const comment = {
    id: commentId++,
    taskId: parseInt(taskId),
    userId: parseInt(userId),
    content: content,
    resolved: false,
    creationDate: new Date(),
  };

  comments.push(comment);
  return comment;
};

//update comment content and/or pending status
export const updateComment = (id, data) => {
  const comment = comments.find((c) => c.id == id);

  if (!comment) {
    return { error: "Comment not found" };
  }

  comment.content = data.content ?? comment.content;
  comment.resolved = data.resolved ?? comment.resolved;

  return comment;
};