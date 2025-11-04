
import React from 'react';
import type { Platform } from '../types';
import { FacebookIcon, LinkedInIcon, MediumIcon, XIcon } from './icons/PlatformIcons';
import { UserIcon } from './icons/UserIcon';

interface PlatformPreviewCardProps {
    platform: Platform;
    title: string;
    content: string;
    image: string | null;
    tags: string;
}

const platformDetails: Record<Platform, {
    icon: React.ReactNode;
    color: string;
    author: string;
    handle: string;
}> = {
    Facebook: { icon: <FacebookIcon />, color: "text-blue-400", author: "Your Page", handle: "· 1m ago" },
    LinkedIn: { icon: <LinkedInIcon />, color: "text-sky-400", author: "Your Name", handle: "· 1m" },
    Medium: { icon: <MediumIcon />, color: "text-green-400", author: "Your Name", handle: "in Your Publication · 1 min read" },
    X: { icon: <XIcon />, color: "text-gray-300", author: "Your Name", handle: "@yourhandle · 1m" },
};

const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <span className="text-cyan-400 hover:underline cursor-pointer">{children}</span>
);

export const PlatformPreviewCard: React.FC<PlatformPreviewCardProps> = ({ platform, title, content, image, tags }) => {
    const details = platformDetails[platform];

    const fullContent = tags 
        ? `${content}<p>${tags.split(/[\s,]+/).filter(Boolean).map(tag => `#${tag.replace(/#/g, '')}`).join(' ')}</p>`
        : content;

    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 w-full mx-auto animate-fade-in">
            <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center mr-3">
                    <span className="w-6 h-6 text-gray-400"><UserIcon /></span>
                </div>
                <div>
                    <p className="font-bold text-white">{details.author}</p>
                    <p className="text-xs text-gray-400">{details.handle}</p>
                </div>
                <div className={`w-6 h-6 ml-auto ${details.color}`}>
                    {details.icon}
                </div>
            </div>

            <div className="space-y-3">
                {title && <h2 className="text-xl font-bold text-white">{title}</h2>}
                
                {image && (
                    <div className="mt-3">
                        <img src={image} alt="Blog post preview" className="w-full rounded-lg object-cover border border-gray-700" />
                    </div>
                )}
                
                <div 
                    className="prose prose-sm prose-invert max-w-none text-gray-300"
                    dangerouslySetInnerHTML={{ __html: fullContent }}
                />
            </div>
            {/* Fix: Replaced non-standard `styled-jsx` syntax with a standard `<style>` tag. The `jsx` and `global` attributes are not valid in a standard React environment. */}
            <style>{`
                .prose-invert a { color: #22d3ee; }
                .prose-invert a:hover { color: #67e8f9; }
                .prose-invert strong { color: #f9fafb; }
                .prose-invert ol > li::before { color: #9ca3af; }
                .prose-invert ul > li::before { background-color: #9ca3af; }
                .prose-invert h1, .prose-invert h2, .prose-invert h3 { color: #f9fafb; }

                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};
