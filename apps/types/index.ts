export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
  userIdentifier?: string | null;
  image?: string | null;
  username?: string | null;
  displayUsername?: string | null;
}

export interface Friend {
  id: string;
  accept: boolean;
  senderId: string;
  userId: string;
  sender: User;
  receiver: User;
}

export interface Server {
  id: string;
  name: string;
  avatar?: string | null;
  channels?: Channel[];
  categories?: Category[];
  users?: User[];
  roles?: Role[];
}

export interface Category {
  id: string;
  idServer: string;
  name: string;
  channels?: Channel[];
}

export interface Channel {
  id: string;
  idServer: string;
  name: string;
  type: boolean;
  messages?: Message[];
}

export interface Message {
  id: string;
  userId: string;
  idChannel: string;
  message: string;
  createdAt: string | Date;
  user?: User;
  name?: string; // Utilisé dans certains contextes (ex: PrivateMessage)
}

export interface Role {
  id: string;
  role: string;
  name: string;
  idServer: string;
  userId: String;
}

export interface PrivateMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  name: string;
  createdAt: string | Date;
}

export interface SocketNotifyMessage {
  flag: string;
  room: string;
  data?: unknown;
}

export interface SocketChatMessage {
  data: PrivateMessage | Message;
  room: string;
}

export interface UserKick {
  flag: "user_kick";
  data: {
    id: string;
    url: string;
  };
}

export interface UserPrivateMessage {
  flag: "user_private_message";
  data: PrivateMessage;
}

export interface ChannelMessage {
  flag:
      | "room_server_channel_create"
      | "room_server_channel_delete"
  room?: string;
  data: Channel;
}

export interface UserMessage {
  flag: "room_message";
  room?: string;
  data: Message;
}

export interface UserRole {
  flag: "room_server_update_list";
  room?: string;
  data: {
    role: Record<string, Role[]>;
    userId: string;
  };
}

export type SocketUserType =
  | UserKick
  | UserPrivateMessage
  | {flag: "user_send_notify" | "user_accept_notify", room?: string};

export type SocketServerType = 
  | ChannelMessage
  | UserRole;

export type SocketChannelType = | UserMessage;

export type SocketMsgType = 
  | SocketUserType
  | SocketServerType
  | SocketChannelType;

export interface UserContextType {
  privateMessage: PrivateMessage[];
  setPrivateMessage: React.Dispatch<React.SetStateAction<PrivateMessage[]>>;
  countNotify: number;
  setCountNotify: React.Dispatch<React.SetStateAction<number>>;
  friend: Friend[];
  setFriend: React.Dispatch<React.SetStateAction<Friend[]>>;
  serverList: Server[];
  setServerList: React.Dispatch<React.SetStateAction<Server[]>>;
}

export interface ServerContextType {
  roomChannel: string;
  setRoomChannel: React.Dispatch<React.SetStateAction<string>>;
  channelList: Channel[];
  setChannelList: React.Dispatch<React.SetStateAction<Channel[]>>;
  roomServer: string;
  setRoomServer: React.Dispatch<React.SetStateAction<string>>;
  message: Message[];
  setMessage: React.Dispatch<React.SetStateAction<Message[]>>;
  userServer: Record<string, Role[]>;
  setUserServer: React.Dispatch<React.SetStateAction<Record<string, Role[]>>>;
}