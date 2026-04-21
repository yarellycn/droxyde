import { Server } from "@repo/types";
import { serverApi } from "../../api/server.api";

export const serverService = {
  createServer: async (name: string) => {
    return await serverApi.createServer(name);
  },

  getLastUserServer: async () => {
    return await serverApi.getLastUserServer();
  },

  getUserServers: async () => {
    return await serverApi.getUserServers();
  },

  getUsersFromServer: async (serverId: string) => {
    return await serverApi.getUsersFromServer(serverId);
  },

  getServers: async () => {
    return await serverApi.getServers();
  },

  getServer: async (serverId: string) => {
    return await serverApi.getServer(serverId);
  },

  updateServerData: async (serverId: string, data: Partial<Server>) => {
    await serverApi.updateServerData(serverId, data);
  },

  deleteServer: async (serverId: string) => {
    await serverApi.deleteServer(serverId);
  },
};
