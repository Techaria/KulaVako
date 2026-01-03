import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import videoRoutes from "./routes/video.routes";
import socialRoutes from "./routes/social.routes";
import { errorHandler } from "./utils/errorHandler";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/social", socialRoutes);

app.use(errorHandler);

export default app;
