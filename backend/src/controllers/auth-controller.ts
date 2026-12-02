import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model";
import { AuthRequest } from "../middleware/auth";

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, email, password } = req.body ?? {};

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ error: { message: "name, email and password are required" } });
    }

    if (typeof password !== "string" || password.length < 6) {
      return res
        .status(400)
        .json({ error: { message: "Password must be at least 6 characters" } });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res
        .status(409)
        .json({ error: { message: "Email is already registered" } });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
    });

    res.status(201).json(user);
  } catch (err: any) {
    if (err?.code === 11000) {
      return res
        .status(409)
        .json({ error: { message: "Email is already registered" } });
    }
    if (err?.name === "ValidationError") {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body ?? {};

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: { message: "email and password are required" } });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res
        .status(401)
        .json({ error: { message: "Invalid email or password" } });
    }

    const isMatch = await bcrypt.compare(String(password), user.passwordHash);
    if (!isMatch) {
      return res
        .status(401)
        .json({ error: { message: "Invalid email or password" } });
    }

    const expiresIn = (process.env.JWT_EXPIRES_IN ||
      "1h") as jwt.SignOptions["expiresIn"];

    const token = jwt.sign(
      { sub: user._id.toString() },
      process.env.JWT_SECRET as string,
      { expiresIn }
    );

    res.status(200).json({ token, user });
  } catch (err) {
    next(err);
  }
}

export async function me(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res
        .status(401)
        .json({ error: { message: "Authentication required" } });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ error: { message: "User not found" } });
    }

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}