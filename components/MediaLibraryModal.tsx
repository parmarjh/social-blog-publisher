
import React, { useEffect } from 'react';
import type { MediaItem } from '../types';
import { TrashIcon } from './icons/EditorIcons';

interface MediaLibraryModalProps {
    mediaItems: MediaItem[];
    onClose: () => void;
    onSelectImage: (imageUrl: string) => void;
    onDeleteImage: (mediaId: string) => void;
}

export const MediaLibraryModal: React.FC<MediaLibraryModalProps> = ({ mediaItems, onClose, onSelectImage, onDeleteImage }) => {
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

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
            <div 
                className="bg-gray-800 border border-gray-700 rounded-xl shadow-2xl w-full max-w-4xl h-full max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h2 className="text-xl font-bold text-cyan-400">Media Library</h2>
                    <button onClick={onClose} className="p-1 text-gray-400 hover:text-white transition rounded-full hover:bg-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="flex-grow p-6 overflow-y-auto bg-gray-900 rounded-b-xl">
                    {mediaItems.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {mediaItems.map(item => (
                                <div key={item.id} className="relative group aspect-square">
                                    <button 
                                        onClick={() => onSelectImage(item.url)} 
                                        className="w-full h-full bg-gray-700 rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500"
                                    >
                                        <img src={item.url} alt="Media library item" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <span className="text-white font-semibold">Select</span>
                                        </div>
                                    </button>
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); onDeleteImage(item.id); }}
                                        className="absolute top-2 right-2 p-1.5 bg-gray-800/70 rounded-full text-red-400 hover:bg-red-500 hover:text-white transition opacity-0 group-hover:opacity-100"
                                        aria-label="Delete image"
                                    >
                                        <span className="w-5 h-5 block"><TrashIcon /></span>
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mb-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                            </svg>
                            <p className="text-lg font-semibold">Your Media Library is empty.</p>
                            <p className="text-sm">Upload or generate an image to add it here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
