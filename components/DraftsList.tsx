import React from 'react';
import type { Draft } from '../types';
import { PencilIcon, TrashIcon } from './icons/EditorIcons';

interface DraftsListProps {
  drafts: Draft[];
  onLoad: (draftId: string) => void;
  onDelete: (draftId: string) => void;
  editingId: string | null;
}

export const DraftsList: React.FC<DraftsListProps> = ({ drafts, onLoad, onDelete, editingId }) => {
    if (drafts.length === 0) {
        return null;
    }

  return (
    <div className="mt-8 bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
      <h2 className="text-2xl font-bold mb-4 text-cyan-400">My Drafts</h2>
      <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
        {drafts.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(draft => (
          <div
            key={draft.id}
            className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
              editingId === draft.id ? 'bg-cyan-900/50 ring-2 ring-cyan-500' : 'bg-gray-900/70 hover:bg-gray-700/50'
            }`}
          >
            <div>
              <p className="font-semibold text-white truncate max-w-xs md:max-w-md lg:max-w-lg">{draft.title || 'Untitled Draft'}</p>
              <p className="text-xs text-gray-400">
                Last saved: {new Date(draft.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="flex items-center space-x-2 flex-shrink-0">
              <button 
                onClick={() => onLoad(draft.id)} 
                className="p-2 text-gray-300 hover:text-cyan-400 rounded-full hover:bg-gray-600 transition"
                aria-label="Load draft"
                title="Load draft"
              >
                <span className="w-5 h-5 block"><PencilIcon/></span>
              </button>
              <button 
                onClick={() => onDelete(draft.id)} 
                className="p-2 text-gray-300 hover:text-red-400 rounded-full hover:bg-gray-600 transition"
                aria-label="Delete draft"
                title="Delete draft"
              >
                <span className="w-5 h-5 block"><TrashIcon/></span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};