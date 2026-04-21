import { messageApi } from "../../api/message.api";

export const messageService = {
  sendPrivateMessage: async (
    receiverId: string,
    message: string,
    name: string,
  ) => {
    return await messageApi.sendPrivateMessage(receiverId, message, name);
  },

  sendChannelMessage: async (
    channelId: string,
    message: string,
    name: string,
  ) => {
    return await messageApi.sendChannelMessage(channelId, message, name);
  },

  getPrivateMessages: async (receiverId: string) => {
    return await messageApi.getPrivateMessages(receiverId);
  },

  getChannelMessages: async (channelId: string) => {
    return await messageApi.getChannelMessages(channelId);
  },

  deleteChannelMessages: async (messageId: string) => {
    return await messageApi.deleteChannelMessages(messageId);
  },

  deletePrivateMessages: async (messageId: string) => {
    return await messageApi.deletePrivateMessages(messageId);
  },
};
