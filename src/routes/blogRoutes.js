import { Router } from "express";
import BlogController from "../controllers/BlogController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/posts", BlogController.GetAll);
router.get("/posts/:id", BlogController.GetOne);
router.post("/posts", auth.authUser, BlogController.Create);
router.put("/posts/:id", auth.authUser, BlogController.Update);
router.delete("/posts/:id", auth.authUser, BlogController.Delete);

export default router;

