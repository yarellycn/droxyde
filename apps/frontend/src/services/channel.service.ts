import { channelApi } from "../../api/channel.api";

export const channelService = {
  createChannel: async (serverId: string, name: string, type: boolean) => {
    return await channelApi.createChannel(serverId, name, type);
  },

  getChannelToServer: async (serverId: string) => {
    return await channelApi.getChannelToServer(serverId);
  },

  deleteChannel: async (channelId: string) => {
    return await channelApi.deleteChannel(channelId);
  },
};
