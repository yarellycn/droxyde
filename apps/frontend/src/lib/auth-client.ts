import { inferAdditionalFields, usernameClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { auth } from '../../../backend/src/auth'

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL.replace('/api', '') : "http://localhost:5001",
  basePath: "/api/auth",
  plugins: [
    usernameClient(),
    inferAdditionalFields<typeof auth>()
  ]
});
