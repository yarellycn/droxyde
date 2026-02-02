// auth.ts
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { PrismaService } from './prisma/prisma.service'; // Import your existing Prisma service
import { PrismaClient } from './prisma/generated/client';
import { username } from "better-auth/plugins"

export const auth = betterAuth({
  database: prismaAdapter(new PrismaService(), {
    provider: 'postgresql',
  }),
  trustedOrigins:[process.env.BETTER_AUTH_URL || "http://localhost:3000"],
  emailAndPassword: { 
    enabled: true, 
  }, 
  plugins: [ 
        username() 
    ] 
  // advanced: {
  //   cookiePrefix: 'droxyde',
  // },
  // secret: process.env.BETTER_AUTH_SECRET,
  // baseURL: process.env.BETTER_AUTH_URL,
});
