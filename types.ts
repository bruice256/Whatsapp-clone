
export type UserStatus = 'online' | 'offline' | 'away';

export interface User {
  id: string;
  name: string;
  avatar: string;
  status: UserStatus;
  isBot?: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  attachments?: Attachment[];
  type: 'text' | 'voice' | 'system';
}

export interface Chat {
  id: string;
  name: string;
  type: 'individual' | 'group';
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  avatar?: string;
}

export enum AppView {
  CHATS = 'chats',
  CONTACTS = 'contacts',
  VOICE = 'voice',
  SETTINGS = 'settings'
}
