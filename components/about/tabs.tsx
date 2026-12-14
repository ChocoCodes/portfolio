"use client";

import Image from 'next/image';
import { useState } from 'react';
import { PROFESSIONAL_DETAILS } from '@/utils/contents';
import { StaggerWrapper } from '../stagger-wrapper';
import type { Background } from '@/utils/types';
import { formatDuration } from '@/utils/utils';

interface TabHeaderProps {
    currentTab: Background;
    setCurrentTab: (tab: Background) => void;
}

interface TabContentProps {
    currentTab: Background;
}

export const TabHeader = ({ currentTab, setCurrentTab }: TabHeaderProps) => {
    const tabs: Background[] = ['experience', 'education'];
    return (
        <div role="group" aria-label="Background category" className="flex gap-4 font-sora">
            {tabs.map(tab => (
                <button
                    key={ tab }
                    type="button"
                    aria-pressed={ currentTab === tab }
                    onClick={ () => setCurrentTab(tab) }
                    className={`cursor-pointer py-2 text-sm text-accent underline-offset-6 hover:underline md:text-xl ${
                        currentTab === tab ? 'underline' : ''
                    }`}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
};

export const TabContent = ({ currentTab }: TabContentProps) => {
    const items = PROFESSIONAL_DETAILS.filter(item => item.domain === currentTab);

    return (
        <ul className="divide-y divide-secondary/30 pt-4 md:pt-6">
            {items.map(item => (
                <li
                    key={item.organization}
                    className="grid gap-4 py-5 first:pt-2 md:grid-cols-[2fr_3fr] md:gap-6 md:py-6 md:first:pt-2"
                >
                    <div className="min-w-0 space-y-2">
                        {item.logoUrl && (
                            <Image
                                src={item.logoUrl}
                                alt={`image of ${item.organization}`}
                                width={56}
                                height={56}
                                className="size-14 rounded-md object-contain"
                            />
                        )}
                        <h3 className="font-sora text-lg text-default">
                            {item.organization}
                        </h3>
                        <p className="text-sm text-secondary">{item.location}</p>
                    </div>

                    <div className="min-w-0 font-manrope">
                        {item.positions.map((position, index) => {
                            const hasNextRole = index < item.positions.length - 1;

                            return (
                                <div
                                    key={`${position.title}-${position.startDate}`}
                                    className="relative pl-3.5 not-last:pb-5"
                                >
                                    {hasNextRole && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute -bottom-9 left-[3px] top-9 w-px bg-accent/30"
                                        />
                                    )}

                                    <span
                                        aria-hidden="true"
                                        className={`absolute left-[0.75px] top-9 size-1.5 -translate-y-1/2 rounded-full ${index === 0 ? 'bg-accent' : 'bg-secondary'}`}
                                    />

                                    <p className="font-sora text-sm leading-5 text-secondary">
                                        {formatDuration(position.startDate, position.endDate)}
                                    </p>

                                    <h4 className="mt-1 font-sora font-medium leading-6 text-default">
                                        {position.title}
                                    </h4>

                                    {!!position.contributions?.length && (
                                        <ul className="mt-1 space-y-1 text-sm leading-relaxed text-secondary">
                                            {position.contributions.map(contribution => (
                                                <li key={contribution}>{contribution}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </li>
            ))}
        </ul>
    );
};

export const Tabs = () => {
    const [currentTab, setCurrentTab] = useState<Background>("experience");

    return (
        <section aria-labelledby="background-heading" className="w-full">
            <StaggerWrapper delay={0.3}>
                <div className="flex flex-col gap-2 border-b border-secondary/30 pb-3 sm:flex-row sm:items-end sm:justify-between">
                    <h2
                        id="background-heading"
                        className="font-sora text-3xl text-default md:text-5xl"
                    >
                        background.
                    </h2>

                    <TabHeader currentTab={ currentTab } setCurrentTab={ setCurrentTab } />
                </div>
                <TabContent currentTab={ currentTab } />
            </StaggerWrapper>
        </section>
    )
}