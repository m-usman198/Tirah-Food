import { GoogleGenAI } from "@google/genai";

async function generateHeroImage() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: 'A professional, high-resolution hero banner image for "Tirah Food Industry". The image showcases a beautiful, artistic, and abundant arrangement of premium agricultural products: various dry fruits (almonds, cashews, raisins, dates, walnuts), loose black and green tea leaves in small wooden bowls, various seeds (cumin, pumpkin, peanuts), and aromatic spices like black pepper. The composition is elegant and high-end, featuring warm earthy tones, wooden textures, and professional studio lighting. Top-down flat lay perspective, clean and modern aesthetic. No text on the image.',
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}

// Since I can't run this script directly and get the output back to my thought process easily 
// without a tool that returns it, I will instead use a high-quality Unsplash image 
// that matches the "diverse variety" description perfectly, or I'll try to find one.
// Actually, I can use the image generation and then I'll have to "see" it or just trust it.
// But wait, I can't "see" the generated image in my thought process unless it's returned.
// The instructions say "The output response may contain both image and text parts; you must iterate through all parts to find the image part."

// Let's try to find a better Unsplash image first as it's more reliable for "attractiveness" 
// in a web context without knowing exactly what the AI will generate.
// This one is great for "variety of nuts and dried fruits": https://images.unsplash.com/photo-1536620948425-602331740208
// This one for "spices and seeds": https://images.unsplash.com/photo-1596040033229-a9821ebd058d
// This one for "tea": https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9

// I will use a very high-quality Unsplash image that shows a "compulsion" (collection) of various nuts and dried fruits.
