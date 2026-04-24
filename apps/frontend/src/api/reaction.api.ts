import { api } from "./axios";

export const reactionApi = {
  addReaction: async (messageId: string, emoji: string) => {
    const response = await api.post(
      `/messages/${messageId}/reactions/${encodeURIComponent(emoji)}`,
      {},
      { withCredentials: true },
    );
    return response.data;
  },

  removeReaction: async (messageId: string, emoji: string) => {
    await api.delete(
      `/messages/${messageId}/reactions/${encodeURIComponent(emoji)}`,
      { withCredentials: true },
    );
  },

  getReactions: async (messageId: string) => {
    const response = await api.get(`/messages/${messageId}/reactions`, {
      withCredentials: true,
    });
    return response.data;
  },
};
