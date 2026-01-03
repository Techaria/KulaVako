export const trendingScore = (likes: number, createdAt: Date) => {
  const hours = (Date.now() - new Date(createdAt).getTime()) / 3600000;
  return likes / Math.max(hours, 1);
};
