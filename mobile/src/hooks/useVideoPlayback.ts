import { Video } from "expo-video";
import React, { useEffect } from "react";

export const useVideoPlayback = (
  ref: React.RefObject<Video | null>,
  active: boolean
) => {
  useEffect(() => {
    if (active && ref.current) {
      ref.current.playAsync?.();
    } else if (ref.current) {
      ref.current.pauseAsync?.();
    }
  }, [active, ref]);
};
