import redis from "../config/redisConnection";

export const generateCacheKey = (query: any) => {
  return `search:${JSON.stringify(query)}`;
};


export const getCache = async (key: string) => {
  if (!redis) return null;

  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

export const setCache = async (key: string, value: any, ttlSeconds = 300) => {
  if (!redis) return;

  await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
};


//function to clear after create/update/delete property
export const clearCacheByPattern = async (pattern: string) => {
  if (!redis) return;

  const keys = await redis.keys(pattern);
  if (keys.length > 0) {
    await redis.del(keys);
  }
};