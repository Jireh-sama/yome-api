import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import waifuRouter from "./interfaces/routes/waifuRoutes.js";

import * as middlewares from "./middlewares.js";

const app = express();

app.use(morgan("dev"));
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes here
app.use("/api/waifus/", waifuRouter);

// Middleware last
app.use(middlewares.notFound);
app.use(middlewares.errorHandler);

export default app;
