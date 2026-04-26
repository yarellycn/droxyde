import { reputationApi } from "../api/reputation.api";

export const reputationService = {
  vote: async (toUserId: string, value: number) => {
    return await reputationApi.vote(toUserId, value);
  },

  getReputation: async (userId: string) => {
    return await reputationApi.getReputation(userId);
  },

  getMyVote: async (toUserId: string) => {
    return await reputationApi.getMyVote(toUserId);
  },
};
