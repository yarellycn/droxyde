import { reactionApi } from "../api/reaction.api";

export const reactionService = {
  addReaction: async (messageId: string, emoji: string) => {
    return await reactionApi.addReaction(messageId, emoji);
  },

  removeReaction: async (messageId: string, emoji: string) => {
    await reactionApi.removeReaction(messageId, emoji);
  },

  getReactions: async (messageId: string) => {
    return await reactionApi.getReactions(messageId);
  },
  addPrivateReaction: async (messageId: string, emoji: string) => {
    return await reactionApi.addPrivateReaction(messageId, emoji);
  },

  removePrivateReaction: async (messageId: string, emoji: string) => {
    await reactionApi.removePrivateReaction(messageId, emoji);
  },

  getPrivateReactions: async (messageId: string) => {
    return await reactionApi.getPrivateReactions(messageId);
  },
};
