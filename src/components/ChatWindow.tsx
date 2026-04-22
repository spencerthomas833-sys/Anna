import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface ChatWindowProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
  isLoading: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, onSendMessage, isLoading }) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-0 py-8">
        <div className="max-w-3xl mx-auto space-y-8 pb-32">
          {messages.length === 0 ? (
            <WelcomeHome />
          ) : (
            messages.map((message) => (
              <div 
                key={message.id}
                className={cn(
                  "flex gap-4 p-4 rounded-2xl transition-all",
                  message.role === 'user' ? "bg-gray-50 ml-12" : "mr-12"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                  message.role === 'user' ? "bg-brand-100 text-brand-600" : "bg-brand-600 text-white"
                )}>
                  {message.role === 'user' ? <User size={18} /> : <Sparkles size={18} />}
                </div>
                <div className="flex-1 min-w-0 prose prose-slate max-w-none">
                  {message.role === 'user' ? (
                    <p className="text-gray-800 whitespace-pre-wrap">{message.content}</p>
                  ) : (
                    <div className="markdown-body">
                      <ReactMarkdown>{message.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex gap-4 p-4 mr-12 bg-white animate-pulse">
              <div className="w-8 h-8 rounded-lg bg-brand-200" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 bg-gradient-to-t from-white via-white to-transparent">
        <form 
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto relative group"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            placeholder="Ask anything about school or homework..."
            className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-6 pr-14 shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-brand-600 text-white rounded-xl hover:bg-brand-700 disabled:opacity-50 disabled:hover:bg-brand-600 transition-all"
          >
            <Send size={20} />
          </button>
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-400">
              Your academic assistant can make mistakes. Verify important information.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

const WelcomeHome = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center text-center mt-20 px-4"
  >
    <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-brand-500/20">
      <Sparkles size={32} />
    </div>
    <h1 className="text-4xl font-bold font-display text-gray-900 mb-4">
      Welcome to Student Assistant
    </h1>
    <p className="text-gray-500 text-lg max-w-md mb-12">
      I'm here to help you with homework, study tips, and campus questions. What's on your mind?
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
      <SuggestionCard 
        icon={<Bot className="text-blue-500" />}
        title="Clarify Topics"
        text="Explain photosynthesis in simple terms"
      />
      <SuggestionCard 
        icon={<AlertCircle className="text-orange-500" />}
        title="Study Help"
        text="How do I prepare for a history exam?"
      />
      <SuggestionCard 
        icon={<Send className="text-green-500" />}
        title="Writing Tips"
        text="Can you check the grammar of my essay intro?"
      />
      <SuggestionCard 
        icon={<HelpCircle className="text-purple-500" />}
        title="School Info"
        text="When is the winter break starting?"
      />
    </div>
  </motion.div>
);

const SuggestionCard = ({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) => (
  <button className="flex flex-col items-start p-4 bg-white border border-gray-100 rounded-2xl hover:border-brand-200 hover:bg-brand-50 transition-all text-left group">
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <span className="text-sm font-semibold text-gray-500 group-hover:text-brand-600">{title}</span>
    </div>
    <p className="text-gray-700">{text}</p>
  </button>
);

const HelpCircle = ({ className, size }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
