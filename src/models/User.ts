/* User model */

import prisma from '../lib/database';

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = async (name: string, email: string, passwordHash: string, profileSettings: object) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      profileSettings,
    },
  });
};