import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import waifuRouter from "./interfaces/routes/waifuRoutes.js";
import { notFound, errorHandler } from "./middlewares.js";
import { env } from "./infrastructure/config/env.js";

const port = env.PORT || 3000;

const startApp = () => {
	const app = express();

	// Middleware
	app.use(morgan("dev"));
	app.use(helmet());
	app.use(cors());
	app.use(express.json());

	// Route
	app.use("/api/waifus/", waifuRouter);

	// Error handler
	app.use(notFound);
	app.use(errorHandler);

	const server = app.listen(port, () => {
		console.log(`🚀 Server running on http://localhost:${port}`);
	});

	server.on("error", (err) => {
		if ("code" in err && err.code === "EADDRINUSE") {
			console.error(
				`Port ${env.PORT} is already in use. Please choose another port or stop the process using it.`,
			);
		}
		console.error("Failed to start server:", err);
	});
};

export default startApp;
