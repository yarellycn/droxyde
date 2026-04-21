import { api } from "@/api/axios";

export const serverApi = {
  createServer: async (name: string) => {
    await api.post("/servers", { name }, { withCredentials: true });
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
};
