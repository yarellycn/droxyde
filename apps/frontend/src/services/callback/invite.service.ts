import { inviteApi } from "../../api/invite.api";

export const inviteService = {
  copyLink: async (serverId: string) => {
    return await inviteApi.copyLink(serverId);
  },

  inviteResolve: async (token: string) => {
    return await inviteApi.inviteResolve(token);
  },
};
