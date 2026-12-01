import { defineConfig } from 'prisma/config';

// Prisma 7 no longer reads the connection URL from schema.prisma.
// Relative SQLite paths resolve from the project root.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env.DATABASE_URL ?? 'file:./prisma/dev.db',
  },
});
