import React, { useState } from 'react';
import { CHAT_PROMPTS } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const ChatPage: React.FC = () => {
  const [conversations] = useState([
    { id: 'c1', title: 'Kyoto Autumn Trip Advice', active: true, date: 'Today' },
    { id: 'c2', title: 'Santorini Wine Tasting', active: false, date: 'Yesterday' },
    { id: 'c3', title: 'Zermatt Ski Chalet Logistics', active: false, date: '3 days ago' },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: "Welcome to your dedicated AI Concierge Workspace! I am synchronized with your Kyoto Autumn itinerary. How can I optimize your daily pacing or discover hidden local experiences?",
      timestamp: '10:00 AM'
    }
  ]);

  const [input, setInput] = useState('');

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `I've analyzed your query regarding "${text}". Based on your Quiet Intelligence preference for serene cultural spots, I suggest visiting **Gion Karyo** at 07:00 PM on Day 5 or reserving an early 08:00 AM slot for Tenryu-ji.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1000);
  };

  return (
    <div className="max-w-container-max mx-auto px-gutter py-6 h-[calc(100vh-5rem)] flex gap-6">
      {/* Left Conversations Sidebar */}
      <div className="hidden lg:flex w-80 flex-col bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-4 space-y-4 shadow-sm">
        <Button variant="ai" icon="add" className="w-full">
          New AI Thread
        </Button>

        <div className="space-y-1 overflow-y-auto flex-1 custom-scrollbar">
          <span className="text-[11px] font-bold text-outline uppercase px-2">RECENT THREADS</span>
          {conversations.map((c) => (
            <button
              key={c.id}
              className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between text-xs ${
                c.active ? 'bg-primary/10 text-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <span className="material-symbols-outlined text-[16px]">chat_bubble_outline</span>
                <span className="truncate">{c.title}</span>
              </div>
              <span className="text-[10px] text-outline shrink-0">{c.date}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Workspace */}
      <div className="flex-1 bg-surface-container-lowest border border-outline-variant/40 rounded-3xl flex flex-col justify-between overflow-hidden shadow-sm">
        {/* Workspace Header */}
        <div className="p-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
            </div>
            <div>
              <h3 className="font-headline-md text-base font-bold text-on-surface">AI Travel Concierge Workspace</h3>
              <p className="text-xs text-on-surface-variant">Connected to: Kyoto Autumn Serenity (5 Days)</p>
            </div>
          </div>

          <Badge variant="secondary">Pro Intelligence Active</Badge>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.sender === 'ai' ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {msg.sender === 'ai' ? 'auto_awesome' : 'person'}
                </span>
              </div>

              <div className="max-w-[75%] space-y-1">
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary text-on-primary rounded-tr-none'
                      : 'bg-surface-container-low border border-outline-variant/30 text-on-surface rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-outline block px-1">{msg.timestamp}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Input & Prompt Pills */}
        <div className="p-4 border-t border-outline-variant/30 space-y-3 bg-surface-container-low/30">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {CHAT_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="shrink-0 px-3 py-1 rounded-full bg-surface-container text-xs text-on-surface-variant hover:text-primary transition-all border border-outline-variant/30"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask AI concierge to refine your itinerary, suggest meals, or adjust budget..."
              className="w-full pl-4 pr-12 py-3 bg-surface-container-lowest border border-outline-variant/50 rounded-full text-sm focus:ring-2 focus:ring-primary focus:outline-none"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="absolute right-2 p-2 bg-primary text-on-primary rounded-full disabled:opacity-40 hover:opacity-90"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
