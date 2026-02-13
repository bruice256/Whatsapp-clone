
import React, { useState, useEffect, useMemo } from 'react';
import { AppView, Chat, Message, User } from './types';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import VoiceMode from './components/VoiceMode';
import { mockChats, mockCurrentUser } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.CHATS);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(mockChats[0]?.id);
  const [chats, setChats] = useState<Chat[]>(mockChats);
  const [activeVoice, setActiveVoice] = useState(false);

  const selectedChat = useMemo(() => 
    chats.find(c => c.id === selectedChatId), 
  [chats, selectedChatId]);

  const handleSendMessage = (chatId: string, message: Message) => {
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          lastMessage: message
        };
      }
      return chat;
    }));
  };

  const handleOpenVoice = () => {
    setActiveVoice(true);
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Sidebar Navigation & Chat List */}
      <Sidebar 
        currentView={currentView}
        onViewChange={setCurrentView}
        chats={chats}
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
        currentUser={mockCurrentUser}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {selectedChat ? (
          <ChatWindow 
            chat={selectedChat}
            currentUser={mockCurrentUser}
            onSendMessage={(msg) => handleSendMessage(selectedChat.id, msg)}
            onOpenVoice={handleOpenVoice}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <i className="fa-solid fa-comments text-4xl"></i>
            </div>
            <h2 className="text-xl font-semibold text-slate-800">Select a chat to start messaging</h2>
            <p className="max-w-xs mt-2">Connect with friends, colleagues or our intelligent AI assistants.</p>
          </div>
        )}
      </main>

      {/* Overlays */}
      {activeVoice && (
        <VoiceMode onClose={() => setActiveVoice(false)} />
      )}
    </div>
  );
};

export default App;
