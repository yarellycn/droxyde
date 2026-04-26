export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  userIdentifier: string | null;
  image: string | null;
  username: string | null;
  displayUsername: string | null;
  roles: Role[];
}

export interface Friend {
  id: string;
  accept: boolean;
  senderId: string;
  userId: string;
  sender: User;
  receiver: User;
  name: string;
}

export interface Server {
  flag: "role_toggle";
  id: string;
  serverName: string;
  imageUrl?: string | null;
  description?: string | null;
  channels?: Channel[];
  categories?: Category[];
  users?: User[];
  roles?: Role[];
  data?: any;
  owner: string;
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

type MessageType = "text" | "gif";

export interface Message {
  id: string;
  userId: string;
  idChannel: string;
  message: string;
  gifUrl: string;
  type: MessageType;
  createdAt: string | Date;
  user?: User;
  name: string;
}

export interface Role {
  id: string;
  name: string;
  serverId: string;
  priority: number;
  users: User[];
}

export interface PrivateMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  gifUrl: string;
  type: MessageType;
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

export interface Ban {
  id: string;
  userId: string;
  serverId: string;
  expireAt: Date;
}

export interface BanUser {
  userId: string;
  name: string;
  expiresAt: Date | null;
}
export interface UserKick {
  flag: "user_kick";
  data: {
    id: string;
    url: string;
    state: string;
  };
}

export interface UserPrivateMessage {
  flag:
    | "user_private_message"
    | "user_private_message_update"
    | "user_private_message_delete";
  data: PrivateMessage;
}

export interface ChannelMessage {
  flag: "server_channel_create" | "server_channel_delete";
  room?: string;
  data: Channel;
}

export interface UserMessage {
  flag: "channel_message" | "channel_message_update" | "channel_message_delete";
  room?: string;
  data: Message;
}

type RoleToggleEvent = {
  flag: "role_toggle";
  data: string;
};

export interface UserRole {
  flag: "role_toggle";
  room?: string;
  data: {
    role: Record<string, Role[]>;
    userId: string;
  };
}

export interface RolePriorityUpdate {
  flag: "role_priority_update";
  room?: string;
  data: {
    roles: Role[];
  };
}

export type SocketUserType =
  | UserKick
  | UserPrivateMessage
  | TypingMessageUsers
  | {
      flag:
        | "user_send_notify"
        | "user_accept_notify"
        | "user_decline_notify"
        | "user_remove_friend";
      room?: string;
    };

export type SocketServerType =
  | ChannelMessage
  | UserRole
  | RoleToggleEvent
  | RolePriorityUpdate
  | { flag: "server_join" | "server_update_user" };

export interface CouterNotify {
  waiting: number;
}

export type SocketChannelType = UserMessage | TypingMessageUsers;
export type SocketTypes<D = SocketMsgType> = D;

export type SocketMsgType =
  | SocketUserType
  | SocketServerType
  | SocketChannelType
  | ServerDeleteSocket;

export type Setter<T> = (value: T | ((prev: T) => T)) => void;

export type RoleChecked = {
  userId: string;
  roleId: string;
  checked: boolean;
};

export interface TypingMessageUsers {
  flag: "typing_send" | "typing_stop" | "channel_load_typing_message";
  data: {
    userId: string;
    name: string;
  };
}

export interface UserFromServer {
  users: UserFromServerData[];
}

export interface UserFromServerData {
  id: string;
  name: string;
}

export interface ServerDeleteSocket {
  flag: "server_delete";
  data: {
    id: string;
  };
}

declare global {
  interface Window {
    electron?: {
      version: string;
      notify: (title: string, body: string) => void;
      joinServer: (serverId: string) => void;
      onNavigate: (callback: (path: string) => void) => void;
    };
  }
}

export interface TypingUser {
  name: string;
  userId: string;
}

export interface UserContextMenuProps {
  user: User;
  roles: Role[];
  handleToggleRole: (checked: boolean, roleId: string, userId: string) => void;
  handleKickUser: (targetUserId: string) => void;
  socketSendUser: (room: string, event: string) => void;
  handleBan: (userId: string, serverId: string, expireAt?: Date) => void;
  roomServer: string;
}

export interface RolePriority {
  id: string;
  name: string;
  priority: string;
}

export interface UserContextType {
  privateMessage: PrivateMessage[];
  setPrivateMessage: Setter<PrivateMessage[]>;
  countNotify: CouterNotify[];
  setCountNotify: Setter<CouterNotify[]>;
  waitingFriend: Friend[];
  setWaitingFriend: Setter<Friend[]>;
  pendingFriend: Friend[];
  setPendingFriend: Setter<Friend[]>;
  friend: Friend[];
  setFriend: Setter<Friend[]>;
  userData: User | undefined;
  setUserData: Setter<User | undefined>;
  historyPrivateMessage: PrivateMessage[];
  setHistoryPrivateMessage: Setter<PrivateMessage[]>;
  serverList: Server[];
  setServerList: Setter<Server[]>;
  serverCounter: number;
  setServerCounter: Setter<number>;
  typingUsers: TypingUser[];
  setTypingUsers: Setter<TypingUser[]>;
  setReceiverId: Setter<string>;
  receiverId: string;
  setReceiverName: Setter<string>;
  receiverName: string;
  socket: any;
}

export interface ServerContextType {
  channelList: Channel[];
  setChannelList: Setter<Channel[]>;
  roomChannel: string;
  setRoomChannel: Setter<string>;
  roomServer: string;
  setRoomServer: Setter<string>;
  historyChannelMessage: Message[];
  setHistoryChannelMessage: Setter<Message[]>;
  serverInfo: Server | null;
  setServerInfo: Setter<Server | null>;
  userList: UserRole | null;
  setUserList: Setter<UserRole | null>;
  rolePriority: RolePriority[];
  setRolePriority: Setter<RolePriority[]>;
  userData: User | undefined;
  setUserData: Setter<User | undefined>;
  typingUsers: TypingUser[];
  setTypingUsers: Setter<TypingUser[]>;
  onlineUsers: string[];
  setOnlineUsers: Setter<string[]>;
}

export interface UserRole {
  roles: Role[];
  usersWithoutRole: UserFromServerData[];
}

export interface AuthenticatedRequest extends Request {
  user: User;
}
export interface Reaction {
  emoji: string;
  userId: string;
}

export interface Reputation {
  score: number;
  title: string;
  votes: number;
}
