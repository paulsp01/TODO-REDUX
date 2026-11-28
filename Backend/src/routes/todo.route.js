import express from "express";
import {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  deleteAllTodos,
} from "../controllers/todo.conntroller.js";
import { authenticate } from "../middleware/verifyJwt.js";

const router = express.Router();

router.use(authenticate);

router.post("/create", createTodo);
router.get("/get-todos", getAllTodos);
router.delete("/delete-all", deleteAllTodos);
router.get("/:todoId", getTodoById);
router.patch("/:todoId", updateTodo);
router.delete("/:todoId", deleteTodo);

export default router;