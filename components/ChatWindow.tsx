
import React, { useState, useEffect, useRef } from 'react';
import { Chat, Message, User, Attachment } from '../types';
import MessageItem from './MessageItem';
import { geminiService } from '../services/geminiService';

interface ChatWindowProps {
  chat: Chat;
  currentUser: User;
  onSendMessage: (msg: Message) => void;
  onOpenVoice: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ chat, currentUser, onSendMessage, onOpenVoice }) => {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize messages for mock
  useEffect(() => {
    // In a real app, fetch from backend. Here we simulate.
    setMessages([
      {
        id: 'init-1',
        senderId: chat.participants.find(p => p.id !== currentUser.id)?.id || 'system',
        text: `Welcome to the chat with ${chat.name}!`,
        timestamp: Date.now() - 10000,
        type: 'system'
      },
      ...(chat.lastMessage ? [chat.lastMessage] : [])
    ]);
  }, [chat.id]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      text: inputText,
      timestamp: Date.now(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMsg]);
    onSendMessage(userMsg);
    setInputText('');

    // If it's the Gemini chat or a group with Gemini, trigger AI response
    const includesGemini = chat.participants.some(p => p.isBot);
    if (includesGemini) {
      setIsTyping(true);
      const history = messages
        .filter(m => m.type === 'text')
        .slice(-10)
        .map(m => ({
          role: m.senderId === currentUser.id ? 'user' as const : 'model' as const,
          parts: [{ text: m.text }]
        }));

      const aiResponse = await geminiService.getChatResponse(inputText, history);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        senderId: chat.participants.find(p => p.isBot)?.id || 'gemini',
        text: aiResponse || "Sorry, I'm at a loss for words.",
        timestamp: Date.now(),
        type: 'text'
      };

      setMessages(prev => [...prev, botMsg]);
      onSendMessage(botMsg);
      setIsTyping(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Simulate upload and Gemini analysis
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = (event.target?.result as string).split(',')[1];
      
      const attachment: Attachment = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type,
        size: file.size,
        url: URL.createObjectURL(file)
      };

      const userMsg: Message = {
        id: Date.now().toString(),
        senderId: currentUser.id,
        text: `Shared a file: ${file.name}`,
        timestamp: Date.now(),
        type: 'text',
        attachments: [attachment]
      };

      setMessages(prev => [...prev, userMsg]);
      setIsTyping(true);

      const prompt = `Analyze this ${file.type.startsWith('image/') ? 'image' : 'file'}. What is it?`;
      const analysis = await geminiService.analyzeFile(base64, file.type, prompt);

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        senderId: chat.participants.find(p => p.isBot)?.id || 'gemini',
        text: `Analysis of ${file.name}:\n\n${analysis}`,
        timestamp: Date.now(),
        type: 'text'
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 relative">
      {/* Header */}
      <div className="h-20 border-b border-slate-200 bg-white px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <img 
            src={chat.avatar || chat.participants.find(p => p.id !== currentUser.id)?.avatar} 
            alt={chat.name} 
            className="w-10 h-10 rounded-xl" 
          />
          <div>
            <h2 className="font-bold text-slate-800">{chat.name}</h2>
            <p className="text-xs text-green-500 font-medium">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={onOpenVoice} className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors">
            <i className="fa-solid fa-phone"></i>
          </button>
          <button onClick={onOpenVoice} className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors">
            <i className="fa-solid fa-video"></i>
          </button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors">
            <i className="fa-solid fa-circle-info"></i>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed"
      >
        {messages.map((msg, i) => (
          <MessageItem 
            key={msg.id} 
            message={msg} 
            isMe={msg.senderId === currentUser.id} 
            sender={chat.participants.find(p => p.id === msg.senderId)}
          />
        ))}
        {isTyping && (
          <div className="flex items-center gap-2 text-slate-400 text-xs italic ml-2">
            <div className="flex gap-1">
              <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></span>
              <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
            AI Assistant is thinking...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 bg-white border-t border-slate-200">
        <div className="flex items-end gap-3 max-w-5xl mx-auto bg-slate-100 p-2 rounded-2xl shadow-inner border border-slate-200">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:bg-white hover:text-indigo-600 transition-all shadow-sm"
          >
            <i className="fa-solid fa-paperclip"></i>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
          />
          
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type your message..."
            rows={1}
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-2 resize-none max-h-32 min-h-[40px] custom-scrollbar"
          />

          <button 
            onClick={onOpenVoice}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:bg-white hover:text-indigo-600 transition-all shadow-sm"
          >
            <i className="fa-solid fa-microphone"></i>
          </button>
          
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="w-10 h-10 rounded-xl flex items-center justify-center bg-indigo-600 text-white hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-indigo-200"
          >
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
