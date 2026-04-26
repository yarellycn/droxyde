import { api } from "./axios";

export const reputationApi = {
  vote: async (toUserId: string, value: number) => {
    const response = await api.post(
      `/reputation/${toUserId}`,
      { value },
      { withCredentials: true },
    );
    return response.data;
  },

  getReputation: async (userId: string) => {
    const response = await api.get(`/reputation/${userId}`, {
      withCredentials: true,
    });
    return response.data;
  },

  getMyVote: async (toUserId: string) => {
    const response = await api.get(`/reputation/${toUserId}/my-vote`, {
      withCredentials: true,
    });
    return response.data;
  },
};
