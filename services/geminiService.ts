import { GoogleGenAI } from "@google/genai";
import { TOON_STYLES, ToonStyleId } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const MODEL_NAME = 'gemini-2.5-flash-image';

/**
 * Generates a cartoon version of the uploaded image using a "Feature Extraction & Style Transfer" approach via prompting.
 */
export const generateToonVersion = async (
  imageBase64: string,
  styleId: ToonStyleId
): Promise<string> => {
  try {
    const styleConfig = TOON_STYLES.find(s => s.id === styleId);
    if (!styleConfig) throw new Error("Style not found");

    // We construct a prompt that mimics a Hybrid Feature Extraction & Domain Adaptation Pipeline
    const prompt = `
      ROLE: You are an advanced Computer Vision and Style Transfer AI.
      
      TASK: Execute a style transfer pipeline on the input image to map it to the "${styleConfig.label}" domain.

      PHASE 1: HYBRID FEATURE EXTRACTION
      A. Geometric Analysis (Landmarks):
         - Analyze facial landmarks (inter-eye distance, jawline shape, nose bridge).
         - Determine face shape (oval, square, round).
      B. Texture & Attribute Analysis:
         - Extract skin tone, hair texture/color, and lighting conditions.
         - Identify clothing and accessories (glasses, hats).
      C. Expression Analysis:
         - Detect the micro-expression and emotional state (valence/arousal) to maintain the "vibe".

      PHASE 2: DOMAIN ADAPTATION (The Style Gap)
      Apply the following rules to bridge the gap between the Real World Domain and the Target Domain:
      ${styleConfig.promptModifier}

      PHASE 3: GENERATION
      Synthesize the final image.
      - Strictly adhere to the rendering style (2D Cel-shaded, 3D Render, Paper Cutout, etc.).
      - Maintain identity recognizability while conforming to the abstract geometry of the target style.
      - Output strictly the image.
    `;

    // Clean base64 string if it has the data prefix
    const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanBase64,
            },
          },
        ],
      },
      config: {
        imageConfig: {
            aspectRatio: '1:1',
        }
      },
    });

    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("No content generated");
    }

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Toon generation failed:", error);
    throw error;
  }
};