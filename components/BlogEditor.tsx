import React, { useState, useRef, useMemo, useEffect } from 'react';
import { generateImage } from '../services/aiService';
import type { AIConfig } from '../types';
import { UploadIcon, SparklesIcon, TrashIcon, SaveIcon, PlusCircleIcon, PhotoIcon, SpinnerIcon } from './icons/EditorIcons';
import { XCircleIcon } from './icons/StatusIcons';


// Make Quill available to TypeScript since it's loaded from a script tag
declare const Quill: any;

interface BlogEditorProps {
  title: string;
  content: string;
  image: string | null;
  onTitleChange: (title: string) => void;
  onContentChange: (content: string) => void;
  onImageChange: (image: string | null) => void;
  onSaveDraft: () => void;
  onNewPost: () => void;
  isEditing: boolean;
  onShowMediaLibrary: () => void;
  aiConfig: AIConfig;
}

export const BlogEditor: React.FC<BlogEditorProps> = ({ 
    title, 
    content, 
    image, 
    onTitleChange, 
    onContentChange, 
    onImageChange,
    onSaveDraft,
    onNewPost,
    isEditing,
    onShowMediaLibrary,
    aiConfig
}) => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editorContainerRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<any>(null);

  const canSaveDraft = useMemo(() => title.trim() !== '' || content.trim() !== '', [title, content]);

  // Initialize Quill editor
  useEffect(() => {
    if (editorContainerRef.current && !quillRef.current) {
        const quill = new Quill(editorContainerRef.current, {
            theme: 'snow',
            modules: {
                toolbar: [
                    [{ 'header': [1, 2, 3, false] }],
                    ['bold', 'italic', 'underline'],
                    [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                    ['link', 'clean']
                ]
            },
            placeholder: 'Start writing your amazing content here...',
        });

        quillRef.current = quill;

        // Listener for text changes
        const textChangeHandler = (_delta: any, _oldDelta: any, source: string) => {
            if (source === 'user') {
                const editorHTML = quill.root.innerHTML;
                const emptyHTML = '<p><br></p>';
                if (editorHTML !== content) {
                    onContentChange(editorHTML === emptyHTML ? '' : editorHTML);
                }
            }
        };

        quill.on('text-change', textChangeHandler);
    }
  }, []);

  // Effect for syncing content from props (e.g., loading drafts)
  useEffect(() => {
    if (quillRef.current) {
        const editorHTML = quillRef.current.root.innerHTML;
        const contentToSet = content || ''; // Handle null/undefined content

        if (contentToSet !== editorHTML) {
            // Avoid resetting if both are effectively empty
            if (contentToSet === '' && editorHTML === '<p><br></p>') {
                return;
            }
            // Use dangerouslyPasteHTML to set the content from drafts
            quillRef.current.clipboard.dangerouslyPasteHTML(0, contentToSet);
        }
    }
  }, [content]);


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleUploadClick = () => {
      fileInputRef.current?.click();
  };

  const handleGenerateImage = async () => {
    if (!aiPrompt.trim()) {
        setGenerationError("Please enter a prompt.");
        return;
    }
    setIsGenerating(true);
    setGenerationError(null);
    try {
      const imageUrl = await generateImage(aiPrompt, aiConfig);
      onImageChange(imageUrl);
    } catch (error) {
        console.error("AI Image Generation Error:", error);
        setGenerationError(error instanceof Error ? error.message : "Failed to generate image. Please try again.");
    } finally {
        setIsGenerating(false);
    }
  };

  const handleRemoveImage = () => {
      onImageChange(null);
      if (fileInputRef.current) {
          fileInputRef.current.value = "";
      }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end space-x-2 mb-2">
         <button onClick={onNewPost} className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-gray-600 hover:bg-gray-500 transition">
             <span className="w-4 h-4"><PlusCircleIcon/></span>
             New Post
         </button>
         <button onClick={onSaveDraft} disabled={!canSaveDraft} className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-green-600 hover:bg-green-500 transition disabled:bg-gray-600 disabled:cursor-not-allowed">
            <span className="w-4 h-4"><SaveIcon/></span>
            {isEditing ? 'Update Draft' : 'Save Draft'}
         </button>
      </div>
      <div>
        <label htmlFor="blog-title" className="block text-sm font-medium text-gray-300 mb-1">
          Blog Title
        </label>
        <input
          id="blog-title"
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="My Awesome New Blog Post"
          className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
        />
      </div>
      <div>
        <label htmlFor="blog-content" className="block text-sm font-medium text-gray-300 mb-1">
          Content
        </label>
        <div ref={editorContainerRef} className="quill-editor-container" />
      </div>
      
      <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Blog Post Image (Optional)</label>
          <div className="bg-gray-900/50 mt-2 flex justify-center rounded-lg border border-dashed border-gray-600 px-6 py-10 relative">
              {image ? (
                  <div className="relative">
                      <img src={image} alt="Blog post preview" className="max-h-60 rounded-lg object-contain" />
                      <button 
                        onClick={handleRemoveImage}
                        className="absolute top-2 right-2 p-1.5 bg-gray-800/70 rounded-full text-red-400 hover:bg-gray-700 transition"
                        aria-label="Remove image"
                      >
                           <span className="w-5 h-5 block"><TrashIcon /></span>
                      </button>
                  </div>
              ) : (
                <div className="text-center w-full">
                  <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                          <input
                              ref={fileInputRef}
                              type="file"
                              className="hidden"
                              onChange={handleFileChange}
                              accept="image/png, image/jpeg, image/gif"
                          />
                          <button onClick={handleUploadClick} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-gray-700 hover:bg-gray-600 transition">
                              <span className="w-5 h-5"><UploadIcon /></span>
                              Upload Image
                          </button>
                           <button onClick={onShowMediaLibrary} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-gray-700 hover:bg-gray-600 transition">
                                <span className="w-5 h-5"><PhotoIcon /></span>
                                From Library
                            </button>
                      </div>
                      <div className="relative">
                          <div className="absolute inset-0 flex items-center" aria-hidden="true">
                              <div className="w-full border-t border-gray-700" />
                          </div>
                          <div className="relative flex justify-center">
                              <span className="bg-gray-900/50 px-2 text-sm text-gray-400">or</span>
                          </div>
                      </div>
                      <div className="space-y-2">
                           <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={aiPrompt}
                                    onChange={(e) => setAiPrompt(e.target.value)}
                                    placeholder="e.g., a robot on a skateboard"
                                    disabled={isGenerating}
                                    className="flex-grow bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-sm text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition disabled:opacity-50"
                                />
                                <button onClick={handleGenerateImage} disabled={isGenerating || !aiPrompt.trim()} className="inline-flex items-center justify-center gap-2 w-32 px-4 py-2 text-sm font-semibold rounded-md bg-cyan-600 hover:bg-cyan-500 transition disabled:bg-gray-600 disabled:cursor-not-allowed">
                                    {isGenerating ? (
                                        <span className="w-5 h-5 animate-spin"><SpinnerIcon /></span>
                                    ) : (
                                        <span className="w-5 h-5"><SparklesIcon /></span>
                                    )}
                                    {isGenerating ? 'Generating...' : 'Generate'}
                                </button>
                           </div>
                           {generationError && (
                                <div className="flex items-center justify-between p-3 mt-2 text-sm text-red-200 bg-red-900/50 border border-red-700 rounded-md" role="alert">
                                    <div className="flex items-center gap-2">
                                        <span className="w-5 h-5 text-red-400 flex-shrink-0"><XCircleIcon /></span>
                                        <span className="flex-grow">{generationError}</span>
                                    </div>
                                    <button onClick={() => setGenerationError(null)} className="p-1 rounded-full hover:bg-red-800/50 flex-shrink-0" aria-label="Dismiss error message">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                           )}
                      </div>
                  </div>
                </div>
              )}
          </div>
      </div>
    </div>
  );
};