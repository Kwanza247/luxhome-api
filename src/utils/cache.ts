import redis from "../config/redisConnection";
export const generateCacheKey = (query: any) => {
    return `search: ${JSON.stringify(query)}`;
};

export const getCache = async (key:any) => {
    const data = await redis.get(key);
    return data? JSON.parse(data) : null;
};

export const setCache = async (key: string, value:any) => {
    await redis.set(key, JSON.stringify(value), "EX", 60 * 5);
};
