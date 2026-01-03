import ffmpeg from "fluent-ffmpeg";
import path from "path";

export const processVideo = (filePath: string) => {
  const outputVideo = filePath.replace(".mp4", "_processed.mp4");
  const thumbnail = filePath.replace(".mp4", ".jpg");

  return new Promise<{ video: string; thumbnail: string }>((resolve, reject) => {
    ffmpeg(filePath)
      .outputOptions([
        "-preset fast",
        "-movflags faststart",
        "-vf scale=720:-2",
      ])
      .save(outputVideo)
      .on("end", () => {
        ffmpeg(filePath)
          .screenshots({
            timestamps: ["50%"],
            filename: path.basename(thumbnail),
            folder: path.dirname(thumbnail),
            size: "320x?",
          })
          .on("end", () => {
            resolve({ video: outputVideo, thumbnail });
          });
      })
      .on("error", reject);
  });
};
