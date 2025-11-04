import React from 'react';
import { FacebookIcon, LinkedInIcon, MediumIcon, XIcon, WhatsAppIcon, TelegramIcon } from './icons/PlatformIcons';
import { GithubIcon } from './icons/GithubIcon';

const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/jhparmar', icon: <LinkedInIcon /> },
    { name: 'Medium', url: 'https://jhparmar.medium.com/', icon: <MediumIcon /> },
    { name: 'GitHub', url: 'https://www.github.com/parmarjh', icon: <GithubIcon /> },
    { name: 'X', url: 'https://x.com/parmarjatin4911', icon: <XIcon /> },
    { name: 'Facebook', url: 'https://www.facebook.com/prmrj3', icon: <FacebookIcon /> },
    { name: 'WhatsApp', url: 'https://wa.me/qr/SAP6LHQWK3V2I1', icon: <WhatsAppIcon /> },
    { name: 'Telegram', url: 'https://t.me/jhparmar', icon: <TelegramIcon /> },
];

interface FooterProps {
    draftsCount: number;
    enabledPlatformsCount: number;
}

export const Footer: React.FC<FooterProps> = ({ draftsCount, enabledPlatformsCount }) => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-12 py-6">
      <div className="container mx-auto px-4 text-center text-gray-400">
        <div className="mb-4 pt-4 border-t border-gray-700/50 flex justify-center items-center gap-6 text-sm">
            <div className="text-center">
                <span className="font-bold text-lg text-white">{draftsCount}</span>
                <span className="ml-1 text-gray-400">Saved Drafts</span>
            </div>
            <div className="w-px h-6 bg-gray-700"></div>
            <div className="text-center">
                <span className="font-bold text-lg text-white">{enabledPlatformsCount}</span>
                <span className="ml-1 text-gray-400">Enabled Platforms</span>
            </div>
        </div>
        <p>Created with the idea from Jatin Kumar Parmar's post.</p>
        <div className="flex justify-center space-x-6 mt-4">
            {socialLinks.map(link => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" title={link.name} className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                    <span className="sr-only">{link.name}</span>
                    <div className="w-6 h-6">{link.icon}</div>
                </a>
            ))}
        </div>
        <p className="mt-4 text-sm">&copy; {new Date().getFullYear()} Social Blog Publisher. All Rights Reserved.</p>
      </div>
    </footer>
  );
};