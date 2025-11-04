import React from 'react';
import { ChatIcon } from './icons/ChatIcon';

interface ChatButtonProps {
    onClick: () => void;
}

export const ChatButton: React.FC<ChatButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="fixed bottom-6 right-6 bg-gradient-to-r from-cyan-500 to-purple-600 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform duration-200 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-400/50"
            aria-label="Open AI Assistant"
            title="Open AI Assistant"
        >
            <span className="w-8 h-8">
                <ChatIcon />
            </span>
        </button>
    );
};