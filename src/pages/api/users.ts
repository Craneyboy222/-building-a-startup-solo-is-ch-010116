import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

const secret = process.env.JWT_SECRET;

function authenticateToken(req: NextApiRequest, res: NextApiResponse, next: Function) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  jwt.verify(token, secret, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: 'Forbidden' });
    req.user = user;
    next();
  });
}

async function getUserProfile(req: NextApiRequest, res: NextApiResponse) {
  authenticateToken(req, res, async () => {
    try {
      const user = await prisma.users.findUnique({
        where: { id: req.user.userId },
        select: { id: true, name: true, email: true, profileSettings: true },
      });

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.status(200).json(user);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });
}

async function updateUserProfile(req: NextApiRequest, res: NextApiResponse) {
  authenticateToken(req, res, async () => {
    const { name, profileSettings } = req.body;

    try {
      const updatedUser = await prisma.users.update({
        where: { id: req.user.userId },
        data: { name, profileSettings },
      });

      res.status(200).json(updatedUser);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    return getUserProfile(req, res);
  } else if (req.method === 'PUT') {
    return updateUserProfile(req, res);
  } else {
    return res.status(405).json({ error: 'Method not allowed' });
  }
}