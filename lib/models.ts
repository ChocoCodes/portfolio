import { createGoogleGenerativeAI } from '@ai-sdk/google';

export const gemini = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
})

export const model = gemini.embedding('gemini-embedding-2');

export const providerOpts = {
    google: { outputDimensionality: 1536 }
};