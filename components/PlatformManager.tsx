
import React, { useState } from 'react';
import { generateText } from '../services/aiService';
import type { Credentials, Platform, PlatformConfig, AIConfig } from '../types';
import { ToggleSwitch } from './ToggleSwitch';
import { SparklesIcon } from './icons/EditorIcons';

interface PlatformManagerProps {
  credentials: Credentials;
  onCredentialsChange: (credentials: Credentials) => void;
  platformConfigs: Record<Platform, PlatformConfig>;
  onPlatformConfigChange: (platform: Platform, newConfig: Partial<PlatformConfig>) => void;
  title: string;
  content: string;
  aiConfig: AIConfig;
}

const CredentialInput: React.FC<{
  id: keyof Credentials;
  label: string;
  value: string;
  onChange: (id: keyof Credentials, value: string) => void;
  placeholder: string;
  disabled?: boolean;
}> = ({ id, label, value, onChange, placeholder, disabled=false }) => (
    <div>
        <label htmlFor={id as string} className="block text-xs font-medium text-gray-400">
            {label}
        </label>
        <input
            id={id as string}
            type="password"
            value={value}
            onChange={(e) => onChange(id, e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className="mt-1 w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-1.5 text-sm text-white focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
        />
    </div>
);

interface PlatformConfigCardProps {
    platform: Platform;
    color: string;
    config: PlatformConfig;
    onConfigChange: (platform: Platform, newConfig: Partial<PlatformConfig>) => void;
    onGenerateHashtags: (platform: Platform) => void;
    isGenerating: boolean;
    canGenerate: boolean;
    children: React.ReactNode;
}

const PlatformConfigCard: React.FC<PlatformConfigCardProps> = ({ platform, color, config, onConfigChange, onGenerateHashtags, isGenerating, canGenerate, children }) => (
    <div className={`p-3 bg-gray-900/50 rounded-lg border border-gray-700 transition-opacity ${!config.enabled && 'opacity-60'}`}>
        <div className="flex justify-between items-center mb-2">
            <h3 className={`font-semibold ${color}`}>{platform}</h3>
            <ToggleSwitch 
                checked={config.enabled}
                onChange={(enabled) => onConfigChange(platform, { enabled })}
            />
        </div>
        <div className="space-y-3">
            <div className={`space-y-2 transition-all duration-300 ease-in-out ${config.enabled ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                {children}
                <div>
                    <label htmlFor={`${platform}-tags`} className="block text-xs font-medium text-gray-400 mb-1">
                        Tags/Hashtags (optional)
                    </label>
                    <div className="flex gap-2 items-center">
                        <input
                            id={`${platform}-tags`}
                            type="text"
                            value={config.tags}
                            onChange={(e) => onConfigChange(platform, { tags: e.target.value })}
                            placeholder="e.g., #tech #development"
                            className="flex-grow w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-1.5 text-sm text-white focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition"
                        />
                        <button 
                            onClick={() => onGenerateHashtags(platform)}
                            disabled={!canGenerate || isGenerating}
                            title="Generate hashtags with AI"
                            className="flex-shrink-0 inline-flex items-center justify-center gap-1 px-2 py-1.5 text-xs font-semibold rounded-md bg-cyan-600 hover:bg-cyan-500 transition disabled:bg-gray-600 disabled:cursor-not-allowed"
                        >
                           <span className="w-4 h-4"><SparklesIcon /></span>
                           {isGenerating ? '...' : 'Generate'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export const PlatformManager: React.FC<PlatformManagerProps> = ({ credentials, onCredentialsChange, platformConfigs, onPlatformConfigChange, title, content, aiConfig }) => {
  const [isGenerating, setIsGenerating] = useState<Platform | null>(null);

  const handleCredentialChange = (id: keyof Credentials, value: string) => {
    onCredentialsChange({
      ...credentials,
      [id]: value
    });
  };

  const handleGenerateHashtags = async (platform: Platform) => {
    setIsGenerating(platform);
    
    const plainTextContent = content.replace(/<[^>]*>?/gm, '');
    const prompt = `Based on the following blog post, generate 5 relevant hashtags. Return them as a single string, separated by spaces. Each hashtag must start with '#'. Do not include any other text or explanation in your response.\n\nTitle: "${title}"\n\nContent: "${plainTextContent.substring(0, 1000)}..."`;

    try {
      const hashtags = await generateText(prompt, aiConfig);
      onPlatformConfigChange(platform, { tags: hashtags });
    } catch (error) {
      console.error("Hashtag Generation Error:", error);
      // Optionally set an error state to show in the UI, e.g. using a toast notification
    } finally {
      setIsGenerating(null);
    }
  };
  
  const canGenerate = title.trim() !== '' || content.trim() !== '';

  return (
    <div className="space-y-4">
        <PlatformConfigCard 
            platform="Facebook" 
            color="text-blue-400" 
            config={platformConfigs.Facebook} 
            onConfigChange={onPlatformConfigChange}
            onGenerateHashtags={handleGenerateHashtags}
            isGenerating={isGenerating === 'Facebook'}
            canGenerate={canGenerate}
        >
            <CredentialInput id="facebookToken" label="Access Token" value={credentials.facebookToken} onChange={handleCredentialChange} placeholder="FB Access Token" />
            <CredentialInput id="facebookPageId" label="Page ID" value={credentials.facebookPageId} onChange={handleCredentialChange} placeholder="FB Page ID" />
        </PlatformConfigCard>

        <PlatformConfigCard 
            platform="LinkedIn" 
            color="text-sky-400" 
            config={platformConfigs.LinkedIn} 
            onConfigChange={onPlatformConfigChange}
            onGenerateHashtags={handleGenerateHashtags}
            isGenerating={isGenerating === 'LinkedIn'}
            canGenerate={canGenerate}
        >
            <CredentialInput id="linkedinToken" label="Access Token" value={credentials.linkedinToken} onChange={handleCredentialChange} placeholder="LinkedIn Access Token" />
        </PlatformConfigCard>

        <PlatformConfigCard 
            platform="Medium" 
            color="text-green-400" 
            config={platformConfigs.Medium} 
            onConfigChange={onPlatformConfigChange}
            onGenerateHashtags={handleGenerateHashtags}
            isGenerating={isGenerating === 'Medium'}
            canGenerate={canGenerate}
        >
            <CredentialInput id="mediumToken" label="Access Token" value={credentials.mediumToken} onChange={handleCredentialChange} placeholder="Medium Access Token" />
            <CredentialInput id="mediumUserId" label="User ID" value={credentials.mediumUserId} onChange={handleCredentialChange} placeholder="Medium User ID" />
        </PlatformConfigCard>

        <PlatformConfigCard 
            platform="X" 
            color="text-gray-300" 
            config={platformConfigs.X} 
            onConfigChange={onPlatformConfigChange}
            onGenerateHashtags={handleGenerateHashtags}
            isGenerating={isGenerating === 'X'}
            canGenerate={canGenerate}
        >
            <CredentialInput id="xToken" label="Bearer Token" value={credentials.xToken} onChange={handleCredentialChange} placeholder="X Bearer Token" />
        </PlatformConfigCard>
    </div>
  );
};