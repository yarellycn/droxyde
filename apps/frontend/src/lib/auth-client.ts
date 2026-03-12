import { inferAdditionalFields, usernameClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { auth } from '../../../backend/src/auth'

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001", // The base URL of nest server
  basePath: "/api/auth",
  plugins: [
    usernameClient(),
    inferAdditionalFields<typeof auth>()
  ]
});
