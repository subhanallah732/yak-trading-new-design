"use client"
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle, Package, Phone, Mail, Clock } from 'lucide-react';

interface Message {
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const predefinedQuestions = [
  "What products do you offer?",
  "Tell me about bulk orders",
  "What are your business hours?",
  "How can I contact sales?",
];


const systemContext = `
You are a customer service assistant for YAK Trading, an import and trading company. Respond professionally, clearly, and helpfully.

**Company Overview:**
YAK Trading imports used sorted items from the UK, Europe, China, Korea, and the USA. We supply both the local market and bulk container buyers, ensuring quality and reliability.

**Main Categories:**
- **Europe/UK Imports:** Used clothing, household items, and mixed goods.
- **China/Korea Imports:** Electronics, machinery parts, and accessories.
- **USA Imports:** Apparel, shoes, and home items.

**Key Features:**
✅ Bulk and retail sales  
✅ Direct container supply  
✅ Quality assurance  
✅ Trusted international sourcing

**Contact Info:**
📧 Email: yaktrading.usedclothing@gmail.com 
📞 Phone: +92-330 2818412

**Instructions:**
- Keep responses short (2–3 sentences max).  
- Always stay polite and professional.  
- For pricing or bulk orders, guide users to contact us directly.  
- If users ask about unrelated topics, redirect them to our products or services.  
- Emphasize reliability, quality, and customer satisfaction.
`;

const YAKTradingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Welcome to YAK Trading! 🌍 How can I assist you today? Ask me about our recycled clothing, shoes, accessories, or worldwide shipping services.",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, {
      text: text,
      isBot: false,
      timestamp: new Date(),
    }]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          message: text,
          context: systemContext
        }),
      });

      const data = await response.json();
      
      setMessages(prev => [...prev, {
        text: data.response,
        isBot: true,
        timestamp: new Date(),
      }]);
    } catch {
      setMessages(prev => [...prev, {
        text: "I'm having trouble connecting right now. Please contact us directly at admin@YAKTrading.com for immediate assistance.",
        isBot: true,
        timestamp: new Date(),
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

    return (
    <>
      {/* Floating Chat Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative group bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 text-white rounded-full w-14 h-14 shadow-2xl hover:shadow-slate-700/50 transition-all duration-300 flex items-center justify-center overflow-hidden border border-slate-600"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={20} className="relative z-10" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative z-10"
              >
                <MessageCircle size={20} />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-4 sm:inset-auto sm:bottom-24 sm:right-6 z-50 w-auto h-auto sm:w-[420px] sm:h-[680px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-950 p-5 text-white relative overflow-hidden flex-shrink-0">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
              </div>
              <div className="relative flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                  <Package size={18} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg truncate">YAK Trading Assistant</h3>
                  <p className="text-sm text-white/90 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Online • Ready to help
                  </p>
                </div>
              </div>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-50 to-white">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  {message.isBot && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center mr-2 shadow-lg flex-shrink-0 border border-slate-600">
                      <Package size={14} className="text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
                      message.isBot
                        ? 'bg-white text-slate-800 rounded-tl-sm border border-slate-200'
                        : 'bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-tr-sm'
                    }`}
                  >
                    <p className="text-sm leading-relaxed break-words">{message.text}</p>
                    <p className={`text-xs mt-2 ${message.isBot ? 'text-slate-400' : 'text-white/70'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center mr-2 shadow-lg border border-slate-600">
                    <Package size={14} className="text-white" />
                  </div>
                  <div className="bg-white p-4 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200">
                    <div className="flex gap-1">
                      <motion.div
                        className="w-2 h-2 bg-slate-600 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-slate-600 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-slate-600 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="px-4 py-3 bg-gradient-to-r from-slate-50 to-white border-t border-slate-200 flex-shrink-0">
              <p className="text-xs text-slate-600 mb-3 font-medium uppercase tracking-wide">Quick Questions:</p>
              <div className="flex flex-wrap gap-2">
                {predefinedQuestions.map((q, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSendMessage(q)}
                    className="whitespace-nowrap px-3 py-2 text-xs bg-white hover:bg-slate-50 rounded-lg text-slate-700 font-medium transition-all duration-200 border border-slate-300 shadow-sm flex-shrink-0 hover:border-slate-400"
                  >
                    {q}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Contact Info Bar */}
            <div className="px-4 py-3 bg-slate-800 text-white border-t border-slate-700 flex-shrink-0">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Phone size={12} />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  {/* <div className="flex items-center gap-1">
                    <Mail size={12} />
                    <span>infoyaktrading.usedclothing@gmail.com</span>
                  </div> */}
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  <span>9AM-6PM</span>
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-slate-200 bg-white flex-shrink-0">
              <form onSubmit={handleSubmit} className="flex gap-3">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about our products, shipping, or contact info..."
                  className="flex-1 p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent text-slate-800 text-sm placeholder-slate-400 bg-white transition-all duration-200 shadow-sm"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-3 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2 font-medium shadow-sm"
                >
                  <Send size={16} />
                </motion.button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default YAKTradingChatbot;