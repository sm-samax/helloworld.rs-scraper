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

    private async answer(prompt: string, instruction: string) : Promise<GenerateContentResponse> {
        return await this.ai.models.generateContent({
            model: process.env.AI_MODEL || 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: instruction
            }
        });
    }

    public async summarizeJobDescription(prompt: string) : Promise<GenerateContentResponse> {
        return this.answer(prompt, process.env.AI_JOB_DESCRIPTION_SUMMARY_INSTRUCTION ||
             'Summarize in 5 sentences what the text is about. The requirements and the job description is the most important.');
    }

    public async summarizeCompanyDescription(prompt: string) : Promise<GenerateContentResponse> {
        return this.answer(prompt, process.env.AI_COMPANY_DESCRIPTION_SUMMARY_INSTRUCTION ||
             'Summarize in 5 sentences what the text is about. Company size, business type and employee policies are more important');
    }
}
