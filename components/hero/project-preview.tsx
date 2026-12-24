'use client';

import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { FeaturedProjectsGrid } from '@/components/projects/_components';
import { FEATURED_PROJECTS } from '@/utils/contents';
import { StaggerWrapper } from '../stagger-wrapper';

export const ProjectsPreview = () => {
    return (
        <section className="space-y-6 py-8 md:py-12">
            <StaggerWrapper delay={0.1} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h2 className="font-sora text-2xl text-default md:text-5xl">
                    featured <span className="text-accent">projects.</span>
                </h2>
                <Link
                    href='/projects'
                    className='group inline-flex items-center gap-2 font-sora text-secondary md:text-2xl hover:text-accent'
                >
                    view all <FiArrowUpRight aria-hidden='true' className='className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5' />
                </Link>
            </StaggerWrapper>
            <StaggerWrapper delay={0.25}>
                <FeaturedProjectsGrid projects={ FEATURED_PROJECTS } />
            </StaggerWrapper>
        </section>
    )
}

