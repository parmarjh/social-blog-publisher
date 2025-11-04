import { GoogleGenAI, Modality } from "@google/genai";
import type { AIConfig, ChatMessage } from "../types";

// This is a placeholder for a real image, like a loading spinner or a placeholder image.
const PLACEHOLDER_IMAGE_BASE64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkqAcAAIUAgUW0RjgAAAAASUVORK5CYII=';

/**
 * Generates text using the configured AI provider.
 * This is a simulated function for non-Gemini providers. In a real application, you would make API calls
 * to the respective services (OpenAI, Claude, etc.) using fetch.
 * @param prompt The text prompt for generation.
 * @param config The AI configuration containing the provider and keys.
 * @returns A promise that resolves to the generated text.
 */
export async function generateText(prompt: string, config: AIConfig): Promise<string> {
    console.log(`Generating text with ${config.provider} for prompt:`, prompt.substring(0, 50) + '...');

    switch (config.provider) {
        case 'gemini':
            // This uses the actual Gemini SDK
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });
                return response.text.trim();
            } catch (e) {
                console.error(e);
                throw new Error("Failed to generate text with Gemini. Check API key and configuration.");
            }

        // --- Simulated API calls for other providers ---
        case 'openai':
            if (!config.keys.openai) throw new Error("OpenAI API key is missing.");
            // Example: await fetch('https://api.openai.com/v1/completions', { ... });
            await new Promise(res => setTimeout(res, 1000));
            return "#openai #generated #hashtags #ai #demo";

        case 'claude':
            if (!config.keys.claude) throw new Error("Claude API key is missing.");
            await new Promise(res => setTimeout(res, 1000));
            return "#claude #anthropic #generative #tags #example";

        case 'groq':
            if (!config.keys.groq) throw new Error("Groq API key is missing.");
            await new Promise(res => setTimeout(res, 500)); // Groq is fast!
            return "#groq #fast #inference #ai #llama";
        
        case 'custom':
             if (!config.custom.apiKey || !config.custom.baseUrl || !config.custom.model) {
                throw new Error("Custom API configuration is incomplete.");
            }
            await new Promise(res => setTimeout(res, 1000));
            return `#customapi #${config.custom.model} #generated #flexibility`;

        default:
            // Placeholder for comet, deepseek, etc.
            await new Promise(res => setTimeout(res, 1000));
            return `#${config.provider} #generated #demo #socialmedia #tags`;
    }
}


/**
 * Generates an image using the configured AI provider.
 * This is a simulated function for non-Gemini providers.
 * @param prompt The text prompt for image generation.
 * @param config The AI configuration containing the provider and keys.
 * @returns A promise that resolves to a base64 data URL of the generated image.
 */
export async function generateImage(prompt: string, config: AIConfig): Promise<string> {
    console.log(`Generating image with ${config.provider} for prompt:`, prompt);

     switch (config.provider) {
        case 'gemini':
             try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash-image',
                    contents: { parts: [{ text: prompt }] },
                    config: { responseModalities: [Modality.IMAGE] },
                });
                for (const part of response.candidates[0].content.parts) {
                    if (part.inlineData) {
                        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                    }
                }
                throw new Error("No image data returned from Gemini API.");
            } catch (e) {
                console.error(e);
                throw new Error("Failed to generate image with Gemini. Check API key and configuration.");
            }

        // --- Simulated API calls for other providers ---
        case 'openai':
             if (!config.keys.openai) throw new Error("OpenAI API key is missing.");
             // Example: call DALL-E 3
             await new Promise(res => setTimeout(res, 2000));
             return PLACEHOLDER_IMAGE_BASE64;

        default:
            // All other providers will return a placeholder for this demo
            await new Promise(res => setTimeout(res, 2000));
             // FIX: Assert the type of config.provider to satisfy TypeScript when used as a key.
            if (config.provider !== 'custom' && !config.keys[config.provider as keyof AIConfig['keys']]) {
                 throw new Error(`${config.provider.charAt(0).toUpperCase() + config.provider.slice(1)} API key is missing.`);
            }
            if (config.provider === 'custom' && !config.custom.apiKey) {
                 throw new Error("Custom API key is missing.");
            }
            return PLACEHOLDER_IMAGE_BASE64;
     }
}

/**
 * Generates a chat response using the configured AI provider.
 * @param history The conversation history.
 * @param context The current blog post context.
 * @param config The AI configuration.
 * @returns A promise that resolves to the AI's response text.
 */
export async function generateChatResponse(
    history: ChatMessage[],
    context: { title: string, content: string },
    config: AIConfig
): Promise<string> {
    const lastMessage = history[history.length - 1];
    if (!lastMessage || lastMessage.role !== 'user') {
        return "I can only respond to user messages.";
    }

    const plainTextContent = context.content.replace(/<[^>]*>?/gm, '');
    const systemInstruction = `You are a helpful AI assistant for the 'Social Blog Publisher' app. 
        Your goal is to help users with their writing, suggest ideas, or answer questions about the app.
        Current blog post context:
        Title: "${context.title || 'Untitled'}"
        Content: "${plainTextContent.substring(0, 500)}..."
        Keep your answers concise, helpful, and formatted with markdown.`;

    console.log(`Generating chat response with ${config.provider}...`);

    switch (config.provider) {
        case 'gemini':
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                const chat = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: { systemInstruction },
                    history: history.slice(0, -1).map(msg => ({
                        role: msg.role,
                        parts: [{ text: msg.content }]
                    }))
                });
                const result = await chat.sendMessage({ message: lastMessage.content });
                return result.text;
            } catch (e) {
                console.error(e);
                throw new Error("Failed to get chat response from Gemini.");
            }
        
        // --- Simulated API calls for other providers ---
        default:
            await new Promise(res => setTimeout(res, 1200));
            if (lastMessage.content.toLowerCase().includes('title')) {
                return `Of course! Based on your content, here are a few title suggestions:\n\n*   **Suggestion 1**\n*   **Suggestion 2**\n*   **Suggestion 3**`;
            }
            // FIX: Removed redundant check for 'gemini' in the default switch case.
            return `This is a simulated response from ${config.provider}. I can help you with your blog post. What would you like to do?`;
    }
}
