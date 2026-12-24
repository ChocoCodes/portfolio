"use client";

import { useState } from 'react';
import { FiSend, FiLoader } from "react-icons/fi";
import { ChatStatus } from 'ai';

interface ChatInputProps {
    onSend: (message: string) => void;
    status: ChatStatus;
}

const MAX_CHAR = 500;

export const ChatInput = ({ onSend, status }: ChatInputProps ) => {
    const [query, setQuery] = useState("");

    const isStreaming = status === "streaming" || status === "submitted";
    const isSendDisabled = isStreaming || query.trim().length === 0;

    const handleSend = () => {
        if (isSendDisabled) return;

        onSend(query.trim());
        setQuery("");

    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            handleSend();
        }
    }

    return (
        <div className="flex w-full flex-col py-4 px-3 border-t border-t-accent gap-2">
            <div className="w-full flex gap-4">
                <input 
                    type="text" 
                    name="query" 
                    id="query"  
                    value={ query }
                    maxLength={ MAX_CHAR }
                    onChange={ e => setQuery(e.target.value) }
                    onKeyDown={ handleKeyDown }
                    className='w-full placeholder-secondary text-default border-secondary/40 border-b p-1 focus:border-secondary focus:outline-none text-sm'
                    placeholder="Ask me anything about John..."
                />
                <button 
                    type='button'
                    aria-label="Send message"
                    className="flex h-10 w-12 items-center justify-center rounded-lg bg-accent p-2 text-xl text-background enabled:cursor-pointer enabled:hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={ handleSend }
                    disabled={ isSendDisabled }
                >
                    { isStreaming ? <FiLoader className='animate-spin' /> : <FiSend /> }
                </button>
            </div>
            <div className="flex justify-between text-xs text-secondary items-center">
                <p>AI responses may contain mistakes.</p>
                <p>{query.length} / {MAX_CHAR}</p>
            </div>
        </div>
    )
}