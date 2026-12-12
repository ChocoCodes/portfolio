'use client';

import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { FeaturedProjectsGrid } from '@/components/projects/_components';
import { FEATURED_PROJECTS } from '@/utils/contents';

export const ProjectsPreview = () => {
    return (
        <section className="space-y-6 py-8 md:py-12">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h2 className="font-sora text-3xl text-default md:text-5xl">
                    featured <span className="text-accent">projects.</span>
                </h2>
                <Link
                    href='/projects'
                    className='inline-flex items-center gap-2 font-sora text-secondary text-2xl hover:text-accent'
                >
                    view all <FiArrowUpRight aria-hidden="true" />
                </Link>
            </div>

            <FeaturedProjectsGrid projects={ FEATURED_PROJECTS } />
        </section>
    )
}

