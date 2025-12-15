import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function POST(req: Request) {
    console.log("Debug: GEMINI_API_KEY present:", !!process.env.GEMINI_API_KEY);

    try {
        const { image } = await req.json();

        // Check for valid API Key
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
            return NextResponse.json(
                { error: "⚠️ Missing API Key! Please set GEMINI_API_KEY in .env.local" },
                { status: 500 }
            );
        }

        if (!image) {
            return NextResponse.json(
                { error: "No image provided" },
                { status: 400 }
            );
        }

        // Remove data:image/...;base64, prefix if present
        const base64Data = image.split(",")[1] || image;

        const prompt = `
     You are an agricultural expert.
     Analyze the uploaded crop image and provide:
     1. Crop type (if identifiable)
     2. Whether the plant is healthy or diseased
     3. Disease name (if any)
     4. Visible symptoms
     5. Possible causes
     6. Simple treatment
     7. Prevention tips
     Respond in strictly parsed JSON format with the following keys:
     {
       "crop": "string",
       "status": "Healthy" | "Diseased" | "Unknown",
       "disease": "string",
       "symptoms": ["string"],
       "causes": ["string"],
       "treatment": ["string"],
       "prevention": ["string"]
     }
     Do not use markdown code blocks in the response, just the raw JSON string.
     If the image is not a plant, return status "Unknown" and a polite message in "disease".
     `;

        // Generate content using new SDK
        // Construct parts for potential multi-modal input
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [
                {
                    parts: [
                        { text: prompt },
                        {
                            inlineData: {
                                mimeType: "image/jpeg",
                                data: base64Data
                            }
                        }
                    ]
                }
            ]
        });

        // In new SDK, response.text is a property or null if no text
        const text = response.text || "{}";

        // Cleanup markdown if present
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        const data = JSON.parse(cleanText);

        return NextResponse.json(data);
    } catch (error: any) {
        console.error("Gemini API Error:", error);
        return NextResponse.json(
            { error: "Failed to analyze image. Please try again." },
            { status: 500 }
        );
    }
}
