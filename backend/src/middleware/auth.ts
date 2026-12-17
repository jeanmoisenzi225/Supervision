import type { RequestHandler } from "express";
import { timingSafeEqual } from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export interface AuthPayload {
  sub: string;
  email: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      admin?: AuthPayload;
    }
  }
}

export function signToken(payload: AuthPayload): string {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn } as jwt.SignOptions);
}

export const requireAdmin: RequestHandler = (req, res, next) => {
  if (req.admin?.sub === "lecture-seule") return next(); // jeton de lecture seule déjà vérifié (readTokenAccess)
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  try {
    req.admin = jwt.verify(token, env.jwtSecret) as AuthPayload;
    next();
  } catch {
    res.status(401).json({ error: "Session expirée, reconnecte-toi" });
  }
};

const READ_PATH = /^\/api\/apps\/[\w-]+\/qualite\/[\w-]+$/;
const sameToken = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/**
 * Jeton de lecture seule (v0.55.0), examiné avant les routeurs qui exigent la connexion : s'il correspond ET que la
 * requête est un GET /api/apps/:clé/qualite/:rapport, la requête passe comme une connexion normale ; sinon rien ne change.
 */
export const readTokenAccess: RequestHandler = (req, _res, next) => {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const path = (req.originalUrl ?? "").split("?")[0];
  if (env.readToken && token && req.method === "GET" && READ_PATH.test(path) && sameToken(token, env.readToken)) {
    req.admin = { sub: "lecture-seule", email: "lecture-seule" };
  }
  next();
};
