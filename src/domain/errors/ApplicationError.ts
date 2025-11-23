class ApplicationError extends Error {
	public httpCode: number;
	constructor(message: string, httpCode: number) {
		super(message);
		this.name = this.constructor.name;
		this.httpCode = httpCode;
	}
}

// Specific error for resource not found
export class NotFoundError extends ApplicationError {
	constructor(message: string = "Resource not found") {
		super(message, 404);
	}
}

// Specific error for invalid input format
export class InvalidInputError extends ApplicationError {
	constructor(message: string = "Invalid input format.") {
		super(message, 400);
	}
}

export class CreationFailedError extends ApplicationError {
	constructor(message: string = "Failed to create resource") {
		super(message, 500);
	}
}
