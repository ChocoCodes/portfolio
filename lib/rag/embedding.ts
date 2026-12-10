import { embed, embedMany } from "ai";
import { model, providerOpts } from "../models";

// Query to embedding
export async function generateEmbedding(text: string) {
    const { embedding } = await embed({
        model,
        value: `task: question answering | query: ${text}`,
        providerOptions: providerOpts,
    });

    return embedding;
}

// Documents/Chunks to embedding
export async function generateEmbeddings(texts: string[]) {
    const { embeddings } = await embedMany({
        model,
        values: texts.map(text => `title: none | text: ${text}`),
        providerOptions: providerOpts
    });

    return embeddings;
}