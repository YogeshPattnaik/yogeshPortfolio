'use server';
/**
 * @fileOverview An AI agent that highlights impactful projects from a user's GitHub repositories.
 *
 * - highlightImpactfulProjects - A function that takes a list of GitHub repositories and returns a list of the most impactful projects.
 * - HighlightImpactfulProjectsInput - The input type for the highlightImpactfulProjects function.
 * - HighlightImpactfulProjectsOutput - The return type for the highlightImpactfulProjects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HighlightImpactfulProjectsInputSchema = z.object({
  repositories: z
    .array(z.string())
    .describe('A list of GitHub repository URLs to analyze.'),
});
export type HighlightImpactfulProjectsInput = z.infer<
  typeof HighlightImpactfulProjectsInputSchema
>;

const HighlightImpactfulProjectsOutputSchema = z.object({
  impactfulProjects: z
    .array(z.string())
    .describe('A list of the most impactful GitHub repository URLs.'),
});
export type HighlightImpactfulProjectsOutput = z.infer<
  typeof HighlightImpactfulProjectsOutputSchema
>;

export async function highlightImpactfulProjects(
  input: HighlightImpactfulProjectsInput
): Promise<HighlightImpactfulProjectsOutput> {
  return highlightImpactfulProjectsFlow(input);
}

const analyzeRepositoryTool = ai.defineTool({
  name: 'analyzeRepository',
  description: 'Analyzes a GitHub repository to determine its impact and relevance for a software developer portfolio.',
  inputSchema: z.object({
    repoUrl: z.string().describe('The URL of the GitHub repository to analyze.'),
  }),
  outputSchema: z.object({
    isImpactful: z
      .boolean()
      .describe(
        'Whether the repository is deemed impactful and relevant for showcasing in a portfolio.'
      ),
    reason: z
      .string()
      .optional()
      .describe(
        'The reason for the determination of impact, including key technologies, contributions, or unique features.'
      ),
  }),
},
async input => {
  // Dummy implementation, replace with actual repository analysis logic
  // This function should analyze the repository and determine if it's impactful
  // based on factors like stars, forks, contributions, technologies used, etc.
  return {
    isImpactful: Math.random() > 0.5, // Simulate impactful determination
    reason: `Simulated analysis: This repository demonstrates proficiency in key technologies.`, // Simulate reason
  };
});

const prompt = ai.definePrompt({
  name: 'highlightImpactfulProjectsPrompt',
  input: {schema: HighlightImpactfulProjectsInputSchema},
  output: {schema: HighlightImpactfulProjectsOutputSchema},
  tools: [analyzeRepositoryTool],
  prompt: `You are an AI assistant helping a software developer curate their portfolio.

  The developer has provided a list of their GitHub repositories. Your task is to identify the most impactful projects that would be relevant to showcase to recruiters.
  Use the analyzeRepository tool to assess each repository and determine if it should be included in the portfolio.

  Repositories: {{{repositories}}}
  For each repository, use the analyzeRepository tool to determine its impact. Only include repositories that the tool deems impactful in the final output.
  Return a list of the URLs of the impactful projects.
  `, 
});

const highlightImpactfulProjectsFlow = ai.defineFlow(
  {
    name: 'highlightImpactfulProjectsFlow',
    inputSchema: HighlightImpactfulProjectsInputSchema,
    outputSchema: HighlightImpactfulProjectsOutputSchema,
  },
  async input => {
    const {repositories} = input;

    // Run analysis for all repositories in parallel
    const analysisPromises = repositories.map(repoUrl => 
      analyzeRepositoryTool({ repoUrl }).then(result => ({
        repoUrl,
        isImpactful: result.isImpactful
      }))
    );
    
    const analysisResults = await Promise.all(analysisPromises);
    
    // Filter for impactful projects after all analyses are complete
    const impactfulProjects = analysisResults
      .filter(result => result.isImpactful)
      .map(result => result.repoUrl);

    return {impactfulProjects};
  }
);
