import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: {
    id: string;
  };
}

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ error: { message: "Authentication required" } });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res
      .status(401)
      .json({ error: { message: "Authentication required" } });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as jwt.JwtPayload;

    if (!decoded || typeof decoded.sub !== "string") {
      return res
        .status(401)
        .json({ error: { message: "Invalid token payload" } });
    }

    req.user = { id: decoded.sub };
    next();
  } catch {
    return res
      .status(401)
      .json({ error: { message: "Invalid or expired token" } });
  }
}