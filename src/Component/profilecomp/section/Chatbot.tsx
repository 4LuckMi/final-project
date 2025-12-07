import React, { useEffect, useRef, useState } from "react";
import type { ChatbotState } from "../../../store/types/chatbot";
import { messageinit, SYSTEM_INSTRUCTION } from "../../../data/chatbot";
import { GoogleGenAI } from "@google/genai";
import { AnimatePresence, motion } from "framer-motion";
import { X, MessageCircle, Sparkles, Loader2, Send } from "lucide-react";

export default function Chatbot(){
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState<ChatbotState[]>(messageinit);
    const [input, setInput] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const messageEndRef = useRef<HTMLDivElement>(null);
    
    
    const scrollToBottom = () => {
        messageEndRef.current?.scrollIntoView({ behavior: "smooth"})
    }

    useEffect(() => {
        scrollToBottom();
    }, [message, open])

    const handleSend = async () => {
        if(!input.trim().toString()) return;
        const userMessage: ChatbotState = {
            id: Date.now().toString(),
            role: 'user',
            text: input.trim()
        };
        const newMessages = [...message, userMessage];
        setMessage(newMessages);
        setInput("");
        setLoading(true);
        console.log("Status API Key:", import.meta.env.VITE_AI_API ? "DITEMUKAN" : "UNDEFINED");
        try {
            const ai = new GoogleGenAI({apiKey: import.meta.env.VITE_AI_API});
            const history = message.map(msg => ({
                role: msg.role,
                parts: [{ text: msg.text }]
            }));
            const chat = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: SYSTEM_INSTRUCTION,
                },
                history: history
            });
            const result = await chat.sendMessage({ message: userMessage.text });
            const responseText = result.text;

            const botMessage: ChatbotState = {
                id: (Date.now() + 1).toString(),
                role: 'model',
                text: responseText || "Maaf, saya mengalami kesulitan dalam memberikan jawaban saat ini."
            };

            setMessage(prevMessages => [...prevMessages, botMessage]);
        } catch (error) {
            console.error("Error fetching AI response:", error);
            const errorMessage: ChatbotState = {
                id: (Date.now() + 1).toString(),
                role: 'model',
                text: "Maaf, terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi nanti."
            };
            setMessage(prevMessages => [...prevMessages, errorMessage]);
        } finally {
            setLoading(false);
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if(e.key === 'Enter' && !e.shiftKey){
            e.preventDefault();
            handleSend();
        }
    }

    return(
        <>
        {/* Floating Action Button */}
        <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen(!open)}
            className="fixed bottom-6 right-6 z-50 p-4 bg-metallic-gold text-prime-navy rounded-full shadow-lg shadow-black/20 hover:bg-white transition-colors duration-300 flex items-center justify-center"
        >
            {open ? <X size={28} /> : <MessageCircle size={28} />}
        </motion.button>

        {/* Chat Window */}
        <AnimatePresence>
            {open && (
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="fixed bottom-24 right-6 z-50 w-[90vw] md:w-[400px] h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
            >
                {/* Header */}
                <div className="bg-prime-navy p-4 flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-metallic-gold/20 rounded-full flex items-center justify-center">
                    <Sparkles size={20} className="text-metallic-gold" />
                    </div>
                    <div>
                    <h3 className="font-serif font-bold text-white text-lg">Music Concierge</h3>
                    <p className="text-xs text-gray-400 flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Online
                    </p>
                    </div>
                </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 bg-soft-slate space-y-4">
                {message.map((msg) => (
                    <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                    <div
                        className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                            ? 'bg-strong-blue text-white rounded-br-none'
                            : 'bg-white text-charcoal-slate border border-gray-200 rounded-bl-none shadow-sm'
                        }`}
                    >
                        {msg.text}
                    </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                    <div className="bg-white p-3 rounded-2xl rounded-bl-none border border-gray-200 shadow-sm flex items-center gap-2">
                        <Loader2 size={16} className="animate-spin text-metallic-gold" />
                        <span className="text-xs text-gray-400">Sedang mengetik...</span>
                    </div>
                    </div>
                )}
                <div ref={messageEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-gray-100">
                <div className="flex gap-2">
                    <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Misal: Cari band akustik buat ultah..."
                    className="flex-1 bg-soft-slate border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-metallic-gold/50 outline-none text-prime-navy placeholder-gray-400"
                    disabled={loading}
                    />
                    <button
                    onClick={handleSend}
                    disabled={loading || !input.trim()}
                    className="bg-prime-navy text-white p-3 rounded-xl hover:bg-strong-blue disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                    <Send size={20} />
                    </button>
                </div>
                <p className="text-[10px] text-center text-gray-400 mt-2">
                    Didukung oleh Google Gemini AI
                </p>
                </div>
            </motion.div>
            )}
        </AnimatePresence>
    </>
    )
}