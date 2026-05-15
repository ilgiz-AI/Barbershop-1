import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Scissors, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { sendMessage } from '../services/aiService';
import { useLanguage } from '../context/LanguageContext';

interface Message {
  role: 'user' | 'model';
  content: string;
}

export function ChatBot() {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset messages when language changes or initialize
    setMessages([
      { role: 'model', content: t.chat.welcome }
    ]);
  }, [language, t.chat.welcome]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await sendMessage(userMessage, messages, language);
      setMessages(prev => [...prev, { role: 'model', content: response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: t.chat.error }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-neutral-950 border border-gold/30 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-black p-4 border-b border-gold/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center border border-gold/20">
                  <Scissors className="text-gold w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-gold text-lg leading-tight uppercase tracking-widest">{t.chat.title}</h3>
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest">{t.chat.status}</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-neutral-500 hover:text-gold transition-colors"
                id="chatbot-close-btn"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gold/20"
            >
              {messages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={cn(
                    "flex flex-col max-w-[85%]",
                    msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "p-3 text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-gold text-black font-medium rounded-2xl rounded-tr-none" 
                      : "bg-neutral-900 text-neutral-300 rounded-2xl rounded-tl-none border border-neutral-800"
                  )}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start mr-auto items-start max-w-[85%]">
                  <div className="bg-neutral-900 border border-neutral-800 rounded-2xl rounded-tl-none p-4">
                    <Loader2 className="w-4 h-4 text-gold animate-spin" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-black border-t border-gold/20 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t.chat.placeholder}
                className="flex-1 bg-neutral-900 border border-neutral-800 rounded-none px-4 py-2 text-sm text-white focus:outline-none focus:border-gold/50"
                id="chatbot-input"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-gold text-black p-2 hover:bg-dark-gold transition-colors disabled:opacity-50"
                id="chatbot-send-btn"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 md:w-16 md:h-16 bg-gold text-black rounded-full flex items-center justify-center shadow-lg shadow-gold/20 border-2 border-black"
        id="chatbot-toggle-btn"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
}
