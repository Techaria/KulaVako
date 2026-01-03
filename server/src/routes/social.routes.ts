import { Router } from "express";
import { likeVideo } from "../controllers/social.controller";

const router = Router();
router.post("/like/:id", likeVideo);
export default router;
