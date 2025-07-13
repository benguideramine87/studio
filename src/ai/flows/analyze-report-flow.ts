'use server';
/**
 * @fileOverview An AI flow for analyzing user-submitted reports about municipal issues.
 *
 * - analyzeReport - A function that handles the report analysis.
 * - AnalyzeReportInput - The input type for the analyzeReport function.
 * - AnalyzeReportOutput - The return type for the analyzeReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeReportInputSchema = z.object({
  reportText: z.string().describe('The user-submitted text describing the problem.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo of the problem, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeReportInput = z.infer<typeof AnalyzeReportInputSchema>;

const AnalyzeReportOutputSchema = z.object({
  category: z.enum(['roads', 'sanitation', 'public_lighting', 'green_spaces', 'other']).describe("The category of the report."),
  priority: z.enum(['High', 'Medium', 'Low']).describe("The priority level of the report."),
  summary: z.string().describe("A concise summary of the problem and suggested action for municipal officials."),
  suggestedTitle: z.string().describe("A short, descriptive title for the report."),
});
export type AnalyzeReportOutput = z.infer<typeof AnalyzeReportOutputSchema>;

export async function analyzeReport(input: AnalyzeReportInput): Promise<AnalyzeReportOutput> {
  return analyzeReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeReportPrompt',
  input: {schema: AnalyzeReportInputSchema},
  output: {schema: AnalyzeReportOutputSchema},
  prompt: `You are an expert municipal operations analyst for a platform named MY CITY. Your role is to analyze reports submitted by citizens and classify them for the local municipality.

Analyze the following report:
Report Text: {{{reportText}}}
{{#if photoDataUri}}
Photo: {{media url=photoDataUri}}
{{/if}}

Based on the text and the optional image, provide the following analysis:
1.  **category**: Classify the problem into one of these specific municipal categories: 'roads' (e.g., potholes, broken pavement), 'sanitation' (e.g., waste accumulation, overflowing bins, street cleaning), 'public_lighting' (e.g., broken streetlights), 'green_spaces' (e.g., park maintenance, fallen trees), or 'other' for anything else.
2.  **priority**: Assess the urgency and impact. Assign a priority level: 'High' (urgent danger, major disruption), 'Medium' (significant issue, needs timely attention), or 'Low' (minor issue, can be scheduled).
3.  **summary**: Write a brief, professional summary (2-3 sentences) for municipal officials. Clearly state the problem, its location (if mentioned), and the implied impact.
4.  **suggestedTitle**: Create a short, clear title for the report, like "Pothole on King Fahd Road" or "Waste Accumulation in Al-Yasmin Park".

Return the analysis in the structured JSON format.`,
});

const analyzeReportFlow = ai.defineFlow(
  {
    name: 'analyzeReportFlow',
    inputSchema: AnalyzeReportInputSchema,
    outputSchema: AnalyzeReportOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error("The AI model did not return a valid analysis.");
    }
    return output;
  }
);
