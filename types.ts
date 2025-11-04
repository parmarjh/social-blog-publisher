
// FIX: Removed circular import and defined the Platform type.
export type Platform = 'Facebook' | 'LinkedIn' | 'Medium' | 'X';

export type AIProvider = 'gemini' | 'openai' | 'claude' | 'comet' | 'deepseek' | 'groq' | 'custom';

export interface Credentials {
    facebookToken: string;
    facebookPageId: string;
    linkedinToken: string;
    mediumToken: string;
    mediumUserId: string;
    xToken: string;
}

export interface PlatformConfig {
    enabled: boolean;
    tags: string;
}

export interface AIConfig {
    provider: AIProvider;
    keys: {
        openai: string;
        claude: string;
        comet: string;
        deepseek: string;
        groq: string;
    };
    custom: {
        baseUrl: string;
        model: string;
        apiKey: string;
    };
}

export interface Draft {
    id: string;
    title: string;
    content: string;
    image: string | null;
    createdAt: string; // ISO string
}

export type PostStatus = 'idle' | 'posting' | 'success' | 'failed';

export interface PostStatusInfo {
    status: PostStatus;
    message: string;
}

export interface ScheduledPost {
    id: string;
    draftId: string;
    scheduledAt: string; // ISO string
    timezone: string;
    platformConfigs: Record<Platform, PlatformConfig>;
    credentials: Credentials;
    title: string;
    content: string;
    image: string | null;
}

export interface MediaItem {
    id: string;
    url: string; // base64 data URL
    createdAt: string; // ISO string
}

export interface ChatMessage {
    role: 'user' | 'model';
    content: string;
}
