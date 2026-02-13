
import { Chat, User } from './types';

export const mockCurrentUser: User = {
  id: 'me',
  name: 'Alex Johnson',
  avatar: 'https://picsum.photos/seed/alex/100',
  status: 'online'
};

export const mockUsers: User[] = [
  { id: 'gemini', name: 'Gemini AI', avatar: 'https://picsum.photos/seed/gemini/100', status: 'online', isBot: true },
  { id: 'sarah', name: 'Sarah Chen', avatar: 'https://picsum.photos/seed/sarah/100', status: 'online' },
  { id: 'mike', name: 'Mike Ross', avatar: 'https://picsum.photos/seed/mike/100', status: 'away' },
  { id: 'elena', name: 'Elena V', avatar: 'https://picsum.photos/seed/elena/100', status: 'offline' },
];

export const mockChats: Chat[] = [
  {
    id: '1',
    name: 'Gemini Assistant',
    type: 'individual',
    participants: [mockCurrentUser, mockUsers[0]],
    unreadCount: 0,
    lastMessage: {
      id: 'msg1',
      senderId: 'gemini',
      text: 'How can I assist you today with your messages or files?',
      timestamp: Date.now() - 3600000,
      type: 'text'
    }
  },
  {
    id: '2',
    name: 'Sarah Chen',
    type: 'individual',
    participants: [mockCurrentUser, mockUsers[1]],
    unreadCount: 2,
    lastMessage: {
      id: 'msg2',
      senderId: 'sarah',
      text: 'Did you check the latest design specs?',
      timestamp: Date.now() - 7200000,
      type: 'text'
    }
  },
  {
    id: '3',
    name: 'Product Squad',
    type: 'group',
    avatar: 'https://picsum.photos/seed/squad/100',
    participants: [mockCurrentUser, mockUsers[1], mockUsers[2], mockUsers[0]],
    unreadCount: 0,
    lastMessage: {
      id: 'msg3',
      senderId: 'mike',
      text: 'Meeting at 3 PM everyone.',
      timestamp: Date.now() - 86400000,
      type: 'text'
    }
  }
];
