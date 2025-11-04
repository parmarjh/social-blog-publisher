import React, { useState, useEffect, useRef } from 'react';
import type { ChatMessage } from '../types';
import { SparklesIcon, SpinnerIcon } from './icons/EditorIcons';
import { GeminiIcon } from './icons/AIIcons';

interface ChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    messages: ChatMessage[];
    onSendMessage: (message: string) => Promise<void>;
}

export const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, messages, onSendMessage }) => {
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            const handleKeyDown = (event: KeyboardEvent) => {
                if (event.key === 'Escape') {
                    onClose();
                }
            };
            document.addEventListener('keydown', handleKeyDown);
            scrollToBottom();
            return () => {
                document.body.style.overflow = 'unset';
                document.removeEventListener('keydown', handleKeyDown);
            };
        }
    }, [isOpen, onClose]);

    useEffect(scrollToBottom, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;
        
        const messageToSend = input;
        setInput('');
        setIsLoading(true);
        await onSendMessage(messageToSend);
        setIsLoading(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-black/70 backdrop-blur-sm p-0 sm:p-4" onClick={onClose}>
            <div 
                className="bg-gray-800 border border-gray-700 rounded-t-xl sm:rounded-xl shadow-2xl w-full max-w-2xl h-full max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <div className="flex items-center gap-2">
                         <span className="w-6 h-6 text-cyan-400"><SparklesIcon/></span>
                         <h2 className="text-xl font-bold text-cyan-400">AI Assistant</h2>
                    </div>
                    <button onClick={onClose} className="p-1 text-gray-400 hover:text-white transition rounded-full hover:bg-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="flex-grow p-4 overflow-y-auto bg-gray-900 space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                            {msg.role === 'model' && (
                                <div className="w-8 h-8 flex-shrink-0 bg-gray-700 rounded-full flex items-center justify-center">
                                    <span className="w-5 h-5 text-purple-400"><GeminiIcon/></span>
                                </div>
                            )}
                            <div className={`max-w-md p-3 rounded-xl ${msg.role === 'user' ? 'bg-cyan-600 text-white' : 'bg-gray-700 text-gray-200'}`}>
                                <p className="text-sm" dangerouslySetInnerHTML={{ __html: msg.content.replace(/\n/g, '<br />') }} />
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                         <div className="flex gap-3">
                            <div className="w-8 h-8 flex-shrink-0 bg-gray-700 rounded-full flex items-center justify-center">
                                <span className="w-5 h-5 text-purple-400 animate-pulse"><GeminiIcon/></span>
                            </div>
                             <div className="max-w-md p-3 rounded-xl bg-gray-700 text-gray-200">
                                <div className="flex items-center gap-2">
                                    <span className="w-4 h-4 animate-spin"><SpinnerIcon /></span>
                                    <span className="text-sm text-gray-400">Thinking...</span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                <div className="p-4 bg-gray-800/80 border-t border-gray-700">
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about your post or suggest an idea..."
                            disabled={isLoading}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition disabled:opacity-50"
                        />
                        <button 
                            type="submit" 
                            disabled={!input.trim() || isLoading}
                            className="px-4 py-2 text-sm font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 transition disabled:bg-gray-500 disabled:cursor-not-allowed"
                        >
                            Send
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};