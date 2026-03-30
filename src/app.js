//express framework import
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

//dotenv start
dotenv.config();

//routes import
import taskRoutes from "./routes/taskRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import tagRoutes from "./routes/tagRoutes.js"
import logger from "./middlewares/loggerMiddleware.js"

//express start
const app = express()

app.use(cors());

//express native middleware to parse JSON requests
app.use(express.json())

//middleware to print requests logs
app.use(logger)

//route declaration and respective paths
app.use("/users", userRoutes)
app.use("/tasks", taskRoutes)
app.use("/tags", tagRoutes)

//server initialization
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
