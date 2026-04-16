import { api } from "./axios";

export const userApi = {
  getUserByIdentifier: async (identifier: string) => {
    const response = await api.get(`/me/${encodeURIComponent(identifier)}`, {
      withCredentials: true,
    });
    return response.data;
  },

  getUserById: async (id: string) => {
    const response = await api.get(`/users/${id}`, {
      withCredentials: true,
    });
    return response.data;
  },
};
