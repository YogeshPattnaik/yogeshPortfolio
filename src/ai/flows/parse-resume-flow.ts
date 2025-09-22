'use server';
/**
 * @fileOverview An AI agent that parses a resume PDF and extracts structured data.
 *
 * - parseResume - A function that takes a resume PDF and returns structured data about skills, experience, and education.
 * - ParseResumeInput - The TypeScript type for the input data.
 * - ResumeData - The TypeScript type for the resume data.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { ResumeDataSchema, type ResumeData } from '@/ai/schemas/resume-data';

const ParseResumeInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The resume PDF file, encoded as a data URI. Expected format: 'data:application/pdf;base64,<encoded_data>'."
    ),
});
export type ParseResumeInput = z.infer<typeof ParseResumeInputSchema>;

export async function parseResume(input: ParseResumeInput): Promise<ResumeData> {
  return parseResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'parseResumePrompt',
  input: {schema: ParseResumeInputSchema},
  output: {schema: ResumeDataSchema},
  prompt: `You are an expert resume parser. Analyze the provided resume document and extract the user's work experience, education history, and a list of their skills.
  
  Please ensure the output is structured according to the provided JSON schema. For IDs, please provide sequential numbers starting from 1 for each category.

  Resume Document: {{media url=resumeDataUri}}
  `,
});

const parseResumeFlow = ai.defineFlow(
  {
    name: 'parseResumeFlow',
    inputSchema: ParseResumeInputSchema,
    outputSchema: ResumeDataSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error("Failed to parse resume. The AI model did not return any output.");
    }
    return output;
  }
);
