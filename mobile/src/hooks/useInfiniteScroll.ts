export const useInfiniteScroll = (fetchMore: () => void) => {
    return {
      onEndReached: fetchMore,
      onEndReachedThreshold: 0.7,
    };
  };
  