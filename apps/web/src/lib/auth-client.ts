import { inferAdditionalFields, usernameClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { auth } from '../../../server/src/auth'

export const authClient = createAuthClient({
  baseURL: "http://localhost:3001", // The base URL of nest server
  plugins: [ 
    usernameClient(),
    inferAdditionalFields<typeof auth>()
  ] 
});
