import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface GenerationResult {
  imageUrl: string;
  prompt: string;
  medium: string;
}

export async function generateBrandVisuals(productDescription: string): Promise<GenerationResult[]> {
  const mediums = [
    { name: "Billboard", promptSuffix: "as a massive roadside billboard advertisement, high impact, clean typography, urban setting background" },
    { name: "Newspaper", promptSuffix: "as a black and white vintage newspaper advertisement, halftone texture, classic layout" },
    { name: "Social Post", promptSuffix: "as a vibrant Instagram social media post, modern aesthetic, lifestyle product photography, high quality" }
  ];

  const results: GenerationResult[] = [];

  for (const medium of mediums) {
    const fullPrompt = `Create a professional advertisement for a product described as: "${productDescription}". 
    The advertisement should be presented ${medium.promptSuffix}. 
    STRICT RULES: 
    1. DO NOT include any people or human figures in the image.
    2. Focus entirely on the product and its branding.
    3. Maintain visual consistency with the product's core features.
    4. High quality, professional photography style.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: fullPrompt }]
        },
        config: {
          imageConfig: {
            aspectRatio: medium.name === "Billboard" ? "16:9" : medium.name === "Social Post" ? "1:1" : "3:4"
          }
        }
      });

      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            results.push({
              imageUrl: `data:image/png;base64,${part.inlineData.data}`,
              prompt: fullPrompt,
              medium: medium.name
            });
            break;
          }
        }
      }
    } catch (error) {
      console.error(`Error generating ${medium.name}:`, error);
    }
  }

  return results;
}
