"use client";

import { FEATURED_PROJECTS, PROJECTS } from '@/utils/contents';
import { ExternalLink } from './external-link';
import { FeaturedProjectsGrid } from './featured-projects-grid';
import { StaggerWrapper } from '../stagger-wrapper';

const otherProjects = PROJECTS.filter(
    project => !FEATURED_PROJECTS.includes(project)
);

export const ProjectsSection = () => (
    <section aria-labelledby="projects-heading" className="w-full space-y-8 py-6 md:space-y-12">
        <StaggerWrapper delay={0.1}>
            <h1 id="projects-heading" className="font-sora text-3xl text-default md:text-5xl">
                projects.
            </h1>
        </StaggerWrapper>

        <StaggerWrapper delay={0.25}>
            <FeaturedProjectsGrid projects={FEATURED_PROJECTS} />=
        </StaggerWrapper>

        <StaggerWrapper delay={0.4}>
            <ul className="divide-y divide-secondary/30 border-y border-secondary/30">
                {otherProjects.map(project => (
                    <li
                        key={project.name}
                        className="grid gap-3 py-5 md:grid-cols-[1fr_2fr_auto] md:items-start md:gap-6"
                    >
                        <h2 className="font-sora text-lg text-default">
                            {project.name}
                        </h2>

                        <div className="space-y-2">
                            <p className="font-manrope text-secondary">
                                {project.description}
                            </p>

                            {project.tags?.length ? (
                                <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-secondary">
                                    {project.tags.map(tag => {
                                        const label = typeof tag === 'string' ? tag : tag.name;

                                        return <li key={label}>{label}</li>;
                                    })}
                                </ul>
                            ) : null}
                        </div>

                        <div className="flex items-center gap-3 md:justify-end">
                            {project.githubLink && (
                                <ExternalLink href={project.githubLink} icon="github" />
                            )}
                            {project.demoLink && (
                                <ExternalLink href={project.demoLink} icon="external" />
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </StaggerWrapper>
        {/* Research papers section */}
    </section>
);