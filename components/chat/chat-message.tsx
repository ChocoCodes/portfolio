import { UIMessage } from '@ai-sdk/react';
import clsx from 'clsx';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import { TypingIndicator } from './typing-indicator';

interface ChatMessageProps {
    sender: "John O." | "me";
    messages: UIMessage;
    isTyping?: boolean;
}

export const ChatMessage = ({ sender, messages, isTyping }: ChatMessageProps) => {
    return (
        <div 
            className={clsx(
                'flex flex-col gap-1', 
                {
                    'items-start': sender === "John O.",
                    'items-end': sender !== "John O."
                }
            )}
        >
            { sender === "John O." && (
                <div className="flex gap-3 items-center text-default">
                    <div className="relative w-7 h-7">
                        <Image 
                            src="/img/profile-octavio.jpg" 
                            className="object-cover rounded-full" 
                            alt="Image of John Octavio" 
                            sizes="28px"
                            fill
                        />
                    </div>
                    <p className='text-sm'>{ sender }</p>
                </div>
            )}
            <div 
                className={clsx(
                    'max-w-9/10 rounded-sm p-2 flex flex-col gap-1',
                    { 
                        'text-default': sender == 'John O.',
                        'bg-accent text-background': sender !== "John O."
                    }
                )}
            >
                {isTyping ? <TypingIndicator /> : (
                    messages.parts.map((part, index) => {
                        switch(part.type) {
                            case 'text':
                                return (
                                    <div 
                                        key={ index }
                                        className="min-w-0 space-y-2 text-sm leading-relaxed wrap-anywhere
                                            [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-5 [&_ol]:pl-5
                                            [&_li+li]:mt-1 [&_a]:underline
                                            [&_h1]:font-semibold [&_h2]:font-semibold [&_h3]:font-semibold
                                            [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-default/5 [&_pre]:p-2
                                            [&_code]:font-mono"
                                    >
                                        <ReactMarkdown>
                                            { part.text }
                                        </ReactMarkdown>
                                    </div>
                                )
                            default:
                                return null;
                        }
                }))
                }
            </div>
        </div>
    );
}