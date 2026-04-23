import { Server } from "@repo/types";
import { serverApi } from "@/api/server.api";

export const serverService = {
  // TODO: Modifier la reception de la requete (a la base recevait string, maintenant reçoit objet)
  createServer: async (formData: FormData) => {
    return await serverApi.createServer(formData);
  },
  // createServer: async (name: string) => {
  //   return await serverApi.createServer(name);
  // },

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

  leaveServer: async (serverId: string) => {
    await serverApi.leaveServer(serverId);
  },

  banUserFromServer: async (
    userId: string,
    serverId: string,
    expireAt?: Date,
  ) => {
    await serverApi.banUserFromServer(userId, serverId, expireAt);
  },

  deleteServer: async (serverId: string) => {
    await serverApi.deleteServer(serverId);
  },
};
