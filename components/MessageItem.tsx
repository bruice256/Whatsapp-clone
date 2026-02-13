
import React from 'react';
import { Message, User } from '../types';

interface MessageItemProps {
  message: Message;
  isMe: boolean;
  sender?: User;
}

const MessageItem: React.FC<MessageItemProps> = ({ message, isMe, sender }) => {
  if (message.type === 'system') {
    return (
      <div className="flex justify-center my-4">
        <span className="bg-slate-200/50 text-slate-500 text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-slate-300/30">
          {message.text}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex gap-3 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isMe && (
        <img 
          src={sender?.avatar || 'https://picsum.photos/seed/unknown/100'} 
          className="w-8 h-8 rounded-lg shrink-0 mt-1 shadow-sm" 
          alt={sender?.name}
        />
      )}
      <div className={`flex flex-col max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
        {!isMe && (
          <span className="text-[10px] font-bold text-slate-400 mb-1 ml-1 uppercase tracking-tight">
            {sender?.name}
          </span>
        )}
        <div 
          className={`relative px-4 py-2.5 rounded-2xl shadow-sm text-sm ${
            isMe 
              ? 'bg-indigo-600 text-white rounded-tr-none' 
              : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
          }`}
        >
          {message.attachments && message.attachments.length > 0 && (
            <div className="mb-2 space-y-2">
              {message.attachments.map(att => (
                <div key={att.id} className={`rounded-xl overflow-hidden bg-black/5 p-2 border ${isMe ? 'border-white/20' : 'border-slate-100'}`}>
                  {att.type.startsWith('image/') ? (
                    <img src={att.url} alt={att.name} className="max-w-full rounded-lg h-auto" />
                  ) : (
                    <div className="flex items-center gap-2 p-2">
                      <i className="fa-solid fa-file-lines text-xl"></i>
                      <div className="flex-1 overflow-hidden">
                        <p className="truncate text-xs font-semibold">{att.name}</p>
                        <p className="text-[10px] opacity-70">{(att.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
          <div className={`text-[10px] mt-1.5 opacity-60 font-medium ${isMe ? 'text-right' : 'text-left'}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageItem;
