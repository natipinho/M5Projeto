import express from "express"

//import taskController for routes
import * as taskController from "../controllers/taskController.js"

const router = express.Router()

//task routes
router.get ("/", taskController.getAllTasks)
router.get("/stats", taskController.getTaskStats)
router.post ("/", taskController.createTasks)
router.put ("/:id", taskController.updateTasks)
router.delete ("/:id", taskController.deleteTasks)
router.patch ("/:id", taskController.updateTasks)

//tag - task association routes
router.get ("/task-tags", taskController.getTaskTag)
router.post("/:id/tags", taskController.postTaskTag)

//comment routes
router.get ("/:id/comments", taskController.getComment)
router.post ("/:id/comments", taskController.postComment)
router.put("/:id/comments/:commentId", taskController.updateComment)
router.delete("/:id/comments/:commentId", taskController.deleteComment)

//exports router to be used in app.js
export default router