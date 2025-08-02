import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const user1 = await prisma.user.create({
    data: {
      name: 'John Doe',
      email: 'john@example.com',
      passwordHash: 'hashedPassword',
      profileSettings: '{}'
    }
  });

  const video1 = await prisma.video.create({
    data: {
      userId: user1.id,
      title: 'Introduction to Async Video',
      url: 'https://loom.com/video1',
      createdAt: new Date()
    }
  });

  console.log('Seed data created');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });