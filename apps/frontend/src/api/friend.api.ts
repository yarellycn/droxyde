import { api } from "./axios";

export const friendApi = {
  sendFriendRequest: async (identifier: string) => {
    await api.post(
      "/users/send",
      { identifier: encodeURIComponent(identifier) },
      { withCredentials: true },
    );
  },

  getFriend: async () => {
    const response = await api.get("/users", { withCredentials: true });
    return response.data;
  },

  getWaitingFriendRequest: async () => {
    const response = await api.get("/users/waiting", { withCredentials: true });
    const filterResponse = response.data.filter(
      (friend: { accept: boolean }) => !friend.accept,
    );
    return filterResponse;
  },

  getPendingFriendRequest: async () => {
    const response = await api.get("/users/pending", { withCredentials: true });
    const filterResponse = response.data.filter(
      (friend: { accept: boolean }) => !friend.accept,
    );
    return filterResponse;
  },

  acceptFriendRequest: async (senderId: string) => {
    await api.post("/users/accept", { senderId }, { withCredentials: true });
  },

  declineFriendRequest: async (senderId: string) => {
    await api.delete(`/users/decline/${senderId}`, {
      withCredentials: true,
    });
  },

  removeFriend: async (friendId: string) => {
    await api.delete(`/users/remove/${friendId}`, {
      withCredentials: true,
    });
  },
};
