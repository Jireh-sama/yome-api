import { createClient } from "redis";

const redisClient = createClient();

redisClient.on("error", (err) => console.error("Redis error: ", err));

const connectToRedisClient = async () => {
	await redisClient.connect();
	console.log("✅ Successfully connected to Redis Client");
};

export { connectToRedisClient, redisClient };
