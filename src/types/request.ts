import type { Request } from "express";
import type { ParamsDictionary } from "express-serve-static-core";

export interface TypedRequest<
	P extends ParamsDictionary = ParamsDictionary,
	B = unknown,
> extends Request {
	params: P;
	body: B;
}
