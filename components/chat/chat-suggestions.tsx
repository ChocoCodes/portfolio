import { FiArrowUpRight } from "react-icons/fi";
import { motion, useReducedMotion } from "motion/react";

const SUGGESTED_QUESTIONS = [
    "What projects has John built?",
    "Can you tell me about John?",
    "What technologies does John work with?"
];

interface ChatSuggestionsProps {
    onSelect: (question: string) => void;
}

export const ChatSuggestions = ({ onSelect }: ChatSuggestionsProps) => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div className="mt-auto flex w-full flex-col gap-1">
            {SUGGESTED_QUESTIONS.map((question, index) => (
                <motion.button
                    key={question}
                    type="button"
                    initial={{
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : 8
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        opacity: {
                            duration: shouldReduceMotion ? 0 : 0.25,
                            delay: shouldReduceMotion ? 0 : 0.15 + index * 0.08
                        },
                        y: {
                            duration: 0.25,
                            delay: 0.15 + index * 0.08,
                            ease: "easeOut"
                        },
                        scale: {
                            duration: 0.12
                        }
                    }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    onClick={() => onSelect(question)}
                    className="group flex w-full items-center gap-1 px-3 py-2 text-left text-xs text-secondary hover:cursor-pointer hover:text-default"
                >
                    <span>{question}</span>
                    <FiArrowUpRight aria-hidden='true' className="shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5" />
                </motion.button>
            ))}
        </div>
    )
}