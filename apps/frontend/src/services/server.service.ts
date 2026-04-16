import { serverApi } from "../../api/server.api";

export const serverService = {
  createServer: async (name: string) => {
    await serverApi.createServer(name);
  },

  getLastUserServer: async () => {
    return await serverApi.getLastUserServer();
  },

  getUserServers: async () => {
    return await serverApi.getUserServers();
  },

  getServers: async () => {
    return await serverApi.getServers();
  },
};
