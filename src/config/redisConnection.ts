// import Redis from "ioredis";
// const redis = new Redis({
//   host: "127.0.0.1",
//   port: 6379,
// });

// redis.on("connect", () => {
//   console.log("redis connected");
// });

// redis.on("error", (err: any) => {
//   console.error("error connecting to redis", err);
// });

// export default redis;

import Redis from "ioredis";

let redis: any;

if (process.env.NODE_ENV === "production") {
  redis = new Redis({
    host: "127.0.0.1",
    port: 6379,
  });

  redis.on("connect", () => {
    console.log("redis connected");
  });

  redis.on("error", (err: any) => {
    console.error("error connecting to redis", err);
  });
} else {
  console.warn("⚠️ Redis disabled in development");
  redis = null;
}

export default redis;
