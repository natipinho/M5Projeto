//imports user service
import * as userService from "../services/userService.js";

//gets users
export const getUsers = (req, res) => {
  const { sort, search } = req.query;
  const users = userService.getAllUsers({ sort, search });
  res.json(users);
};

//creates new user
export const createUsers = (req, res) => {
  const user = userService.createUsers(req.body);
  res.status(201).json(user);
};

//updates user
export const updateUsers = (req, res) => {
  const { name, email, active } = req.body;

  if (email !== undefined && !email.includes("@")) {
    return res.status(400).json({ error: "Invalid email!" });
  }

  if (active !== undefined && typeof active !== "boolean") {
    return res.status(400).json({ error: "Active status must be a boolean." });
  }
  //criação de middleware para verificação e aplicar ao createUsers
  
  const user = userService.updateUsers(req.params.id, req.body);
  res.json(user);
};

//delete user
export const deleteUsers = (req, res) => {
  userService.deleteUsers(req.params.id);
  res.json({ message: "User deleted" });
};

//check user statistics
export const checkUserStats = (req, res) => {
  const stats = userService.checkUserStats();
  res.json(stats);
};