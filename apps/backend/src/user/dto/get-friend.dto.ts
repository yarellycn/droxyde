export class GetFriendDto {
  friends: {
    accept: boolean;
    sender: { id: string; name: string };
  }[];
}
