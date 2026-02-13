
import React, { useState } from 'react';
import { AppView, Chat, User } from '../types';

interface SidebarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  chats: Chat[];
  selectedChatId: string | null;
  onSelectChat: (id: string) => void;
  currentUser: User;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  onViewChange, 
  chats, 
  selectedChatId, 
  onSelectChat,
  currentUser 
}) => {
  const [search, setSearch] = useState('');

  const filteredChats = chats.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-80 border-r border-slate-200 flex flex-col bg-white shrink-0 h-full">
      {/* User Header */}
      <div className="p-4 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full border-2 border-indigo-100" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">{currentUser.name}</span>
            <span className="text-xs text-slate-400 capitalize">{currentUser.status}</span>
          </div>
        </div>
        <button className="text-slate-400 hover:text-indigo-600 transition-colors">
          <i className="fa-solid fa-ellipsis-vertical"></i>
        </button>
      </div>

      {/* Navigation Icons */}
      <div className="flex p-2 bg-slate-50/50 justify-around border-b border-slate-100">
        {[
          { id: AppView.CHATS, icon: 'fa-message', label: 'Chats' },
          { id: AppView.CONTACTS, icon: 'fa-address-book', label: 'Contacts' },
          { id: AppView.VOICE, icon: 'fa-microphone', label: 'Voice' },
          { id: AppView.SETTINGS, icon: 'fa-gear', label: 'Settings' }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              currentView === item.id ? 'text-indigo-600 bg-white shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg`}></i>
            <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
          <input 
            type="text" 
            placeholder="Search messages..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {filteredChats.map(chat => (
          <button
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className={`w-full flex items-center gap-4 p-4 transition-colors relative hover:bg-slate-50 ${
              selectedChatId === chat.id ? 'bg-indigo-50/50' : ''
            }`}
          >
            {selectedChatId === chat.id && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600"></div>
            )}
            <div className="relative shrink-0">
              <img 
                src={chat.avatar || chat.participants.find(p => p.id !== currentUser.id)?.avatar} 
                alt={chat.name} 
                className="w-12 h-12 rounded-2xl object-cover shadow-sm"
              />
              {chat.type === 'individual' && (
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                  chat.participants.find(p => p.id !== currentUser.id)?.status === 'online' ? 'bg-green-500' : 'bg-slate-300'
                }`}></div>
              )}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-semibold text-sm truncate">{chat.name}</h3>
                {chat.lastMessage && (
                  <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap ml-2">
                    {new Date(chat.lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-slate-500 truncate italic">
                  {chat.lastMessage?.text || 'No messages yet'}
                </p>
                {chat.unreadCount > 0 && (
                  <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                    {chat.unreadCount}
                  </span>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
