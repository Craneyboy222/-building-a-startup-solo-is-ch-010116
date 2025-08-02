import { Request, Response, NextFunction } from 'express';

const rolesPermissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read']
};

export const authorizeRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role;
    if (!rolesPermissions[userRole] || !rolesPermissions[userRole].includes(role)) {
      return res.sendStatus(403);
    }
    next();
  };
};