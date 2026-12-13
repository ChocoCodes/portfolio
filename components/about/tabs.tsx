"use client";

import { useState } from 'react';
import { PROFESSIONAL_DETAILS } from '@/utils/contents';
import { StaggerWrapper } from '../stagger-wrapper';

type TabKey = "experience" | "education";

interface TabHeaderProps {
    currentTab: TabKey;
    setCurrentTab: (tab: TabKey) => void;
}

interface TabContentProps {
    currentTab: TabKey;
}

export const TabHeader = ({ currentTab, setCurrentTab }: TabHeaderProps) => {
    const tabs: TabKey[] = ['experience', 'education'];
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
        <ul className='w-full flex flex-col gap-4 md:gap-6 font-sora text-default'>
            {items.map(item => (
                <li
                    key={`${item.name}-${item.title}`}
                    className="grid gap-2 py-4 md:grid-cols-[2fr_3fr] md:gap-6 md:py-6"
                >
                    <h3 className="font-sora text-base text-default md:text-lg">
                        {item.name}
                    </h3>

                    <div className="space-y-1 font-manrope">
                        <p className="text-sm text-secondary">{item.duration}</p>
                        <p className="text-base text-default">{item.title}</p>
                    </div>
                </li>
            ))}
        </ul>
    )
}

export const Tabs = () => {
    const [currentTab, setCurrentTab] = useState<TabKey>("experience");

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