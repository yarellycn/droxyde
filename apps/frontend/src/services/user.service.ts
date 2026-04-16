import { userApi } from "../../api/user.api";

export const userService = {
  getUserByIdentifier: async (identifier: string) => {
    return await userApi.getUserByIdentifier(identifier);
  },

  getUserById: async (id: string) => {
    return await userApi.getUserById(id);
  },
};
