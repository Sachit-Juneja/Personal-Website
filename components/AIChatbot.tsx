
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { Message } from '../types';

const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    const response = await getGeminiResponse(input, messages);
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
  };

  return (
    <>
      <div 
        className={`fixed bottom-0 right-0 z-[110] w-full md:w-[450px] bg-white dark:bg-black border-t md:border-l border-current transition-transform duration-500 transform ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="p-8 h-[60vh] flex flex-col">
          <div className="flex justify-between items-baseline mb-8 border-b border-current border-opacity-10 pb-4">
            <span className="mono text-[10px] uppercase tracking-widest font-bold">Inquiry / Assistant</span>
            <button onClick={() => setIsOpen(false)} className="mono text-[10px] opacity-40 hover:opacity-100">[ CLOSE ]</button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-6 pr-2 mb-8 text-sm scroll-smooth">
            {messages.length === 0 && (
              <p className="opacity-40 italic">Ask about research, technical stacks, or availability.</p>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`inline-block py-2 ${msg.role === 'user' ? 'opacity-40' : 'opacity-100 border-l border-current pl-6'}`}>
                   {msg.content}
                </div>
              </div>
            ))}
            {isTyping && <span className="mono text-[9px] opacity-20 uppercase tracking-widest animate-pulse">Processing...</span>}
          </div>

          <div className="flex gap-4 border-t border-current pt-6">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Send message..."
              className="flex-1 bg-transparent border-none focus:outline-none text-sm placeholder:opacity-20"
            />
          </div>
        </div>
      </div>
      
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-12 right-12 mono text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity z-[100] mix-blend-difference text-white"
        >
          [ ASSISTANT ]
        </button>
      )}
    </>
  );
};

export default AIChatbot;
