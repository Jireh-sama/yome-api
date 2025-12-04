import { createClient } from "redis";

const redisClient = createClient();

redisClient.on("error", (err: Error & { code: string | number }) => {
	if (err.code && err.code === "ECONNREFUSED") {
		console.error("❌ Error Failed to connect to Redis Client");
	} else {
		console.error("Redis error: ", err);
	}
});

const connectToRedisClient = async () => {
	await redisClient.connect();
	console.log("✅ Successfully connected to Redis Client");
};

export { connectToRedisClient, redisClient };
