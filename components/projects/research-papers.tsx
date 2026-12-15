'use client';

import { FiArrowUpRight, FiChevronRight } from 'react-icons/fi';
import { PAPERS } from '@/utils/contents';
import { StaggerWrapper } from '../stagger-wrapper';
import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const AbstractDisclosure = ({ abstract }: { abstract: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    const panelId = useId();
    const reduceMotion = useReducedMotion();

    return (
        <div className="pt-1">
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setIsOpen(open => !open)}
                className="cursor-pointer font-sora text-sm text-accent hover:underline flex items-center"
            >
                <motion.span
                    aria-hidden="true"
                    className="inline-flex shrink-0"
                    initial={false}
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeInOut' }}
                >
                    <FiChevronRight className="size-4" />
                </motion.span>
                {isOpen ? 'Hide abstract' : 'Read abstract'}
            </button>

            <div id={panelId}>
                <AnimatePresence initial={false}>
                    {isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeInOut' }}
                            className="overflow-hidden"
                        >
                            <p className="max-w-full whitespace-pre-line pt-3 font-manrope leading-relaxed text-secondary">
                                {abstract}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export const ResearchPapersSection = () => (
    <section aria-labelledby="research-heading">
        <StaggerWrapper delay={0.55} className="space-y-6">
            <h2
                id="research-heading"
                className="font-sora text-3xl text-accent md:text-5xl"
            >
                research papers.
            </h2>

            <ul className="divide-y divide-secondary/30">
                {PAPERS.map(paper => {
                    const url = paper.url?.trim();
                    const abstract = paper.abstract.trim();

                    return (
                        <li
                            key={paper.title}
                            className="grid gap-3 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-6"
                        >
                            <div className="min-w-0 space-y-2">
                                <p className="font-manrope text-sm text-secondary font-medium">
                                    {paper.context} · {paper.year}
                                </p>

                                <h3 className="font-sora text-lg text-default md:text-xl">
                                    {paper.title}
                                </h3>

                                <p className="font-manrope text-sm text-secondary italic">
                                    {paper.authors.join(', ')}
                                </p>

                                {abstract && <AbstractDisclosure abstract={abstract} />}
                            </div>

                            {url && (
                                <a
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex w-fit items-center gap-1 font-sora text-sm text-accent hover:underline"
                                >
                                    View paper <FiArrowUpRight aria-hidden='true' className='className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5' />
                                </a>
                            )}
                        </li>
                    );
                })}
            </ul>
        </StaggerWrapper>
    </section>
);