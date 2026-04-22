import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { FAQPage, AnnouncementsPage, SuggestionsPage } from './components/AIPages';
import { Chat, Message } from './types';
import { chatWithGemini } from './services/gemini';
import { v4 as uuidv4 } from 'uuid';

export default function App() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'chat' | 'faq' | 'announcements' | 'suggestions'>('chat');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load chats from local storage
  useEffect(() => {
    const savedChats = localStorage.getItem('sa_chats');
    if (savedChats) {
      try {
        const parsed = JSON.parse(savedChats);
        // Revive dates
        const revived = parsed.map((chat: any) => ({
          ...chat,
          lastMessageAt: new Date(chat.lastMessageAt),
          messages: chat.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }))
        }));
        setChats(revived);
        if (revived.length > 0) setActiveChatId(revived[0].id);
      } catch (e) {
        console.error("Failed to parse chats", e);
      }
    }
  }, []);

  // Save chats to local storage
  useEffect(() => {
    if (chats.length > 0) {
      localStorage.setItem('sa_chats', JSON.stringify(chats));
    }
  }, [chats]);

  const handleNewChat = () => {
    const newChat: Chat = {
      id: uuidv4(),
      title: "New Academic Session",
      messages: [],
      lastMessageAt: new Date()
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
    setActiveView('chat');
  };

  const handleSelectChat = (id: string) => {
    setActiveChatId(id);
    setActiveView('chat');
  };

  const handleDeleteChat = (id: string) => {
    const updated = chats.filter(c => c.id !== id);
    setChats(updated);
    if (activeChatId === id) {
      setActiveChatId(updated.length > 0 ? updated[0].id : null);
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!activeChatId) {
      // Create a chat if none exists
      const newChatId = uuidv4();
      const userMsg: Message = { id: uuidv4(), role: 'user', content, timestamp: new Date() };
      const newChat: Chat = {
        id: newChatId,
        title: content.slice(0, 30) + (content.length > 30 ? "..." : ""),
        messages: [userMsg],
        lastMessageAt: new Date()
      };
      setChats([newChat, ...chats]);
      setActiveChatId(newChatId);
      processAIResponse(newChatId, [userMsg]);
    } else {
      const userMsg: Message = { id: uuidv4(), role: 'user', content, timestamp: new Date() };
      const updatedChats = chats.map(chat => {
        if (chat.id === activeChatId) {
          const newMessages = [...chat.messages, userMsg];
          return {
            ...chat,
            messages: newMessages,
            lastMessageAt: new Date(),
            // Update title if it's the first message
            title: chat.messages.length === 0 ? content.slice(0, 30) + (content.length > 30 ? "..." : "") : chat.title
          };
        }
        return chat;
      });
      setChats(updatedChats);
      const activeChat = updatedChats.find(c => c.id === activeChatId);
      if (activeChat) processAIResponse(activeChatId, activeChat.messages);
    }
  };

  const processAIResponse = async (chatId: string, history: Message[]) => {
    setIsLoading(true);
    const aiContent = await chatWithGemini(history);
    const aiMsg: Message = { id: uuidv4(), role: 'assistant', content: aiContent, timestamp: new Date() };
    
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: [...chat.messages, aiMsg],
          lastMessageAt: new Date()
        };
      }
      return chat;
    }));
    setIsLoading(false);
  };

  const activeChat = chats.find(c => c.id === activeChatId);

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <Sidebar 
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={handleSelectChat}
        onNewChat={handleNewChat}
        onDeleteChat={handleDeleteChat}
        activeView={activeView}
        onViewChange={setActiveView}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />
      
      <main className="flex-1 overflow-hidden">
        {activeView === 'chat' && (
          <ChatWindow 
            messages={activeChat?.messages || []}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        )}
        {activeView === 'faq' && <FAQPage />}
        {activeView === 'announcements' && <AnnouncementsPage />}
        {activeView === 'suggestions' && <SuggestionsPage />}
      </main>
    </div>
  );
}
