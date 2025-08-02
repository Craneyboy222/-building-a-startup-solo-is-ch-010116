import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
  await prisma.user.createMany({
    data: [
      { name: 'John Doe', email: 'john.doe@example.com', passwordHash: 'hashedpassword123' },
      { name: 'Jane Smith', email: 'jane.smith@example.com', passwordHash: 'hashedpassword456' }
    ],
    skipDuplicates: true
  });
}