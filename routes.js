import express from "express";
import {
  createUser,
  getAllUser,
  getUser,
  updateUser,
  deleteUser,
} from "./src/controller/UserController.js";

const router = express.Router();

router.post("/cadastro", createUser);
router.get("/todos", getAllUser);
router.get("/:id", getUser);
router.put("/atualizar/:id", updateUser);
router.delete("/deletar/:id", deleteUser);

export default router;
