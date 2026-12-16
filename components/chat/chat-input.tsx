"use client";

import { useState, useEffect } from 'react';
import { IoIosSend } from "react-icons/io";
import { ChatStatus } from 'ai';
import { AiOutlineLoading3Quarters } from "react-icons/ai";

interface ChatInputProps {
    onSend: (message: string) => void;
    status: ChatStatus;
}

const PLACEHOLDERS = [
    "What projects have you built?",
    "Can you tell me about yourself?",
    "What technologies do you work with?"
];

const MAX_CHAR = 500;
const N_SECS = 5;

export const ChatInput = ({ onSend, status }: ChatInputProps ) => {
    const [query, setQuery] = useState("");
    const [placeholder, setPlaceholder] = useState(PLACEHOLDERS[0]);

    // Displaying autofill questions in placeholders
    useEffect(() => {
        const interval = setInterval(() => {
            setPlaceholder(prev => {
                const rem = PLACEHOLDERS.filter(p => p !== prev);
                return rem[Math.floor(Math.random() * rem.length)];
            })
        }, N_SECS * 1000);

        return () => clearInterval(interval);
    }, []);

    const isStreaming = status === "streaming" || status === "submitted";
    const isSendDisabled = isStreaming || query.trim().length === 0;

    const handleSend = () => {
        if (query.trim().length == 0 || isStreaming) return;

        onSend(query);
        setQuery("");

    }

    // Manage Tab autocomplete and manual send (Enter)
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Tab' && query.length == 0) {
            e.preventDefault();
            setQuery(placeholder);
        }
        
        if (e.key === 'Enter' && query.length > 0 && !isStreaming) {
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
                    value={ query || "" }
                    maxLength={ MAX_CHAR }
                    onChange={ e => setQuery(e.target.value) }
                    onKeyDown={ handleKeyDown }
                    className='w-full placeholder-secondary text-default border-secondary/40 border-b p-1 focus:border-secondary focus:outline-none text-sm'
                    placeholder={ placeholder }
                />
                <button 
                    type='button'
                    aria-label="Send message"
                    className="flex h-10 w-12 items-center justify-center rounded-lg bg-accent p-2 text-xl text-background enabled:cursor-pointer enabled:hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={ handleSend }
                    disabled={ isSendDisabled }
                >
                    { isStreaming ? <AiOutlineLoading3Quarters className='animate-spin' /> : <IoIosSend /> }
                </button>
            </div>
            <div className="flex justify-between text-xs text-secondary items-center">
                <p className="px-1">
                    { query.length == 0 ? ( 
                            <span>Press <kbd className='py-0.5 px-1 bg-accent text-background rounded mx-1'>Tab</kbd> to autofill questions.</span>
                        ) 
                        : 
                        "Ask and you shall receive."
                    }
                </p>
                <p>{ query.length } / { MAX_CHAR }</p>
            </div>
        </div>
    )
}