
import { GoogleGenAI } from "@google/genai";
import { ImageQuality, AspectRatio } from '../types';

export interface GenerationParams {
  prompt: string;
  quality: ImageQuality;
  aspectRatio: AspectRatio;
  count: number;
}

/**
 * Enhances a simple prompt into a professional, hyper-realistic image generation prompt.
 */
export const enhancePrompt = async (originalPrompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ text: `Enhance this image generation prompt to be hyper-realistic, professional, and cinematic. 
      Add technical details like lighting (volumetric, cinematic), camera (85mm, f/1.8), and textures. 
      Keep it descriptive but concise. Original prompt: "${originalPrompt}"` }] }],
      config: {
        systemInstruction: "You are a world-class prompt engineer for AI image generators. Your goal is to turn simple ideas into breathtakingly detailed, hyper-realistic descriptions that emphasize lighting, texture, and atmosphere. Respond ONLY with the enhanced prompt text.",
        temperature: 0.7,
      }
    });

    return response.text?.trim() || originalPrompt;
  } catch (error) {
    console.error("Prompt Enhancement Error:", error);
    return originalPrompt;
  }
};

/**
 * Generates images using Google Gemini API.
 */
export const generateImages = async (params: GenerationParams): Promise<string[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = params.quality === ImageQuality.NORMAL ? 'gemini-2.5-flash-image' : 'gemini-3-pro-image-preview';

  const singleGenerate = async (): Promise<string | null> => {
    try {
      const response = await ai.models.generateContent({
        model: model,
        contents: [{
          parts: [{ text: params.prompt }]
        }],
        config: {
          imageConfig: {
            aspectRatio: params.aspectRatio,
            ...(model === 'gemini-3-pro-image-preview' && {
              imageSize: params.quality === ImageQuality.FOUR_K ? "4K" : "2K"
            })
          }
        }
      });

      if (!response.candidates || response.candidates.length === 0) {
        throw new Error("No candidates returned from AI engine.");
      }

      if (response.candidates[0].content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
      return null;
    } catch (err) {
      console.error("Single generation attempt failed:", err);
      throw err;
    }
  };

  try {
    const generationPromises = Array.from({ length: params.count }).map(() => singleGenerate());
    const results = await Promise.all(generationPromises);
    
    const successfulImages = results.filter((url): url is string => url !== null);

    if (successfulImages.length === 0) {
      throw new Error("AI engine failed to produce visual data.");
    }

    return successfulImages;
  } catch (error: any) {
    console.error("Gemini Batch Generation Error:", error);
    throw new Error(error.message || "The neural engine encountered an internal error. Please check your credit balance or network connection.");
  }
};
