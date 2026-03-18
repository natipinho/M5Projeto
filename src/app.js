//express framework import
import express from "express"

//routes import
import taskRoutes from "./routes/taskRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import tagRoutes from "./routes/tagRoutes.js"
import logger from "./middlewares/loggerMiddleware.js"

//express start
const app = express()

//express native middleware to parse JSON requests
app.use(express.json())

//middleware to print requests logs
app.use(logger)

//route declaration and respective paths
app.use("/users", userRoutes)
app.use("/tasks", taskRoutes)
app.use("/tags", tagRoutes)

//server initialization
app.listen(3000, () => {
    console.log("Server running on port 3000")
})