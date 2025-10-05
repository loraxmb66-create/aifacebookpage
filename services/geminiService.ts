
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generatePageDescription = async (pageName: string, pageTopic: string): Promise<string> => {
  const prompt = `Generate a compelling and engaging Facebook page 'About' section for a page named "${pageName}" that is about "${pageTopic}". The tone should be friendly, professional, and inviting. Keep it under 255 characters.`;
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error generating page description:", error);
    throw new Error("Failed to generate page description.");
  }
};

export const generateImage = async (prompt: string, aspectRatio: '1:1' | '16:9'): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt,
      config: {
        numberOfImages: 1,
        aspectRatio,
        outputMimeType: 'image/jpeg',
      }
    });
    
    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    throw new Error("No image was generated.");
  } catch (error) {
    console.error(`Error generating ${aspectRatio} image:`, error);
    throw new Error("Failed to generate image.");
  }
};

export const generateTextPost = async (pageTopic: string, userPrompt: string): Promise<string> => {
    const prompt = `You are an expert social media manager for a Facebook page about "${pageTopic}". Write an engaging text-only post based on the following idea: "${userPrompt}". Use relevant hashtags.`;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating text post:", error);
        throw new Error("Failed to generate text post.");
    }
};

export const generateImagePost = async (pageTopic: string, userPrompt: string): Promise<{ caption: string, imageUrl: string }> => {
    const captionPrompt = `You are an expert social media manager for a Facebook page about "${pageTopic}". Write a short, engaging caption for an image post about: "${userPrompt}". Include relevant hashtags.`;
    const imagePrompt = `A visually stunning, high-quality photograph for a social media post about "${userPrompt}". The theme is "${pageTopic}". Make it eye-catching and relevant.`;

    try {
        const captionPromise = ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: captionPrompt,
        });

        const imagePromise = generateImage(imagePrompt, '1:1');

        const [captionResponse, imageUrl] = await Promise.all([captionPromise, imagePromise]);
        
        return { caption: captionResponse.text, imageUrl };

    } catch (error) {
        console.error("Error generating image post:", error);
        throw new Error("Failed to generate image post.");
    }
};

export const generatePollQuestion = async (pageTopic: string, userPrompt: string): Promise<{ question: string, options: string[] }> => {
    const prompt = `You are a social media manager for a page about "${pageTopic}". Create an engaging poll question based on this idea: "${userPrompt}". Provide 2 to 4 relevant and interesting options for users to vote on.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        question: { type: Type.STRING, description: "The poll question." },
                        options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "An array of 2 to 4 poll options."
                        }
                    },
                    required: ["question", "options"]
                }
            }
        });
        
        return JSON.parse(response.text);
    } catch (error) {
        console.error("Error generating poll question:", error);
        throw new Error("Failed to generate poll question.");
    }
};


export const generateEventAnnouncement = async (pageTopic: string, userPrompt: string): Promise<{ title: string, description: string }> => {
    const prompt = `As a social media manager for a page on "${pageTopic}", create a Facebook event announcement from this prompt: "${userPrompt}". Generate a catchy event title and a detailed event description with all necessary information.`;
    try {
         const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING, description: "The catchy title of the event." },
                        description: { type: Type.STRING, description: "A detailed description of the event, including what to expect, date/time if mentioned, location, etc." }
                    },
                    required: ["title", "description"]
                }
            }
        });

        return JSON.parse(response.text);
    } catch (error) {
        console.error("Error generating event announcement:", error);
        throw new Error("Failed to generate event announcement.");
    }
};
