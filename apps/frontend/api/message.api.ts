import { api } from "./axios";

export const messageApi = {
  sendPrivateMessage: async (
    receiverId: string,
    message: string,
    name: string,
  ) => {
    const response = await api.post(
      `/messages/private/${receiverId}`,
      { message, name },
      {
        withCredentials: true,
      },
    );
    return response.data;
  },

  sendChannelMessage: async (
    channelId: string,
    message: string,
    name: string,
  ) => {
    const response = await api.post(
      `/channels/${channelId}/messages`,
      { message, name },
      {
        withCredentials: true,
      },
    );
    return response.data;
  },

  getPrivateMessages: async (receiverId: string) => {
    const response = await api.get(`/messages/private/${receiverId}`, {
      withCredentials: true,
    });
    return response.data;
  },

  getChannelMessages: async (channelId: string) => {
    const response = await api.get(`/channels/${channelId}/messages`, {
      withCredentials: true,
    });
    return response.data;
  },
};
