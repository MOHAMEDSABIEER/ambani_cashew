
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../products';

const GeminiConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: "Welcome to Ambani's Cashews. I am your Royal Concierge. How may I assist you with our curated harvest today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      // Fix: Always initialize with named parameter and process.env.API_KEY
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
      const catalogInfo = PRODUCTS.map(p => `${p.name} (${p.category} - ${p.subcategory}): ${p.pricePerKg ? '₹' + p.pricePerKg : 'Price on request'}`).join(', ');

      // Fix: Using correct model, systemInstruction, and simplified contents according to GenAI SDK guidelines.
      // Avoid setting maxOutputTokens without thinkingBudget to prevent empty responses.
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: `You are the specific product expert for "Ambani's Cashews". 
          Your ONLY source of truth is this product catalog: ${catalogInfo}.
          
          RULES:
          1. ONLY answer questions about these specific products.
          2. If a user asks about anything not in the list, politely say you can only assist with our harvest.
          3. When recommending, use the exact product names and prices from the catalog.
          4. Keep answers short, elegant, and sales-focused.`,
          temperature: 0.7,
          topP: 0.9,
        }
      });

      // Fix: Correct way to access generated text is via .text property
      const modelText = response.text || "I apologize, my connection to the estates is momentary interrupted. How else can I help?";
      setMessages(prev => [...prev, { role: 'model', text: modelText }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, I am unable to process your request at this moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[350px] h-[500px] shadow-2xl rounded-sm border border-stone-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-obsidian p-6 flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-white text-xs font-serif italic">Royal Concierge</span>
              <span className="text-gold text-[8px] font-bold uppercase tracking-widest">AI Selection Expert</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-4 no-scrollbar bg-stone-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 text-xs leading-relaxed ${m.role === 'user' ? 'bg-gold text-white rounded-tl-xl rounded-tr-xl rounded-bl-xl' : 'bg-white text-stone-700 border border-stone-100 rounded-tr-xl rounded-br-xl rounded-bl-xl shadow-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-stone-100 bg-white">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about our harvest..."
                className="w-full bg-stone-50 border-none px-4 py-3 text-xs focus:ring-1 focus:ring-gold transition-all"
              />
              <button
                onClick={handleSend}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gold p-2 hover:scale-110 transition-transform"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12L2.01 3L2 10l15 2l-15 2z" /></svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-obsidian text-gold p-4 rounded-full shadow-2xl hover:bg-gold hover:text-white transition-all transform hover:scale-110 group relative"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span className="absolute left-full ml-4 bg-white text-obsidian text-[10px] font-bold px-3 py-1.5 rounded-sm shadow-xl border border-stone-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
            Royal Concierge
          </span>
        </button>
      )}
    </div>
  );
};

export default GeminiConcierge;
