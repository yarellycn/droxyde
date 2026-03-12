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
}

export interface PrivateMessage {
  id: string;
  firstUserId: string;
  secondUserId: string;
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
