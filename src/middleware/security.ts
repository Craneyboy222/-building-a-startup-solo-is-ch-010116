import helmet from 'helmet';
import { Request, Response, NextFunction } from 'express';

export const securityMiddleware = [
  helmet(),
  (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Powered-By', 'SecureApp');
    next();
  }
];