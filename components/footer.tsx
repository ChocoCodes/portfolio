"use client";
import { motion } from 'motion/react';
import { childVariant } from '@/utils/motion-variants';
import { FiArrowUp } from 'react-icons/fi';
import { SocialLinks } from '@/components/hero/social-link';

export const Footer = () => {
    return (
        <motion.footer 
            variants={ childVariant }
            className="flex w-full flex-col gap-4 border-t border-secondary/30 py-5 font-sora text-secondary sm:flex-row sm:items-start sm:justify-between"
            initial="closed"
            animate="open"
            transition={{ delay: 0.5, duration: 0.3, ease: "easeInOut" }}
        >
            <div className="flex flex-col gap-2">
                <p className="text-lg text-default">johnrlnd</p>

                <div className="space-y-1 text-sm">
                    <p>
                        <strong className="font-semibold">“Veni. Vidi. Vici.”</strong>{' '}
                        built using Next.js, TypeScript, and Tailwind.
                    </p>
                    <p>&copy; {new Date().getFullYear()} john octavio. all rights reserved.</p>
                </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
                <a href="#top" className="group inline-flex items-center gap-2 text-sm text-accent hover:underline">
                    back to top
                    <FiArrowUp aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:-translate-y-0.5" />
                </a>
                <SocialLinks borderedIcons={false} />
            </div>
        </motion.footer>
    )
}