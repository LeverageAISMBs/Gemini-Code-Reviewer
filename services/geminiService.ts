
import { GoogleGenAI, Type } from "@google/genai";
import type { ReviewResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development; in the target environment, the key is expected to be present.
  console.warn("API_KEY environment variable not set. Using a placeholder.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY" });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        feedback: {
            type: Type.STRING,
            description: "Detailed, constructive feedback on the code, formatted with markdown (e.g., bullet points for clarity)."
        },
        fixedCode: {
            type: Type.STRING,
            description: "The complete, rewritten version of the code with all improvements applied."
        },
    },
    required: ["feedback", "fixedCode"],
};

export const reviewCode = async (code: string, language: string): Promise<ReviewResult> => {
    const prompt = `
You are an expert code reviewer and senior software engineer with 15+ years of experience. Your task is to analyze the provided code snippet, identify potential issues, and provide a rewritten, improved version. The code is written in ${language}.

Please perform the following actions:
1.  **Analyze the Code:** Thoroughly review the code for bugs, performance issues, security vulnerabilities, style inconsistencies, lack of readability, and violations of best practices for the ${language} language.
2.  **Provide Feedback:** Write clear, concise, and constructive feedback. Explain *why* certain parts of the code are problematic and what the benefits of the proposed changes are. Structure the feedback in a readable format using markdown, such as bullet points for clarity.
3.  **Rewrite the Code:** Provide a complete, rewritten version of the code that incorporates all your suggested improvements. The goal is to produce a more resilient, maintainable, and professional code structure.

The original code is:
\`\`\`${language.toLowerCase()}
${code}
\`\`\`

Your response must be a valid JSON object adhering to the provided schema. Do not include the markdown characters \`\`\`json in your response.
`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.2,
            }
        });

        const jsonString = response.text;
        // The response should be a clean JSON string, but we trim just in case.
        const parsedResult = JSON.parse(jsonString.trim());

        if (typeof parsedResult.feedback === 'string' && typeof parsedResult.fixedCode === 'string') {
            return parsedResult as ReviewResult;
        } else {
            throw new Error("Invalid JSON structure received from API.");
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        if (errorMessage.includes('API key not valid')) {
             throw new Error("The API key is invalid. Please ensure it is configured correctly.");
        }
        throw new Error(`Failed to get code review from Gemini. Details: ${errorMessage}`);
    }
};
