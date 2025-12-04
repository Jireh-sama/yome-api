import startApp from "./app.js";
import { connectToRedisClient } from "./infrastructure/redis/client.js";

const main = async () => {
	try {
		await connectToRedisClient();
		startApp();
	} catch (error) {
		console.error("❌ App failed to start: ", error);
		process.exit(1);
	}
};

main();
