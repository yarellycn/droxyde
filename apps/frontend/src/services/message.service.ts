import { messageApi } from "../../api/message.api";

export const messageService = {
  getPrivateMessages: async (receiverId: string) => {
    return await messageApi.getPrivateMessages(receiverId);
  },
};
