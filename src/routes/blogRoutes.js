import { Router } from "express";
import blogController from "../controllers/BlogController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/posts", blogController.GetAll);
router.get("/posts/:id", blogController.GetOne);
router.post("/posts", auth.authUser, blogController.Create);
router.patch("/posts/:id", auth.authUser, blogController.Update);
router.delete("/posts/:id", auth.authUser, blogController.Delete);

export default router;
