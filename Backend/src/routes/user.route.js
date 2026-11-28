import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getAllUser,
  getCurrentUser,
  deleteUser,
  updateRoleController,

} from "../controllers/user.controller.js";
import { authenticate, authorizeRoles } from "../middleware/verifyJwt.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/get-users", authenticate, authorizeRoles("admin"), getAllUser);
router.get("/me", authenticate, getCurrentUser);
router.delete("/:userId", authenticate, authorizeRoles("admin"), deleteUser);
router.put("/update-role/:userId",authenticate,authorizeRoles("admin"),updateRoleController);
router.post("/logout", authenticate, logoutUser);

export default router;