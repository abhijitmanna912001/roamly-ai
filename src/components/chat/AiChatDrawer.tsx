import React, { useState } from 'react';
import { CHAT_PROMPTS } from '../../data/mockData';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  recommendations?: {
    title: string;
    location: string;
    rating: number;
    price: string;
    imageUrl: string;
  }[];
}

interface AiChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiChatDrawer: React.FC<AiChatDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: "Hello Alexandre! I'm your Roamly AI Concierge. How can I refine your travel plans today? I can suggest hidden gems in Kyoto, adjust your daily pacing, or find quiet tea houses.",
      timestamp: 'Just now',
      recommendations: [
        {
          title: 'Ippodo Tea Co. Kyoto Main Store',
          location: 'Teramachi-dori, Nakagyo Ward',
          rating: 4.9,
          price: '¥1,200',
          imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80'
        }
      ]
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const messageText = textToSend || input;
    if (!messageText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      const aiResponseText = messageText.toLowerCase().includes('cafe') || messageText.toLowerCase().includes('gion')
        ? "Here is a hand-picked quiet cafe in Gion: **Café Opal**. Nestled off the main alley, it features antique Japanese furniture, vinyl jazz records, and handcrafted hand-drip coffee."
        : `Great question regarding "${messageText}". I've updated your trip context with personalized recommendations matching your Quiet Intelligence travel profile!`;

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm transition-opacity animate-fade-in flex justify-end">
      {/* Slide Panel */}
      <div className="w-full max-w-lg bg-surface-container-lowest h-full shadow-2xl flex flex-col justify-between border-l border-white/20 relative">
        {/* Header */}
        <div className="p-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface/90 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[24px]">auto_awesome</span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md font-bold text-on-surface">AI Travel Concierge</h3>
              <p className="text-xs text-on-surface-variant flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-secondary inline-block"></span>
                Active • Quiet Intelligence Engine
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {msg.sender === 'ai' ? (
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[16px]">person</span>
                </div>
              )}

              <div className={`max-w-[82%] space-y-2`}>
                <div
                  className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary text-on-primary rounded-tr-none'
                      : 'bg-surface-container-low text-on-surface border border-outline-variant/30 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Recommendations card if present */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="mt-2 space-y-2">
                    {msg.recommendations.map((rec, idx) => (
                      <div key={idx} className="glass-panel rounded-2xl p-3 flex gap-3 items-center shadow-sm hover:shadow-md transition-shadow">
                        <img src={rec.imageUrl} alt={rec.title} className="w-14 h-14 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold text-xs text-on-surface truncate">{rec.title}</h5>
                          <p className="text-[11px] text-on-surface-variant truncate">{rec.location}</p>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-[11px] font-semibold text-secondary">{rec.price}</span>
                            <span className="text-[11px] font-bold text-amber-600">★ {rec.rating}</span>
                          </div>
                        </div>
                        <button className="px-2.5 py-1 text-[11px] bg-primary text-on-primary rounded-full hover:opacity-90 transition-opacity">
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <span className="text-[10px] text-outline block px-1">{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-on-surface-variant text-xs italic p-2">
              <span className="material-symbols-outlined animate-spin text-[16px]">progress_activity</span>
              AI Concierge is curating recommendations...
            </div>
          )}
        </div>

        {/* Quick Suggestions & Input */}
        <div className="p-4 border-t border-outline-variant/30 bg-surface/90 backdrop-blur-md space-y-3">
          {/* Quick prompt chips */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CHAT_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="shrink-0 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-xs hover:bg-primary/10 hover:text-primary transition-all border border-outline-variant/30"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input field */}
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask AI concierge anything..."
              className="w-full pl-4 pr-12 py-3 bg-surface-container-low border border-outline-variant/50 rounded-full text-sm focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest focus:outline-none transition-all"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="absolute right-2 p-2 bg-primary text-on-primary rounded-full disabled:opacity-40 hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
