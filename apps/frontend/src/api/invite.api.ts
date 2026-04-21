import { api } from "./axios";

export const inviteApi = {
  copyLink: async (serverId: string) => {
    const response = await api.get(`/invite/${serverId}`, {
      withCredentials: true,
    });
    return response.data;
  },
};
