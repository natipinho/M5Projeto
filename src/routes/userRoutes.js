//express framework import
import express from "express"

//import controller to define routes
import * as userController from "../controllers/userController.js"

//import middleware to check if user exists
import { checkUserExists } from "../middlewares/checkUserExists.js"

//creates an instance to start the routes below
const router = express.Router()

//user routes
router.get ("/", userController.getUsers)
router.get("/stats", userController.checkUserStats)
router.post ("/", userController.createUsers)
router.put ("/:id", checkUserExists, userController.updateUsers)
router.delete ("/:id", checkUserExists, userController.deleteUsers)
router.patch ("/:id", checkUserExists, userController.updateUsers)

//exports router to app.js
export default router