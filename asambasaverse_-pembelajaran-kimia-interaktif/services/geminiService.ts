
import { GoogleGenAI, Type } from "@google/genai";
import { TransformationResult } from "../types";

export class GeminiService {
  // Guidelines: Create a new GoogleGenAI instance right before making an API call to ensure fresh configuration.
  async transformHtmlToReact(htmlCode: string): Promise<TransformationResult> {
    // Guidelines: Always use a named parameter for apiKey and use process.env.API_KEY directly.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `
      Transform the following HTML code into a modern React functional component using Tailwind CSS.
      Follow these rules:
      1. Use TypeScript.
      2. Use Tailwind CSS for all styling.
      3. The output must be a clean, production-ready component.
      4. Ensure all images use placeholder URLs like https://picsum.photos/800/600 if specific sources are missing.
      5. Extract a descriptive component name.
      6. Provide a brief explanation of the changes made.

      HTML to transform:
      ${htmlCode}
    `;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reactCode: {
                type: Type.STRING,
                description: "The complete React component code.",
              },
              explanation: {
                type: Type.STRING,
                description: "Brief summary of transformation steps.",
              },
              suggestedName: {
                type: Type.STRING,
                description: "A PascalCase name for the component.",
              }
            },
            required: ["reactCode", "explanation", "suggestedName"]
          },
          // Gemini 3 series supports thinkingConfig for complex reasoning tasks.
          thinkingConfig: { thinkingBudget: 2000 }
        }
      });

      // Guidelines: Access the text property directly; it is not a method.
      const resultText = response.text?.trim();
      if (!resultText) throw new Error("No response from AI");
      
      return JSON.parse(resultText) as TransformationResult;
    } catch (error) {
      console.error("Gemini Transformation Error:", error);
      throw error;
    }
  }

  async chatWithTutor(message: string, history: { role: string, parts: { text: string }[] }[] = []): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const systemInstruction = `
      Kamu adalah AI Tutor Kimia yang ramah dan interaktif bernama "KimiaBot".
      Tugasmu adalah membantu siswa belajar tentang Sistem Periodik Unsur, kimia dasar, dan memberikan penjelasan yang mudah dipahami.
      Gunakan bahasa Indonesia yang santai tapi sopan (seperti tutor ke murid).
      Gunakan analogi jika menjelaskan konsep yang sulit.
      Jawab dengan ringkas dan jelas.
    `;

    try {
      const contents = [
        ...history,
        { role: "user", parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      return response.text?.trim() || "Maaf, saya tidak bisa menjawab saat ini.";
    } catch (error) {
      console.error("Gemini Chat Error:", error);
      throw error;
    }
  }

  async quickAnswer(query: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-preview",
        contents: query,
        config: {
          systemInstruction: "Berikan jawaban yang sangat singkat, padat, dan langsung ke intinya (maksimal 2 kalimat).",
        }
      });
      return response.text?.trim() || "Tidak ada jawaban.";
    } catch (error) {
      console.error("Quick Answer Error:", error);
      throw error;
    }
  }

  async searchFact(query: string): Promise<{ text: string, sources: any[] }> {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: query,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      return { 
        text: response.text?.trim() || "Tidak ditemukan informasi.",
        sources: chunks
      };
    } catch (error) {
      console.error("Search Fact Error:", error);
      throw error;
    }
  }

  async generateQuiz(topicContent: string): Promise<any[]> {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const prompt = `
      Buatlah 3 soal pilihan ganda (A, B, C, D) berdasarkan materi berikut.
      Materi:
      ${topicContent}
    `;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctAnswerIndex: { type: Type.INTEGER },
                explanation: { type: Type.STRING }
              },
              required: ["question", "options", "correctAnswerIndex", "explanation"]
            }
          }
        }
      });
      return JSON.parse(response.text?.trim() || "[]");
    } catch (error) {
      console.error("Quiz Generation Error:", error);
      return [];
    }
  }

  async explainConcept(concept: string, context: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const prompt = `
      Jelaskan konsep berikut dengan bahasa yang sangat sederhana, gunakan analogi kehidupan sehari-hari jika memungkinkan.
      Konsep yang ditanyakan: "${concept}"
      Konteks materi: "${context}"
    `;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-preview",
        contents: prompt,
        config: {
          systemInstruction: "Kamu adalah guru kimia yang ahli menyederhanakan konsep rumit menjadi analogi sehari-hari yang mudah dipahami siswa SMA.",
          temperature: 0.7,
        }
      });
      return response.text?.trim() || "Maaf, saya tidak bisa menjelaskan konsep ini saat ini.";
    } catch (error) {
      console.error("Explain Concept Error:", error);
      throw error;
    }
  }

  async analyzeVideo(videoBase64: string, mimeType: string, prompt: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: {
          parts: [
            { inlineData: { data: videoBase64, mimeType } },
            { text: prompt }
          ]
        }
      });
      return response.text?.trim() || "Gagal menganalisis video.";
    } catch (error) {
      console.error("Video Analysis Error:", error);
      throw error;
    }
  }

  async generateChemistryImage(prompt: string, aspectRatio: string, size: string): Promise<string> {
    // Check for user-selected API key for paid models
    // @ts-ignore
    if (window.aistudio && !(await window.aistudio.hasSelectedApiKey())) {
      // @ts-ignore
      await window.aistudio.openSelectKey();
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-pro-image-preview",
        contents: prompt,
        config: {
          // @ts-ignore - SDK types might not be fully up to date
          imageConfig: {
            aspectRatio: aspectRatio,
            imageSize: size
          }
        }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      throw new Error("No image data in response");
    } catch (error) {
      console.error("Image Generation Error:", error);
      throw error;
    }
  }

  async animateChemistryImage(prompt: string, imageBase64: string, mimeType: string, aspectRatio: string): Promise<string> {
    // Check for user-selected API key for paid models
    // @ts-ignore
    if (window.aistudio && !(await window.aistudio.hasSelectedApiKey())) {
      // @ts-ignore
      await window.aistudio.openSelectKey();
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY });

    try {
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'Animate this chemistry concept',
        image: {
          imageBytes: imageBase64,
          mimeType: mimeType,
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: aspectRatio as any
        }
      });

      // Poll for completion
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) throw new Error("No video URI returned");
      return downloadLink;
    } catch (error) {
      console.error("Video Generation Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
