'use server';

/**
 * @fileOverview A flow to suggest names based on a description.
 *
 * - suggestNamesFromDescription - A function that suggests names based on a description.
 * - SuggestNamesFromDescriptionInput - The input type for the suggestNamesFromDescription function.
 * - SuggestNamesFromDescriptionOutput - The return type for the suggestNamesFromDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNamesFromDescriptionInputSchema = z.object({
  description: z.string().describe('The description of the desired name.'),
});
export type SuggestNamesFromDescriptionInput = z.infer<typeof SuggestNamesFromDescriptionInputSchema>;

const SuggestNamesFromDescriptionOutputSchema = z.object({
  names: z.array(z.string()).describe('An array of suggested names.'),
});
export type SuggestNamesFromDescriptionOutput = z.infer<typeof SuggestNamesFromDescriptionOutputSchema>;

export async function suggestNamesFromDescription(input: SuggestNamesFromDescriptionInput): Promise<SuggestNamesFromDescriptionOutput> {
  return suggestNamesFromDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNamesFromDescriptionPrompt',
  input: {schema: SuggestNamesFromDescriptionInputSchema},
  output: {schema: SuggestNamesFromDescriptionOutputSchema},
  prompt: `You are a naming expert. Given a description of the type of name desired, you will suggest 5 names that fit the requirements.\n\nDescription: {{{description}}}\n\nNames:`, // Ensure output is parsable as an array of strings.
});

const suggestNamesFromDescriptionFlow = ai.defineFlow(
  {
    name: 'suggestNamesFromDescriptionFlow',
    inputSchema: SuggestNamesFromDescriptionInputSchema,
    outputSchema: SuggestNamesFromDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
