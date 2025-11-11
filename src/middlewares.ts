import type { NextFunction, Request, Response } from "express";
import type { ErrorResponse } from "./types/response.js";
import { env } from "./infrastructure/config/env.js";

interface HttpError extends Error {
	httpCode?: number;
	statusCode?: number;
}

// Middleware to handle invalid routes
export function notFound(req: Request, res: Response, next: NextFunction) {
	res.status(404);
	const error = new Error(`🔍 - Not Found - ${req.originalUrl}`);
	(error as HttpError).statusCode = 404;
	next(error);
}
// Middleware to catch all errors
export function errorHandler(
	err: HttpError,
	_req: Request,
	res: Response<ErrorResponse>,
	_next: NextFunction,
) {
	const errorStatusCode = err.httpCode || err.statusCode;
	const statusCode =
		errorStatusCode && errorStatusCode !== 200
			? errorStatusCode
			: res.statusCode !== 200
				? res.statusCode
				: 500;
	res.status(statusCode);
	res.json({
		message: err.message,
		stack: env.NODE_ENV === "production" ? "🥞" : err.stack,
	});
}
