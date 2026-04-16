import { api } from "./axios";

export const messageApi = {
  getPrivateMessages: async (receiverId: string) => {
    const response = await api.get(`/messages/private/${receiverId}`, {
      withCredentials: true,
    });
    return response.data;
  },
};
