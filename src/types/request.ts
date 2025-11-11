import type { Request } from "express";
import type { ParamsDictionary } from "express-serve-static-core";

export interface TypedBodyRequest<T> extends Request {
	body: T;
}

export interface TypedParamsRequest<P extends ParamsDictionary>
	extends Request {
	params: P;
}
