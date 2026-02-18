// auth.ts
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { PrismaService } from './prisma/prisma.service';
import { username } from "better-auth/plugins"

export const auth = betterAuth({
  database: prismaAdapter(new PrismaService(), {
    provider: 'postgresql',
  }),
  trustedOrigins:[process.env.BETTER_AUTH_URL || "http://localhost:3000"],
  emailAndPassword: { 
    enabled: true, 
  }, 
  user: {
    changeEmail: {
        enabled: true,
        updateEmailWithoutVerification: true
    },
    additionalFields: {
      userIdentifier: {
        type: "string",
        required: false,
        input: true,
      }
    }
  },
  plugins: [ 
    username() 
  ],
  // advanced: {
  //   cookiePrefix: 'droxyde',
  // },
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET || "1e6eac52-fb63-41d6-a6e4-bd0d522749cd",
});
