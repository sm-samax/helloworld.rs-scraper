import { GenerateContentResponse } from '@google/genai';
import { GoogleGenAI } from '@google/genai';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
    private ai: GoogleGenAI;

    constructor() {
        let apiKey = process.env.AI_API_KEY || '';

        this.ai = new GoogleGenAI({
            apiKey: apiKey,
        });
    }

    public async answer(prompt: string) : Promise<GenerateContentResponse> {
        return await this.ai.models.generateContent({
            model: process.env.AI_MODEL || 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: process.env.AI_SYSTEM_INSTRUCTION || 'No decoration, plain response, no reasoning'
            }
        });
    }
}
