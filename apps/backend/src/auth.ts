// auth.ts
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { PrismaService } from './prisma/prisma.service';
import { username } from 'better-auth/plugins';

export const auth = betterAuth({
  database: prismaAdapter(new PrismaService(), {
    provider: 'postgresql',
  }),
  trustedOrigins: [process.env.FRONTEND_URL || 'http://localhost:5000'],
  emailAndPassword: {
    enabled: true,
  },
  user: {
    changeEmail: {
      enabled: true,
      updateEmailWithoutVerification: true,
    },
    additionalFields: {
      userIdentifier: {
        type: 'string',
        required: false,
        input: true,
      },
    },
  },
  plugins: [username()],
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:5001/api/auth",
  secret: process.env.BETTER_AUTH_SECRET,
});
