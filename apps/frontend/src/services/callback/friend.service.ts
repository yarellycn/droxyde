import { friendApi } from "../../api/friend.api";

export const friendService = {
  getFriend: async () => {
    return await friendApi.getFriend();
  },

  sendFriendRequest: async (identifier: string) => {
    await friendApi.sendFriendRequest(identifier);
  },

  getWaitingFriendRequest: async () => {
    return await friendApi.getWaitingFriendRequest();
  },

  getPendingFriendRequest: async () => {
    return await friendApi.getPendingFriendRequest();
  },

  acceptFriendRequest: async (senderId: string) => {
    await friendApi.acceptFriendRequest(senderId);
  },

  declineFriendRequest: async (senderId: string) => {
    await friendApi.declineFriendRequest(senderId);
  },

  removeFriend: async (senderId: string) => {
    await friendApi.removeFriend(senderId);
  },
};
