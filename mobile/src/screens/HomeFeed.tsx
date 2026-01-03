import React, { useCallback, useRef } from "react";
import { View, Dimensions, FlatList } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchTrendingVideos } from "../services/api";
import VideoPlayer from "../components/molecules/VideoPlayer";

const { height } = Dimensions.get("window");

const HomeFeed = () => {
  const viewableItems = useRef<any[]>([]);

  const { data: videos, isLoading } = useQuery({
    queryKey: ["videos"],
    queryFn: fetchTrendingVideos,
  });

  const onViewableItemsChanged = useCallback(({ viewableItems: items }) => {
    viewableItems.current = items;
  }, []);

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 80,
  };

  const renderItem = useCallback(
    ({ item }) => (
      <View style={{ height }}>
        <VideoPlayer video={item} />
      </View>
    ),
    []
  );

  if (isLoading) return null;

  return (
    <FlatList
      data={videos}
      renderItem={renderItem}
      keyExtractor={(item) => item._id}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      viewabilityConfig={viewabilityConfig}
      onViewableItemsChanged={onViewableItemsChanged}
      windowSize={3}
      maxToRenderPerBatch={2}
      removeClippedSubviews
    />
  );
};

export default React.memo(HomeFeed);
