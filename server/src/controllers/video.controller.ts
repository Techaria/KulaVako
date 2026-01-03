import { Request, Response } from "express";
import Video from "../models/Video";
import { trendingScore } from "../services/recommendation.service";

// Upload endpoint
export const uploadVideo = async (
  req: Request & { file?: Express.Multer.File; user?: any },
  res: Response
) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { title, description } = req.body;

    const created = await Video.create({
      user: req.user?.id,
      videoUrl: req.file.path,
      thumbnailUrl: "",
      title: title || "",
      description: description || "",
    });

    console.log("Video uploaded:", { id: created._id, title, user: req.user?.id });
    res.status(201).json(created);
  } catch (err: any) {
    console.error("Upload error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getTrendingVideos = async (req: Request, res: Response) => {
  try {
    const videos = await Video.find().populate("user", "firstName lastName username").lean();

    // Add trending score
    const sorted = videos
      .map((v) => ({ ...v, score: trendingScore(v.likes, v.createdAt) }))
      .sort((a, b) => b.score - a.score);

    console.log(`Fetched ${sorted.length} videos`);
    res.json(sorted);
  } catch (err: any) {
    console.error("Fetch videos error:", err);
    res.status(500).json({ message: err.message });
  }
};
