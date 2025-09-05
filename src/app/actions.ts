'use server';

import { suggestNamesFromDescription, SuggestNamesFromDescriptionInput } from '@/ai/flows/suggest-names-from-description';
import { z } from 'zod';

const schema = z.object({
  description: z.string().min(10, { message: 'Description must be at least 10 characters long.' }),
});

export async function generateNamesAction(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.description?.[0] || 'Invalid input.',
      names: [],
    };
  }
  
  try {
    const input: SuggestNamesFromDescriptionInput = { description: validatedFields.data.description };
    const result = await suggestNamesFromDescription(input);
    return { names: result.names, error: null };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate names. Please try again.', names: [] };
  }
}
