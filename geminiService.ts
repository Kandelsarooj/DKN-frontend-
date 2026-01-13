
import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const summarizeAsset = async (content: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a world-class technical consultant. Summarize the following complex technical content in exactly two high-impact, professional sentences for an executive dashboard: ${content}`,
    });
    return response.text || "Summary unavailable.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI Synthesis currently offline.";
  }
};

export const generateSpeech = async (text: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Speak this summary clearly: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });
    
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio || null;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
};

export const searchGlobalIntelligence = async (query: string): Promise<{ text: string, sources: any[] }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User Query for Velion Dynamics Intelligence: ${query}. Provide a comprehensive answer using Google Search for latest market trends.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || 'Source',
      uri: chunk.web?.uri || '#'
    })) || [];

    return {
      text: response.text || "No intelligence found.",
      sources
    };
  } catch (error) {
    return { text: "Search service temporarily unavailable.", sources: [] };
  }
};

export const getRegionalIntelligence = async (region: string): Promise<{ text: string, maps: any[] }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the technology consulting landscape and project logistics in ${region}. Mention key tech hubs and infrastructure.`,
      config: {
        tools: [{ googleMaps: {} }],
      },
    });

    const maps = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.maps?.title || 'Location',
      uri: chunk.maps?.uri || '#'
    })) || [];

    return {
      text: response.text || "Regional analysis unavailable.",
      maps
    };
  } catch (error) {
    return { text: "Maps grounding error.", maps: [] };
  }
};

export const auditAssetQuality = async (title: string, content: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Technical Quality Audit:
      Title: ${title}
      Body: ${content}
      
      Perform a deep technical audit:
      1. Is it 'Canonical' (Industry Leading) or just standard?
      2. Identify any compliance or data privacy gaps.
      3. Give one 'Golden Rule' improvement.
      Format: Professional bullet points.`,
    });
    return response.text || "Audit report could not be generated.";
  } catch (error) {
    return "Error performing automated quality audit.";
  }
};
