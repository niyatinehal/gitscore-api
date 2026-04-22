import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { CompanyUser, CompanyUserRole } from "../models/CompanyUser";

export interface CompanyAuthRequest extends Request {
  companyUserId?: string;
  companyId?: string;
  companyRole?: CompanyUserRole;
}

export function generateCompanyToken(
  companyUserId: string,
  companyId: string,
  role: CompanyUserRole
): string {
  return jwt.sign(
    { actor: "company", companyUserId, companyId, role },
    env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export async function companyAuthMiddleware(
  req: CompanyAuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ error: "No token provided" });
    return;
  }

  try {
    const decoded = jwt.verify(header.split(" ")[1], env.JWT_SECRET) as {
      actor?: string;
      companyUserId?: string;
      companyId?: string;
      role?: CompanyUserRole;
    };

    if (decoded.actor !== "company" || !decoded.companyUserId) {
      res.status(403).json({ error: "Company token required" });
      return;
    }

    const user = await CompanyUser.findById(decoded.companyUserId);
    if (!user || !user.isActive) {
      res.status(401).json({ error: "Account not active" });
      return;
    }

    req.companyUserId = decoded.companyUserId;
    req.companyId = String(user.companyId);
    req.companyRole = user.role;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

export function requireCompanyRole(...roles: CompanyUserRole[]) {
  return (req: CompanyAuthRequest, res: Response, next: NextFunction): void => {
    if (!req.companyRole || !roles.includes(req.companyRole)) {
      res.status(403).json({ error: "Insufficient permissions" });
      return;
    }
    next();
  };
}
