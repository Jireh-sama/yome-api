import startApp from "./app.js";
import redisClient from "./infrastructure/redis/client.js";

const main = async () => {
	try {
		await redisClient.connect();
		startApp();
	} catch (error) {
		console.error("❌ App failed to start: ", error);
		process.exit(1);
	}
};

main();
