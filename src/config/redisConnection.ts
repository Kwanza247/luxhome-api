import Redis from "ioredis";
const redis = new Redis({
    host: "127.0.0.1",
    port: 6379
})

redis.on("connect", () => {
    console.log("redis connected")
});

redis.on("error", (err: any) => {
    console.error("error connecting to redis", err)
})

export default redis;