import { Router } from "express";
import { uploadVideo, getTrendingVideos } from "../controllers/video.controller";
import { upload } from "../middleware/upload.middleware";
import { authGuard } from "../middleware/auth.middleware";

const router = Router();

router.post("/upload", authGuard, upload.single("video"), uploadVideo);
router.get("/trending", getTrendingVideos); // Public endpoint

export default router;
