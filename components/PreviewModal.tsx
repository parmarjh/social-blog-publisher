
import React, { useState, useEffect } from 'react';
import { PlatformPreviewCard } from './PlatformPreviewCard';
import type { Platform, PlatformConfig } from '../types';
import { PLATFORMS } from '../constants';
import { FacebookIcon, LinkedInIcon, MediumIcon, XIcon } from './icons/PlatformIcons';

interface PreviewModalProps {
    title: string;
    content: string;
    image: string | null;
    platformConfigs: Record<Platform, PlatformConfig>;
    onClose: () => void;
}

const platformIcons: Record<Platform, React.ReactNode> = {
    Facebook: <FacebookIcon />,
    LinkedIn: <LinkedInIcon />,
    Medium: <MediumIcon />,
    X: <XIcon />,
};

export const PreviewModal: React.FC<PreviewModalProps> = ({ title, content, image, platformConfigs, onClose }) => {
    const [activeTab, setActiveTab] = useState<Platform>('Facebook');

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = 'unset';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    const enabledPlatforms = PLATFORMS.filter(p => platformConfigs[p.name].enabled);

    useEffect(() => {
        if(enabledPlatforms.length > 0 && !enabledPlatforms.some(p => p.name === activeTab)) {
            setActiveTab(enabledPlatforms[0].name);
        }
    }, [platformConfigs, activeTab, enabledPlatforms]);


    if (enabledPlatforms.length === 0) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={onClose}>
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 text-center" onClick={e => e.stopPropagation()}>
                    <h2 className="text-xl font-bold text-white mb-4">No Platforms Enabled</h2>
                    <p className="text-gray-400">Enable at least one platform to see a preview.</p>
                    <button onClick={onClose} className="mt-6 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 rounded-lg font-semibold">
                        Close
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
            <div 
                className="bg-gray-800 border border-gray-700 rounded-xl shadow-2xl w-full max-w-4xl h-full max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h2 className="text-xl font-bold text-cyan-400">Platform Previews</h2>
                    <button onClick={onClose} className="p-1 text-gray-400 hover:text-white transition rounded-full hover:bg-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="border-b border-gray-700">
                    <nav className="flex space-x-2 p-2" aria-label="Tabs">
                        {enabledPlatforms.map((platform) => (
                            <button
                                key={platform.name}
                                onClick={() => setActiveTab(platform.name)}
                                className={`
                                    flex items-center gap-2 px-3 py-2 font-medium text-sm rounded-md transition
                                    ${activeTab === platform.name
                                        ? 'bg-cyan-500 text-white'
                                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                    }
                                `}
                            >
                                <span className="w-5 h-5">{platformIcons[platform.name]}</span>
                                {platform.name}
                            </button>
                        ))}
                    </nav>
                </div>
                <div className="flex-grow p-6 overflow-y-auto bg-gray-900 rounded-b-xl">
                   <PlatformPreviewCard 
                     platform={activeTab}
                     title={title}
                     content={content}
                     image={image}
                     tags={platformConfigs[activeTab].tags}
                   />
                </div>
            </div>
        </div>
    );
};
