import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../dist/generated/prisma/client.js';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || '' }),
});

const mode = process.argv[2] || 'ping';
try {
  if (mode === 'seed-check') {
    const count = await prisma.tenant.count();
    process.exitCode = count > 0 ? 0 : 1;
  } else {
    await prisma.$queryRaw`SELECT 1`;
  }
} finally {
  await prisma.$disconnect().catch(() => {});
}
