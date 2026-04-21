import { Server } from "@repo/types";
import { api } from "@/api/axios";

export const serverApi = {
  createServer: async (name: string) => {
    const response = await api.post(
      "/servers",
      { name },
      { withCredentials: true },
    );
    return response.data;
  },

  getUserServers: async () => {
    const response = await api.get("/servers", { withCredentials: true });
    return response.data;
  },

  getUsersFromServer: async (serverId: string) => {
    const response = await api.get(`/servers/${serverId}/users`, {
      withCredentials: true,
    });
    return response.data;
  },

  getLastUserServer: async () => {
    const response = await api.get("/servers/last", { withCredentials: true });
    return response.data;
  },

  getServers: async () => {
    const response = await api.get("/servers/all", { withCredentials: true });
    return response.data;
  },

  getServer: async (serverId: string) => {
    const response = await api.get(`/server/${serverId}`, {
      withCredentials: true,
    });
    return response.data;
  },

  updateServerData: async (serverId: string, data: Partial<Server>) => {
    await api.patch(`/servers/${serverId}`, data, { withCredentials: true });
  },

  deleteServer: async (serverId: string) => {
    await api.delete(`/servers/${serverId}`, { withCredentials: true });
  },
};
