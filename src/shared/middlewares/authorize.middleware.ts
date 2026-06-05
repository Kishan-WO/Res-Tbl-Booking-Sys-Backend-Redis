import type { Request, Response, NextFunction } from "express";
import {
  ForbiddenException,
  NotFoundException,
} from "@/shared/utils/ApiError.js";
import { type UserRole } from "@/modules/user/user.constants.js";

const authorizeMiddleware = (roles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) return next(new NotFoundException("User Not Found"));

    if (!roles.includes(user.role)) {
      return next(
        new ForbiddenException(
          "You do not have permission to access this resource",
        ),
      );
    }

    return next();
  };
};

export default authorizeMiddleware;
