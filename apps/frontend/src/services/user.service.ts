import { userApi } from "../../api/user.api";

export const userService = {
  getCurrentUser: async () => {
    return await userApi.getCurrentUser();
  },

  getUserByIdentifier: async (identifier: string) => {
    return await userApi.getUserByIdentifier(identifier);
  },

  getUserById: async (id: string) => {
    return await userApi.getUserById(id);
  },
};
