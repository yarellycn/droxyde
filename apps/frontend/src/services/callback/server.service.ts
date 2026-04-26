import { Role, Server } from "@repo/types";
import { serverApi } from "@/api/server.api";

export const serverService = {
  // TODO: Modifier la reception de la requete (a la base recevait string, maintenant reçoit objet)
  createServer: async (formData: FormData) => {
    return await serverApi.createServer(formData);
  },

  createRole: async (serverId: string, name: string) => {
    return await serverApi.createRole(serverId, name);
  },

  addUserToRole: async (roleId: string, userId: string) => {
    return await serverApi.addUserToRole(roleId, userId);
  },

  removeUserToRole: async (roleId: string, userId: string) => {
    return await serverApi.removeUserToRole(roleId, userId);
  },

  getRoleFromServer: async (serverId: string) => {
    return await serverApi.getRoleFromServer(serverId);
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

  updateRoleData: async (roleId: string, data: Partial<Role>) => {
    await serverApi.updateRoleData(roleId, data);
  },

  joinServer: async (serverId: string) => {
    await serverApi.joinServer(serverId);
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

  deleteRole: async (roleId: string) => {
    await serverApi.deleteRole(roleId);
  },

  deleteServer: async (serverId: string) => {
    await serverApi.deleteServer(serverId);
  },
};
