//import users array to create middleware
import {users} from "../services/userService.js";

//middleware to check if user exists before executing controllers actions
export const checkUserExists = (req, res, next) => {
  const userId = req.params.id;
  const user = users.find((u) => u.id == userId);

  if (!user){
    return res.status(404).json({ error: "User not found." })
  };

  req.user = user;
  next();
};