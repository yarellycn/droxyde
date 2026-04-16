export type GetFriendWaitingDto = {
  accept: boolean;
  receiver: { id: string; name: string };
}[];

export type GetFriendPendingDto = {
  accept: boolean;
  sender: { id: string; name: string };
}[];

export type FriendWithUsers = {
  sender: { id: string; name: string };
  receiver: { id: string; name: string };
};
