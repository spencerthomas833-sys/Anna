import React from 'react';
import { 
  MessageSquare, 
  HelpCircle, 
  Megaphone, 
  Lightbulb, 
  ChevronLeft,
  Plus,
  History,
  Trash2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Chat } from '../types';
import { motion } from 'motion/react';

interface SidebarProps {
  chats: Chat[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onDeleteChat: (id: string) => void;
  activeView: 'chat' | 'faq' | 'announcements' | 'suggestions';
  onViewChange: (view: any) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  activeView,
  onViewChange,
  isCollapsed,
  setIsCollapsed
}) => {
  return (
    <div 
      className={cn(
        "flex flex-col h-screen bg-[#F9F9F9] border-r border-gray-200 transition-all duration-300",
        isCollapsed ? "w-16" : "w-72"
      )}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        {!isCollapsed && (
          <h1 className="text-xl font-bold font-display text-brand-600 truncate">Assistant</h1>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <ChevronLeft className={cn("w-5 h-5 transition-transform", isCollapsed && "rotate-180")} />
        </button>
      </div>

      {/* New Chat Button */}
      <div className="px-3 mb-4">
        <button
          onClick={onNewChat}
          className={cn(
            "w-full flex items-center justify-center gap-2 p-2.5 rounded-xl transition-all duration-200 shadow-sm border border-brand-200",
            "bg-white hover:bg-brand-50 text-brand-700 font-medium",
            isCollapsed && "px-0"
          )}
        >
          <Plus className="w-5 h-5 shrink-0" />
          {!isCollapsed && <span>New Chat</span>}
        </button>
      </div>

      {/* Main Navigation */}
      <div className="px-3 space-y-1 mb-6">
        <NavItem 
          icon={<MessageSquare />} 
          label="Chat" 
          active={activeView === 'chat'} 
          onClick={() => onViewChange('chat')}
          isCollapsed={isCollapsed}
        />
        <NavItem 
          icon={<HelpCircle />} 
          label="FAQs" 
          active={activeView === 'faq'} 
          onClick={() => onViewChange('faq')}
          isCollapsed={isCollapsed}
        />
        <NavItem 
          icon={<Megaphone />} 
          label="Announcements" 
          active={activeView === 'announcements'} 
          onClick={() => onViewChange('announcements')}
          isCollapsed={isCollapsed}
        />
        <NavItem 
          icon={<Lightbulb />} 
          label="Suggestions" 
          active={activeView === 'suggestions'} 
          onClick={() => onViewChange('suggestions')}
          isCollapsed={isCollapsed}
        />
      </div>

      {/* Chat History */}
      {!isCollapsed && (
        <div className="flex-1 overflow-y-auto px-3">
          <div className="flex items-center gap-2 px-2 py-2 text-gray-500 text-xs font-semibold uppercase tracking-wider">
            <History className="w-3 h-3" />
            <span>Recent Chats</span>
          </div>
          <div className="space-y-1">
            {chats.length === 0 ? (
              <div className="px-2 py-4 text-center text-gray-400 text-sm italic">
                No history yet
              </div>
            ) : (
              chats.map((chat) => (
                <div 
                  key={chat.id}
                  className={cn(
                    "group flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors",
                    activeChatId === chat.id ? "bg-white shadow-sm ring-1 ring-gray-200" : "hover:bg-gray-100"
                  )}
                  onClick={() => {
                    onSelectChat(chat.id);
                    onViewChange('chat');
                  }}
                >
                  <span className="text-sm text-gray-700 truncate flex-1">{chat.title}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteChat(chat.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-white font-bold text-sm">
              SA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">School Admin</p>
              <p className="text-xs text-gray-500 truncate">Student Services</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  isCollapsed: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick, isCollapsed }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 p-2.5 rounded-xl transition-all",
        active ? "bg-brand-100 text-brand-700 font-semibold" : "text-gray-600 hover:bg-gray-200",
        isCollapsed && "justify-center px-0"
      )}
    >
      <span className={cn("w-5 h-5", active ? "text-brand-600" : "text-gray-500")}>
        {icon}
      </span>
      {!isCollapsed && <span className="text-sm">{label}</span>}
    </button>
  );
};
