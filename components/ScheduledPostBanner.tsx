
import React from 'react';
import type { ScheduledPost } from '../types';
import { ClockIcon } from './icons/StatusIcons';
import { TrashIcon } from './icons/EditorIcons';

interface ScheduledPostBannerProps {
    scheduledPost: ScheduledPost;
    onCancel: (postId: string) => void;
}

export const ScheduledPostBanner: React.FC<ScheduledPostBannerProps> = ({ scheduledPost, onCancel }) => {
    return (
        <div className="bg-blue-900/50 border border-blue-700 rounded-lg p-4 flex items-center justify-between shadow-lg mb-6">
            <div className="flex items-center space-x-3">
                <div className="w-6 h-6 text-blue-300">
                    <ClockIcon />
                </div>
                <div>
                    <p className="font-semibold text-white">
                        Post scheduled for: {new Date(scheduledPost.scheduledAt).toLocaleString()} ({scheduledPost.timezone.replace(/_/g, ' ')})
                    </p>
                    <p className="text-sm text-blue-300">
                       Title: "{scheduledPost.title || 'Untitled'}"
                    </p>
                </div>
            </div>
            <button
                onClick={() => onCancel(scheduledPost.id)}
                className="p-2 text-blue-200 hover:text-white rounded-full hover:bg-blue-800 transition"
                aria-label="Cancel schedule"
                title="Cancel schedule"
            >
                <span className="w-5 h-5 block"><TrashIcon /></span>
            </button>
        </div>
    );
};