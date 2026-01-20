import { GoogleGenAI } from "@google/genai";
import { PresetStyle } from '../types';

const PROMPT_TEMPLATE = `
RKDD CIKSEL AI Preset Lightroom
You are a professional Lightroom colorist and preset developer.

Your task is NOT to edit the photo.
Your task is to ANALYZE the uploaded image and GENERATE Lightroom preset parameters only.

Analyze the image carefully:
- Lighting condition
- Exposure balance
- White balance accuracy
- Dynamic range
- Dominant colors
- Skin tone accuracy (if portrait)
- Overall mood potential

Preset style requested: {STYLE}

Style guidelines:
- Natural: clean, balanced, realistic colors
- Warm: warm highlights, soft contrast, natural skin tone
- Cool: cool temperature, clean shadows, modern look
- Moody: darker exposure, muted colors, cinematic tone
- Cinematic: soft contrast, teal shadows, warm highlights
- Portrait: soft skin, controlled contrast, natural tones
- Landscape: vibrant but realistic colors, strong depth

Generate Lightroom preset parameters compatible with Adobe Lightroom (.XMP), including:
- Exposure
- Contrast
- Highlights
- Shadows
- Whites
- Blacks
- Texture
- Clarity
- Dehaze
- Temperature
- Tint
- Vibrance
- Saturation
- Tone Curve (basic values)
- HSL (Hue, Saturation, Luminance)
- Color Grading (Shadows, Midtones, Highlights)

Rules and constraints:
- Output ONLY Lightroom preset parameters
- Do NOT include explanations, comments, or markdown
- Do NOT include XML headers or preset metadata
- Values must be realistic and professional
- Avoid extreme saturation and contrast
- Skin tones must remain natural
- Preset must be safe for print and professional use
- Compatible with Lightroom Mobile and Desktop
- Keep results consistent and reusable

Output format example:
<crs:Exposure2012>VALUE</crs:Exposure2012>

IMPORTANT:
Only output parameter lines.
Do not wrap the output as a complete .xmp file.
`;

export const generatePreset = async (
  base64Image: string,
  mimeType: string,
  style: PresetStyle
): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Construct the specific prompt
    const prompt = PROMPT_TEMPLATE.replace('{STYLE}', style);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image
            }
          },
          {
            text: prompt
          }
        ]
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated");
    }

    // Clean up any markdown code blocks if the model accidentally includes them
    let cleanedText = text.replace(/```xml/g, '').replace(/```/g, '').trim();

    return cleanedText;

  } catch (error) {
    console.error("Error generating preset:", error);
    throw error;
  }
};

export const createXmpFileContent = (parameters: string): string => {
  return `<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="Adobe XMP Core 5.6-c140 79.160451, 2017/05/06-01:08:21        ">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:crs="http://ns.adobe.com/camera-raw-settings/1.0/"
    crs:Version="11.0"
    crs:ProcessVersion="11.0"
    ${parameters}
  >
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>`;
};
