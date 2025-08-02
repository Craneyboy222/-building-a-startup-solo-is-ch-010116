import { Request, Response, NextFunction } from 'express';
import { cacheGet, cacheSet } from '../services/cache';

const cacheMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const key = req.originalUrl;
  cacheGet(key).then((cachedResponse) => {
    if (cachedResponse) {
      res.json(cachedResponse);
    } else {
      res.sendResponse = res.json;
      res.json = (body) => {
        cacheSet(key, body, 60); // Cache for 1 minute
        res.sendResponse(body);
      };
      next();
    }
  });
};

export default cacheMiddleware;