"use client";

import { TECH_STACK } from "@/utils/contents";
import { StaggerWrapper } from '../stagger-wrapper';
import { StackTile } from './stack-tile';
import { TechStack } from "@/utils/types";

type Group = {
    type: TechStack['type']
    label: string
}

const groups: Group[] = [
    { type: 'language', label: 'languages' },
    { type: 'framework', label: 'frameworks' },
    { type: 'database', label: 'databases' },
    { type: 'tool', label: 'platforms' },
    { type: 'ai & data science', label: 'ai' },
]

export const TechStackSection = () => {
    return (
        <section 
            aria-labelledby="tech-stack-heading"
            className="w-full"
        >
            <StaggerWrapper delay={0.4} className="space-y-6"> 
                <div className="space-y-2">
                    <h2 id="tech-stack-heading" className="font-sora text-3xl text-default md:text-5xl">
                        what i <span className="text-accent">work</span> with.
                    </h2>
                    <p className="font-manrope text-base text-secondary md:text-xl">
                        My go-to stack for developing personal, academic, and experimental projects.
                    </p>
                </div>
                <div className="divide-y divide-secondary/30 border-y border-secondary/30">
                    {groups.map(({ type, label }, index) => (
                        <div
                            key={ index }
                            className="grid items-start gap-4 py-5 md:grid-cols-[15rem_1fr] md:gap-6"
                        >
                            <h3 className="font-sora text-lg text-default md:text-xl">
                                {label}
                            </h3>
                            <ul className="flex flex-wrap gap-12 items-center">
                                {TECH_STACK
                                    .filter(stack => stack.type === type)
                                    .map(stack => (
                                        <li key={stack.name}>
                                            <StackTile {...stack} />
                                        </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </StaggerWrapper>
        </section>
    )
}

