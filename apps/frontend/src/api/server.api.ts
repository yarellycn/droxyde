import { Role, Server } from "@repo/types";
import { api } from "@/api/axios";

export const serverApi = {
  createServer: async (formData: FormData) => {
    const response = await api.post("/servers", formData, {
      withCredentials: true,
    });
    return response.data;
  },

  createRole: async (serverId: string, name: string) => {
    const response = await api.post(
      `/role/${serverId}`,
      { name },
      {
        withCredentials: true,
      },
    );
    return response.data;
  },

  addUserToRole: async (roleId: string, userId: string) => {
    const response = await api.patch(
      `/role/add/${roleId}`,
      { userId },
      {
        withCredentials: true,
      },
    );
    return response.data;
  },

  removeUserToRole: async (roleId: string, userId: string) => {
    const response = await api.patch(
      `/role/remove/${roleId}`,
      { userId },
      {
        withCredentials: true,
      },
    );
    return response.data;
  },

  getRoleFromServer: async (serverId: string) => {
    const response = await api.get(`/role/${serverId}`, {
      withCredentials: true,
    });
    return response.data;
  },

  getUsersFromServer: async (serverId: string) => {
    const response = await api.get(`/users/role/${serverId}`, {
      withCredentials: true,
    });
    return response.data;
  },

  getUserServers: async () => {
    const response = await api.get("/servers", { withCredentials: true });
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

  updateRoleData: async (roleId: string, data: Partial<Role>) => {
    await api.patch(`/role/update/${roleId}`, data, { withCredentials: true });
  },

  joinServer: async (serverId: string) => {
    await api.post(`/servers/${serverId}/join`, {}, { withCredentials: true });
  },

  leaveServer: async (serverId: string) => {
    await api.post(`/servers/${serverId}/leave`, {}, { withCredentials: true });
  },

  banUserFromServer: async (
    userId: string,
    serverId: string,
    expireAt?: Date,
  ) => {
    await api.post(
      `/ban/${serverId}/${userId}`,
      { expireAt },
      { withCredentials: true },
    );
  },

  deleteRole: async (roleId: string) => {
    await api.delete(`/role/${roleId}`, { withCredentials: true });
  },

  deleteServer: async (serverId: string) => {
    await api.delete(`/servers/${serverId}`, { withCredentials: true });
  },
};
