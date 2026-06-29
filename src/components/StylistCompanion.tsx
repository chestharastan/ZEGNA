/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, X, MessageSquare, Trash2, Check } from 'lucide-react';
import { StylistMessage, Product } from '../types';
import { PRODUCTS } from '../data';

interface StylistCompanionProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export default function StylistCompanion({ isOpen, onClose, onSelectProduct }: StylistCompanionProps) {
  const [messages, setMessages] = useState<StylistMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'm-init',
          sender: 'assistant',
          text: `Benvenuto (Welcome) to Zegna. I am Elin, your private sartorial stylist. 

I am here to guide you in selecting the perfect cuts, coordinating fabrics, recommending sizes, or styling complete outfits for your upcoming occasions. 

What can I curate for you today?`,
          timestamp: new Date(),
        },
      ]);
    }
  }, [messages]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMsgText = inputText;
    setInputText('');

    const userMessage: StylistMessage = {
      id: `m-user-${Date.now()}`,
      sender: 'user',
      text: userMsgText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Fetch response from server-side Gemini API
      const response = await fetch('/api/stylist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMsgText,
          chatHistory: messages.map((m) => ({
            role: m.sender === 'user' ? 'user' : 'model',
            text: m.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();

      // Look up recommended products based on suggested IDs returned by model
      let suggested: Product[] = [];
      if (data.recommendedProductIds && Array.isArray(data.recommendedProductIds)) {
        suggested = PRODUCTS.filter((p) => data.recommendedProductIds.includes(p.id));
      } else {
        // Fallback keyword matching if API fails to format nicely
        const lowerText = data.text.toLowerCase();
        suggested = PRODUCTS.filter(
          (p) =>
            lowerText.includes(p.name.toLowerCase()) ||
            lowerText.includes(p.subCategory.toLowerCase()) ||
            lowerText.includes(p.id)
        );
      }

      const assistantMessage: StylistMessage = {
        id: `m-asst-${Date.now()}`,
        sender: 'assistant',
        text: data.text,
        timestamp: new Date(),
        suggestedProducts: suggested.slice(0, 3), // max 3
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error('Error fetching stylist recommendation:', err);
      
      // Dynamic fallback client recommendations based on keywords
      const lowerInput = userMsgText.toLowerCase();
      let matchedProducts: Product[] = [];
      let fallbackResponse = "I apologize, my digital tailoring library is temporarily offline. However, based on your interest: ";

      if (lowerInput.includes('coat') || lowerInput.includes('outer') || lowerInput.includes('jack') || lowerInput.includes('trench')) {
        matchedProducts = PRODUCTS.filter((p) => p.subCategory === 'Outerwear');
        fallbackResponse += "I highly recommend our iconic Österlen Trench Coat and the wool Svea Cashmere Overcoat for magnificent layering protection.";
      } else if (lowerInput.includes('suit') || lowerInput.includes('tailor') || lowerInput.includes('bespoke') || lowerInput.includes('blazer')) {
        matchedProducts = PRODUCTS.filter((p) => p.subCategory === 'Tailoring' || p.category === 'atelier');
        fallbackResponse += "Please experience our bespoke Gothenburg Tweed Blazer or explore our Tailoring Atelier to configure a fully personalized suit.";
      } else if (lowerInput.includes('warm') || lowerInput.includes('sweater') || lowerInput.includes('knit') || lowerInput.includes('merino') || lowerInput.includes('cashmere')) {
        matchedProducts = PRODUCTS.filter((p) => p.subCategory === 'Knitwear');
        fallbackResponse += "Our premium Visby Merino Turtleneck or our chunky Bohuslän Cable knit provide impeccable warmth and elegant, clean silhouettes.";
      } else {
        matchedProducts = PRODUCTS.slice(0, 2);
        fallbackResponse = "To best assist you, I recommend starting with our signature Gothenburg Tweed Blazer or our luxurious Svea Cashmere Overcoat. They represent our finest Gothenburg craftsmanship. Do any of these match what you are looking for?";
      }

      const fallbackMsg: StylistMessage = {
        id: `m-asst-fallback-${Date.now()}`,
        sender: 'assistant',
        text: fallbackResponse,
        timestamp: new Date(),
        suggestedProducts: matchedProducts,
      };

      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40 cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            id="stylist-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-[#fcfbf9] z-50 shadow-2xl flex flex-col justify-between border-l border-[#e6e2da]"
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-[#e6e2da] flex items-center justify-between bg-[#f7f4ed]">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-[#1a2436] rounded-full text-[#c5a059] relative">
                  <Sparkles className="w-5 h-5" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full ring-2 ring-[#f7f4ed]" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-medium text-[#1c1c1c]">Sartorial Personal Stylist</h3>
                  <div className="text-[9px] font-mono uppercase tracking-widest text-[#8e8a82]">Elin · Milano flagship</div>
                </div>
              </div>

              <div className="flex items-center space-x-1">
                <button
                  onClick={clearChat}
                  className="p-2 rounded-full hover:bg-red-50 hover:text-red-500 text-stone-400 transition-colors"
                  title="Clear Conversation History"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-[#e6e2da] text-[#1c1c1c] transition-colors"
                  title="Close Assistant"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6" id="stylist-messages-box">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#1a2436] text-[#fcfbf9] rounded-br-none font-sans'
                        : 'bg-white border border-[#e6e2da] text-[#2c2c2c] rounded-bl-none font-sans font-light'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>

                  {/* Micro timestamp */}
                  <span className="text-[9px] font-mono text-[#8e8a82] mt-1.5 px-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>

                  {/* Suggested Products List Attachment */}
                  {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                    <div className="mt-3 w-full max-w-[85%] space-y-2" id={`attachment-${msg.id}`}>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#c5a059] font-bold">
                        Elin's Tailored Recommendations:
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {msg.suggestedProducts.map((p) => (
                          <div
                            key={p.id}
                            onClick={() => {
                              onSelectProduct(p);
                              onClose();
                            }}
                            className="flex items-center justify-between p-2.5 bg-white border border-[#e6e2da] hover:border-[#c5a059] rounded-lg cursor-pointer hover:shadow-sm transition-all duration-300 group"
                          >
                            <div className="flex items-center space-x-2.5">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-10 h-10 object-cover rounded"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <div className="text-xs font-sans font-semibold text-[#1c1c1c] group-hover:text-[#c5a059] transition-colors">
                                  {p.name}
                                </div>
                                <div className="text-[9px] font-mono text-[#8e8a82]">
                                  {p.subCategory}
                                </div>
                              </div>
                            </div>
                            <span className="text-xs font-mono font-bold text-[#1c1c1c]">
                              SEK {p.price.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Loader */}
              {isLoading && (
                <div className="flex items-start space-x-2">
                  <div className="p-1 bg-[#c5a059]/10 text-[#c5a059] rounded-full animate-bounce">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="bg-white border border-[#e6e2da] rounded-2xl rounded-bl-none px-4 py-3 text-sm text-[#8e8a82] font-mono">
                    <span className="animate-pulse">Curating outfits...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-[#e6e2da] bg-white">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask Elin for styling tips, sizes, and outfits..."
                  className="w-full pl-4 pr-12 py-3.5 bg-[#f7f4ed]/50 hover:bg-[#f7f4ed] border border-[#e6e2da] rounded-lg text-sm focus:border-[#c5a059] focus:outline-none focus:ring-0 transition-colors text-[#2c2c2c] placeholder-[#a6a29a]"
                />
                <button
                  id="send-stylist-msg-btn"
                  type="submit"
                  disabled={!inputText.trim() || isLoading}
                  className={`absolute right-2 p-2.5 rounded-md transition-colors ${
                    inputText.trim() && !isLoading
                      ? 'bg-[#1a2436] hover:bg-[#c5a059] text-white'
                      : 'text-stone-300'
                  }`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="text-center mt-2 text-[9px] font-mono text-[#8e8a82]">
                Our AI Stylist is calibrated to Zegna's curated product lines
              </div>
            </form>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
