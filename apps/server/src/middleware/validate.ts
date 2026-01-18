import type { Request, Response, NextFunction } from "express";
import { type ZodTypeAny, ZodError } from "zod";
import { ValidationError } from "../lib/errors";

type ValidateTarget = "body" | "query" | "params";

export function validate(schema: ZodTypeAny, target: ValidateTarget = "body") {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      const data = schema.parse(req[target]);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (req as any)[target] = data;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const details = error.errors.map((e) => ({
          field: e.path.join("."),
          message: e.message,
        }));
        next(new ValidationError(details));
      } else {
        next(error);
      }
    }
  };
}

export function validateBody(schema: ZodTypeAny) {
  return validate(schema, "body");
}

export function validateQuery(schema: ZodTypeAny) {
  return validate(schema, "query");
}

export function validateParams(schema: ZodTypeAny) {
  return validate(schema, "params");
}
