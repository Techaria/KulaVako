import Video from "../models/Video";
import { io } from "../server";
import { Request, Response } from "express";

export const likeVideo = async (req: Request, res: Response) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });
  video.likes++;
  await video.save();
  io.emit("like", video);
  res.json(video);
};
