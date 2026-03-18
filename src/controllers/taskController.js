//imports services from tasks and comments
import * as taskService from "../services/taskService.js";
import * as commentService from "../services/commentService.js";

//gets tasks
export const getTasks = (req, res) => {
  const {sort, search} = req.query
  const tasks = taskService.getAllTasks({sort, search})
  res.json(tasks);
};

//creates new task and validates title minimum length
export const createTasks = (req, res) => {
const title = req.body.title

  if (!title || title.length < 5) {
    return res.status(400).json({ error: "Titles must contain more than 5 characters." });
  }
  const task = taskService.createTasks(req.body);
  res.status(201).json(task);
};

//updates tasks
export const updateTasks = (req, res) => {
  const task = taskService.updateTasks(req.params.id, req.body);
  res.json(task);
};

//delete tasks
export const deleteTasks = (req, res) => {
  taskService.deleteTasks(req.params.id);
  res.json({ message: "Task deleted" });
};

//statistics of the tasks
export const checkTaskStats = (req, res) => {
const stats = taskService.checkTaskStats()
res.json(stats)
}

//gets task-tag association
export const getTaskTag = (req, res) => {
  const taskTag = taskService.getTaskTag();
  res.json(taskTag)
}

//creates task-tag association
export const postTaskTag = (req, res) => {
  const taskTag = taskService.postTaskTag(req.params.id, req.body.tagId)
  if (taskTag.error) return res.status(400).json(taskTag);
  res.status(201).json(taskTag);
};

//lists all tasks of a tag
export const listTasksOfTag = (req, res) => {
const listedTasks = taskService.listTasksOfTag(req.params.id)
 if (listedTasks.error) return res.status(400).json(listedTasks);
  res.status(200).json(listedTasks);
}


//gets comments
export const getComment = (req, res) => {
  const comments = commentService.getComment(req.params.id, req.query.sort);
  res.json(comments);
};

//posts a new comment
export const postComment = (req, res) => {
    const comment = commentService.postComment(req.params.id, req.body.userId, req.body.content);
    if (comment.error) return res.status(400).json(comment);
    res.status(201).json(comment)
};

//updates comments
export const updateComment = (req, res) => {
  const comment = commentService.updateComment(req.params.id, req.body);
  res.json(comment);
};