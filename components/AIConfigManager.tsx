import React, { useState } from 'react';
import type { AIConfig, AIProvider } from '../types';
// FIX: Renamed component from "CustomAPI MIcon" to "CustomAPIMIcon" to be a valid identifier.
import { GeminiIcon, OpenAIIcon, ClaudeIcon, CometIcon, DeepseekIcon, GroqIcon, CustomAPIMIcon } from './icons/AIIcons';

interface AIConfigManagerProps {
    config: AIConfig;
    onConfigChange: (config: AIConfig) => void;
}

const providers: { id: AIProvider, name: string, icon: React.ReactNode }[] = [
    { id: 'gemini', name: 'Gemini', icon: <GeminiIcon /> },
    { id: 'openai', name: 'OpenAI', icon: <OpenAIIcon /> },
    { id: 'claude', name: 'Claude', icon: <ClaudeIcon /> },
    { id: 'comet', name: 'Comet', icon: <CometIcon /> },
    { id: 'deepseek', name: 'Deepseek', icon: <DeepseekIcon /> },
    { id: 'groq', name: 'Groq', icon: <GroqIcon /> },
    // FIX: Renamed component from "CustomAPI MIcon" to "CustomAPIMIcon" to be a valid identifier.
    { id: 'custom', name: 'Custom', icon: <CustomAPIMIcon /> },
];

const APIKeyInput: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}> = ({ label, value, onChange, placeholder }) => (
    <div>
        <label className="block text-xs font-medium text-gray-400">
            {label}
        </label>
        <input
            type="password"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="mt-1 w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-1.5 text-sm text-white focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition"
        />
    </div>
);

export const AIConfigManager: React.FC<AIConfigManagerProps> = ({ config, onConfigChange }) => {
    const [isOpen, setIsOpen] = useState(true);

    const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onConfigChange({ ...config, provider: e.target.value as AIProvider });
    };

    const handleKeyChange = (key: keyof AIConfig['keys'], value: string) => {
        onConfigChange({ ...config, keys: { ...config.keys, [key]: value } });
    };

    const handleCustomChange = (key: keyof AIConfig['custom'], value: string) => {
        onConfigChange({ ...config, custom: { ...config.custom, [key]: value } });
    };

    const renderProviderConfig = () => {
        switch (config.provider) {
            case 'openai':
                return <APIKeyInput label="OpenAI API Key" value={config.keys.openai} onChange={(v) => handleKeyChange('openai', v)} placeholder="sk-..." />;
            case 'claude':
                return <APIKeyInput label="Claude API Key" value={config.keys.claude} onChange={(v) => handleKeyChange('claude', v)} placeholder="claude-api-key..." />;
            case 'comet':
                return <APIKeyInput label="Comet API Key" value={config.keys.comet} onChange={(v) => handleKeyChange('comet', v)} placeholder="comet-api-key..." />;
            case 'deepseek':
                return <APIKeyInput label="Deepseek API Key" value={config.keys.deepseek} onChange={(v) => handleKeyChange('deepseek', v)} placeholder="deepseek-api-key..." />;
            case 'groq':
                return <APIKeyInput label="Groq API Key" value={config.keys.groq} onChange={(v) => handleKeyChange('groq', v)} placeholder="gsk_..." />;
            case 'custom':
                return (
                    <div className="space-y-2">
                         <APIKeyInput label="Custom API Key" value={config.custom.apiKey} onChange={(v) => handleCustomChange('apiKey', v)} placeholder="Your custom API key" />
                         <div>
                            <label className="block text-xs font-medium text-gray-400">Base URL</label>
                            <input type="text" value={config.custom.baseUrl} onChange={(e) => handleCustomChange('baseUrl', e.target.value)} placeholder="https://api.example.com/v1" className="mt-1 w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-1.5 text-sm" />
                         </div>
                         <div>
                            <label className="block text-xs font-medium text-gray-400">Model Name</label>
                            <input type="text" value={config.custom.model} onChange={(e) => handleCustomChange('model', e.target.value)} placeholder="e.g., custom-model-v1" className="mt-1 w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-1.5 text-sm" />
                         </div>
                    </div>
                );
            case 'gemini':
            default:
                return <p className="text-sm text-gray-400">Using the built-in Gemini integration. No configuration needed.</p>;
        }
    };

    return (
        <div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4"
            >
                <h2 className="text-xl font-bold text-cyan-400">AI Provider</h2>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
            </button>
            {isOpen && (
                <div className="p-4 border-t border-gray-700 space-y-4">
                    <div>
                        <label htmlFor="ai-provider" className="block text-xs font-medium text-gray-400">
                            Active Provider
                        </label>
                        <select
                            id="ai-provider"
                            value={config.provider}
                            onChange={handleProviderChange}
                            className="mt-1 w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-1.5 text-sm text-white focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition"
                        >
                            {providers.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                    </div>
                    {renderProviderConfig()}
                </div>
            )}
        </div>
    );
};