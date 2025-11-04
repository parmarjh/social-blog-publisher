import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BlogEditor } from './components/BlogEditor';
import { PlatformManager } from './components/PlatformManager';
import { DraftsList } from './components/DraftsList';
import { PreviewModal } from './components/PreviewModal';
import { ScheduleModal } from './components/ScheduleModal';
import { MediaLibraryModal } from './components/MediaLibraryModal';
import { ScheduledPostBanner } from './components/ScheduledPostBanner';
import { PlatformStatusCard } from './components/PlatformStatusCard';
import { AIConfigManager } from './components/AIConfigManager';
import { ChatButton } from './components/ChatButton';
import { ChatModal } from './components/ChatModal';
import { generateChatResponse } from './services/aiService';
import type { Credentials, Draft, Platform, PlatformConfig, PostStatusInfo, ScheduledPost, MediaItem, AIConfig, ChatMessage } from './types';
import { PLATFORMS } from './constants';
import { FacebookIcon, LinkedInIcon, MediumIcon, XIcon } from './components/icons/PlatformIcons';

const platformIcons: Record<Platform, React.ReactNode> = {
  Facebook: <FacebookIcon />,
  LinkedIn: <LinkedInIcon />,
  Medium: <MediumIcon />,
  X: <XIcon />,
};

const initialPlatformConfigs: Record<Platform, PlatformConfig> = {
  Facebook: { enabled: true, tags: '' },
  LinkedIn: { enabled: false, tags: '' },
  Medium: { enabled: true, tags: '' },
  X: { enabled: true, tags: '' },
};

const initialCredentials: Credentials = {
  facebookToken: '',
  facebookPageId: '',
  linkedinToken: '',
  mediumToken: '',
  mediumUserId: '',
  xToken: '',
};

const initialAIConfig: AIConfig = {
    provider: 'gemini',
    keys: {
        openai: '',
        claude: '',
        comet: '',
        deepseek: '',
        groq: '',
    },
    custom: {
        baseUrl: '',
        model: '',
        apiKey: '',
    },
};

const initialPostStatuses: Record<Platform, PostStatusInfo> = {
  Facebook: { status: 'idle', message: 'Ready to post' },
  LinkedIn: { status: 'idle', message: 'Ready to post' },
  Medium: { status: 'idle', message: 'Ready to post' },
  X: { status: 'idle', message: 'Ready to post' },
};

function App() {
  // Editor State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [editingDraftId, setEditingDraftId] = useState<string | null>(null);

  // Config State
  const [credentials, setCredentials] = useState<Credentials>(() => {
    const saved = localStorage.getItem('credentials');
    return saved ? JSON.parse(saved) : initialCredentials;
  });
  const [platformConfigs, setPlatformConfigs] = useState<Record<Platform, PlatformConfig>>(() => {
    const saved = localStorage.getItem('platformConfigs');
    return saved ? JSON.parse(saved) : initialPlatformConfigs;
  });
   const [aiConfig, setAiConfig] = useState<AIConfig>(() => {
    const saved = localStorage.getItem('aiConfig');
    return saved ? JSON.parse(saved) : initialAIConfig;
  });
  
  // Data State
  const [drafts, setDrafts] = useState<Draft[]>(() => {
    const saved = localStorage.getItem('drafts');
    return saved ? JSON.parse(saved) : [];
  });
  const [scheduledPost, setScheduledPost] = useState<ScheduledPost | null>(() => {
    const saved = localStorage.getItem('scheduledPost');
    return saved ? JSON.parse(saved) : null;
  });
  const [mediaLibrary, setMediaLibrary] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem('mediaLibrary');
    return saved ? JSON.parse(saved) : [];
  });
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('chatMessages');
    return saved ? JSON.parse(saved) : [];
  });
  
  // UI State
  const [showPreview, setShowPreview] = useState(false);
  const [showScheduler, setShowScheduler] = useState(false);
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [postStatuses, setPostStatuses] = useState(initialPostStatuses);

  // Persist state to localStorage
  useEffect(() => { localStorage.setItem('credentials', JSON.stringify(credentials)); }, [credentials]);
  useEffect(() => { localStorage.setItem('platformConfigs', JSON.stringify(platformConfigs)); }, [platformConfigs]);
  useEffect(() => { localStorage.setItem('aiConfig', JSON.stringify(aiConfig)); }, [aiConfig]);
  useEffect(() => { localStorage.setItem('drafts', JSON.stringify(drafts)); }, [drafts]);
  useEffect(() => { 
    if(scheduledPost) {
      localStorage.setItem('scheduledPost', JSON.stringify(scheduledPost));
    } else {
      localStorage.removeItem('scheduledPost');
    }
  }, [scheduledPost]);
  useEffect(() => { localStorage.setItem('mediaLibrary', JSON.stringify(mediaLibrary)); }, [mediaLibrary]);
  useEffect(() => { localStorage.setItem('chatMessages', JSON.stringify(chatMessages)); }, [chatMessages]);

  const enabledPlatforms = useMemo(() => PLATFORMS.filter(p => platformConfigs[p.name].enabled), [platformConfigs]);
  const canPublish = useMemo(() => (title.trim() !== '' || content.trim() !== '') && enabledPlatforms.length > 0, [title, content, enabledPlatforms]);

  const handleImageChange = (newImage: string | null) => {
    if (newImage && !mediaLibrary.some(item => item.url === newImage)) {
        const newMediaItem: MediaItem = {
            id: crypto.randomUUID(),
            url: newImage,
            createdAt: new Date().toISOString()
        };
        setMediaLibrary(prev => [newMediaItem, ...prev].sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
    setImage(newImage);
  };

  const handleDeleteFromLibrary = (mediaId: string) => {
    const itemToDelete = mediaLibrary.find(item => item.id === mediaId);
    if (itemToDelete && image === itemToDelete.url) {
      setImage(null);
    }
    setMediaLibrary(prev => prev.filter(item => item.id !== mediaId));
  };

  const handleNewPost = useCallback(() => {
    setTitle('');
    setContent('');
    setImage(null);
    setEditingDraftId(null);
  }, []);

  const handleSaveDraft = useCallback(() => {
    if (editingDraftId) {
      setDrafts(drafts.map(d => d.id === editingDraftId ? { ...d, title, content, image, createdAt: new Date().toISOString() } : d));
    } else {
      const newDraft: Draft = { id: crypto.randomUUID(), title, content, image, createdAt: new Date().toISOString() };
      setDrafts([...drafts, newDraft]);
      setEditingDraftId(newDraft.id);
    }
  }, [editingDraftId, title, content, image, drafts]);

  const handleLoadDraft = useCallback((draftId: string) => {
    const draft = drafts.find(d => d.id === draftId);
    if (draft) {
      setTitle(draft.title);
      setContent(draft.content);
      setImage(draft.image);
      setEditingDraftId(draft.id);
    }
  }, [drafts]);

  const handleDeleteDraft = useCallback((draftId: string) => {
    setDrafts(drafts.filter(d => d.id !== draftId));
    if (editingDraftId === draftId) {
      handleNewPost();
    }
  }, [drafts, editingDraftId, handleNewPost]);

  const handlePublish = async () => {
    setPostStatuses(initialPostStatuses);
    const platformsToPost = enabledPlatforms.map(p => p.name);

    platformsToPost.forEach(platform => {
        setPostStatuses(prev => ({ ...prev, [platform]: { status: 'posting', message: 'Publishing...' } }));
    });
    
    // Simulate API calls
    for (const platform of platformsToPost) {
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
        const isSuccess = Math.random() > 0.2; // 80% success rate
        setPostStatuses(prev => ({
            ...prev,
            [platform]: {
                status: isSuccess ? 'success' : 'failed',
                message: isSuccess ? 'Successfully published!' : 'Failed to publish.',
            }
        }));
    }
  };

  const handleSchedulePost = (date: Date, timezone: string) => {
    const newScheduledPost: ScheduledPost = {
        id: crypto.randomUUID(),
        draftId: editingDraftId || '',
        scheduledAt: date.toISOString(),
        timezone,
        platformConfigs,
        credentials,
        title,
        content,
        image
    };
    setScheduledPost(newScheduledPost);
    setShowScheduler(false);
  };
  
  const handleCancelSchedule = () => {
    setScheduledPost(null);
  };

  const handleSendMessage = async (message: string) => {
    const newUserMessage: ChatMessage = { role: 'user', content: message };
    const currentMessages = [...chatMessages, newUserMessage];
    setChatMessages(currentMessages);

    try {
      const response = await generateChatResponse(currentMessages, { title, content }, aiConfig);
      setChatMessages(prev => [...prev, { role: 'model', content: response }]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Sorry, I couldn't get a response.";
      setChatMessages(prev => [...prev, { role: 'model', content: `Error: ${errorMessage}` }]);
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Main Content Column */}
          <div className="w-full lg:w-2/3 space-y-8">
            <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
              {scheduledPost && <ScheduledPostBanner scheduledPost={scheduledPost} onCancel={handleCancelSchedule} />}
              <BlogEditor
                title={title}
                content={content}
                image={image}
                onTitleChange={setTitle}
                onContentChange={setContent}
                onImageChange={handleImageChange}
                onSaveDraft={handleSaveDraft}
                onNewPost={handleNewPost}
                isEditing={!!editingDraftId}
                onShowMediaLibrary={() => setShowMediaLibrary(true)}
                aiConfig={aiConfig}
              />
            </div>

            <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 text-cyan-400">Manage Platforms</h2>
              <PlatformManager
                credentials={credentials}
                onCredentialsChange={setCredentials}
                platformConfigs={platformConfigs}
                onPlatformConfigChange={(platform, newConfig) => {
                  setPlatformConfigs(prev => ({ ...prev, [platform]: { ...prev[platform], ...newConfig } }));
                }}
                title={title}
                content={content}
                aiConfig={aiConfig}
              />
            </div>
            
            <DraftsList 
              drafts={drafts}
              onLoad={handleLoadDraft}
              onDelete={handleDeleteDraft}
              editingId={editingDraftId}
            />
          </div>
          
          {/* Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
                  <h2 className="text-2xl font-bold mb-4 text-cyan-400">Publish</h2>
                  <div className="flex flex-col gap-4">
                      <button onClick={() => setShowPreview(true)} disabled={!canPublish} className="w-full text-center px-4 py-2 font-semibold rounded-md bg-gray-600 hover:bg-gray-500 transition disabled:bg-gray-700 disabled:cursor-not-allowed disabled:text-gray-500">
                          Preview Post
                      </button>
                       <button onClick={() => setShowScheduler(true)} disabled={!canPublish} className="w-full text-center px-4 py-2 font-semibold rounded-md bg-gray-600 hover:bg-gray-500 transition disabled:bg-gray-700 disabled:cursor-not-allowed disabled:text-gray-500">
                          Schedule Post
                      </button>
                      <button onClick={handlePublish} disabled={!canPublish} className="w-full text-center px-4 py-2 font-semibold rounded-md bg-cyan-600 hover:bg-cyan-500 transition disabled:bg-gray-700 disabled:cursor-not-allowed disabled:text-gray-500">
                          Publish Now
                      </button>
                  </div>
              </div>

               <AIConfigManager config={aiConfig} onConfigChange={setAiConfig} />
              
              {enabledPlatforms.length > 0 && (
                  <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
                      <h2 className="text-2xl font-bold mb-4 text-cyan-400">Status</h2>
                      <div className="grid grid-cols-2 gap-4">
                          {enabledPlatforms.map(p => (
                              <PlatformStatusCard
                                  key={p.name}
                                  platform={p.name}
                                  icon={platformIcons[p.name]}
                                  statusInfo={postStatuses[p.name]}
                              />
                          ))}
                      </div>
                  </div>
              )}
            </div>
          </div>
        </div>
        
        {showPreview && (
          <PreviewModal 
            title={title}
            content={content}
            image={image}
            platformConfigs={platformConfigs}
            onClose={() => setShowPreview(false)}
          />
        )}
        {showScheduler && (
            <ScheduleModal
                onClose={() => setShowScheduler(false)}
                onSchedule={handleSchedulePost}
                minDate={new Date()}
            />
        )}
        {showMediaLibrary && (
            <MediaLibraryModal
                mediaItems={mediaLibrary}
                onClose={() => setShowMediaLibrary(false)}
                onSelectImage={(imageUrl) => {
                    setImage(imageUrl);
                    setShowMediaLibrary(false);
                }}
                onDeleteImage={handleDeleteFromLibrary}
            />
        )}
        {isChatOpen && (
            <ChatModal
                isOpen={isChatOpen}
                onClose={() => setIsChatOpen(false)}
                messages={chatMessages}
                onSendMessage={handleSendMessage}
            />
        )}

      </main>
      <Footer 
        draftsCount={drafts.length}
        enabledPlatformsCount={enabledPlatforms.length}
      />
      <ChatButton onClick={() => setIsChatOpen(true)} />
    </div>
  );
}

export default App;