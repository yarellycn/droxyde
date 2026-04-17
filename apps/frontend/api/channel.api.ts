import { api } from "./axios";

export const channelApi = {
  createChannel: async (serverId: string, name: string, type: boolean) => {
    const response = await api.post(
      `/servers/${serverId}/channels`,
      { name, type: type },
      {
        withCredentials: true,
      },
    );
    return response.data;
  },

  getChannelToServer: async (serverId: string) => {
    const response = await api.get(`/servers/${serverId}/channels`, {
      withCredentials: true,
    });
    return response.data;
  },
};
