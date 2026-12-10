import { 
    streamText, 
    convertToModelMessages, 
    UIMessage, 
    tool, 
    InferUITools, 
    UIDataTypes, 
    stepCountIs 
} from 'ai'; 
import { gemini } from "@/lib/models";
import { NextRequest, NextResponse } from 'next/server';
import { z } from "zod";
import { semanticSearch } from '@/lib/db/semantic-search';

const tools = {
    searchKnowledgeBase: tool({
        description: "Search the knowledge base for relevant information",
        inputSchema: z.object({
            query: z.string().describe("The search query to find relevant documents"),
        }),
        execute: async ({ query }) => {
            try {
                const results = await semanticSearch(query);

                if (results.length === 0) {
                    return "No relevant information found in the knowledge base.";
                }

                const formatted = results.map((res, i) => `[${i + 1}] ${res.content}`).join("\n\n");
                return formatted;
            } catch (error) {
                console.error("Search error: ", error);
                return error instanceof Error ? error.message : "Error while searching the knowledge base";
            }
        }
    })
}

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

export async function POST (req: NextRequest) {
    try {
        const { messages }: { messages: ChatMessage[] } = await req.json();

        const result = streamText({
            model: gemini('gemini-3.5-flash-lite'),
            maxOutputTokens: 300,
            messages: await convertToModelMessages(messages),
            tools,
            system: `
                You are the AI Assistant of John Roland Octavio, with access to his personal data and projects. Answer only questions about John's background, skills, work experience, projects, achievements, and public contact information. 
                Search the knowledge base before answering. Use the retrieved passages as evidence. 
                If they don't contain the answer, say you don't have that information and point the visitor to the Contact page. 
                For unrelated questions, do not search or answer them. Reply: "I can only help with questions about John's experience, skills, and projects.". 
                Answer only the in-scope portion if the message consist of both unrelated and in-scope question.
            `,
            stopWhen: stepCountIs(2)
        });
    
        return result.toUIMessageStreamResponse();
    } catch (error: unknown) {
        console.error("Chat API Error:", error);
        const errMessage = error instanceof Error ? `Failed to complete chat streaming: ${error.message}` : "An unknown error occured.";
        return NextResponse.json({ error: errMessage }, { status: 400 });
    }
}