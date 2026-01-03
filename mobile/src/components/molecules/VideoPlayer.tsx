import { Video } from "expo-video";
import React, { useEffect, useRef } from "react";

const VideoPlayer = ({ video }: { video: { videoUrl: string } }) => {
  const videoRef = useRef<any>(null);

  useEffect(() => {
    // expo-video exposes similar async control methods
    videoRef.current?.playAsync?.();
    return () => {
      videoRef.current?.pauseAsync?.();
    };
  }, [video]);

  return (
    <Video
      ref={videoRef}
      source={{ uri: video.videoUrl }}
      style={{ flex: 1 }}
      resizeMode="cover"
      isLooping
      shouldPlay
    />
  );
};

export default React.memo(VideoPlayer);
