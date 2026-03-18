//import service from Tags
import { tags } from "./tagService.js";

//tasks array
export let tasks = [
  {
    id: 1,
    title: "Design landing page mockup",
    category: "Design",
    done: true,
    ownerName: "Alice",
    conclusionDate: "2026-03-10",
  },
  {
    id: 2,
    title: "Set up project repository",
    category: "DevOps",
    done: true,
    ownerName: "Bob",
    conclusionDate: "2026-03-11",
  },
  {
    id: 3,
    title: "Write API documentation",
    category: "Documentation",
    done: false,
    ownerName: "Carol",
    conclusionDate: "2026-03-18",
  },
  {
    id: 4,
    title: "Implement user authentication",
    category: "Backend",
    done: false,
    ownerName: "David",
    conclusionDate: "2026-03-20",
  },
  {
    id: 5,
    title: "Fix navigation bug on mobile",
    category: "Frontend",
    done: true,
    ownerName: "Eve",
    conclusionDate: "2026-03-12",
  },
];

//variable for automatic id increment
let taskCountId = 6;

//task-tag association array
let taskTags = [{ id: 1, taskId: 2, tagId: 1 }];

//variable for automatic id increment
let taskTagsId = 2;

//gets tasks, sorts them A-Z or Z-A, searches tasks by title
export const getAllTasks = ({ sort, search } = {}) => {
  let result = [...tasks];

  if (sort === "asc") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "desc") {
    result.sort((a, b) => b.title.localeCompare(a.title));
  }

  if (search) {
    const searchWord = search.toLowerCase();
    result = result.filter((u) => u.title.toLowerCase().includes(searchWord));
  }

  return result;
};

//creates a new task
export const createTasks = (data) => {
  const task = {
    id: taskCountId++,
    title: data.title,
    category: data.category,
    done: data.done,
    ownerName: data.ownerName,
    conclusionDate: data.conclusionDate,
  };

  tasks.push(task);
  return task;
};

//update tasks title and/or pending status
export const updateTasks = (taskId, data) => {
  const task = tasks.find((u) => u.id == taskId);

  if (!task) {
    return { error: "Task not found" };
  }

  task.title = data.title ?? task.title;
  task.done = data.done ?? task.done;

  return task;
};

//deletes a task
export const deleteTasks = (taskId) => {
  tasks = tasks.filter((u) => u.id != taskId);
};

//displays statistics of the tasks
export const checkTaskStats = () => {
  const total = tasks.length;
  const pending = tasks.filter((t) => !t.done).length;
  const done = tasks.filter((t) => t.done).length;

  return {
    total,
    pending,
    done,
  };
};

//task-tag association
export const getTaskTag = () => {
  return taskTags;
};

//lists all tasks of a tag
export const listTasksOfTag = (tagId) => {
  const filteredTaskTags = taskTags.filter((tt) => tt.tagId == tagId); 
  const taskIds = filteredTaskTags.map((tt) => tt.taskId);  
  const result = tasks.filter((t) => taskIds.includes(t.id)); 
  return result;
};

//associates a tag to a task
export const postTaskTag = (taskId, tagId) => {
  const task = tasks.find((t) => t.id == taskId);
  if (!task) {
    return { error: "Task not found" };
  }

  const tag = tags.find((t) => t.id == tagId);
  if (!tag) {
    return { error: "Tag not found." };
  }

  const exists = taskTags.find(
    (tg) => tg.taskId == taskId && tg.tagId == tagId,
  );
  if (exists) {
    return { error: "Task and tag are already associated." };
  }

  const taskTag = {
    id: taskTagsId++,
    taskId: parseInt(taskId),
    tagId: parseInt(tagId),
  };

  taskTags.push(taskTag);
  return taskTag;
};

//function to remove tags association to tags before deleting tags
export const removeTaskTagsByTagId = (tagId) => {
  taskTags = taskTags.filter((ta) => ta.tagId != tagId);
};