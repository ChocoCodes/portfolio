"use client";

import { useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { FEATURED_PROJECTS, PROJECTS } from '@/utils/contents';
import { ExternalLink } from './external-link';
import { FeaturedProjectsGrid } from './featured-projects-grid';
import { StaggerWrapper } from '../stagger-wrapper';
import { Tag } from '../tag';

const otherProjects = PROJECTS.filter(
    project => !FEATURED_PROJECTS.includes(project)
);

export const ProjectsSection = () => {
    const [preview, setPreview] = useState<{
        src: string;
        x: number;
        y: number;
    } | null>(null);
    
    const handlePointerMove = (event: PointerEvent<HTMLLIElement>, imgPath?: string) => {
        if (event.pointerType !== 'mouse' || !imgPath) return;
        setPreview({
            src: imgPath,
            x: event.clientX,
            y: event.clientY
        })
    }

    const handlePointerLeave = () => {
        setPreview(null);
    };
    return (
        <>
            {preview && createPortal(
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed z-50 aspect-video w-64 overflow-hidden rounded-lg border border-secondary/30 bg-background shadow-lg"
                    style={{
                        left: Math.max(8, Math.min(preview.x + 16, window.innerWidth - 264)),
                        top: Math.max(8, Math.min(preview.y + 16, window.innerHeight - 152)),
                    }}
                >
                    <Image src={preview.src} alt="" fill sizes="256px" className="object-fit" />
                </div>,
                document.body
            )}
            <section aria-labelledby="projects-heading" className="w-full space-y-8 md:space-y-12">
                <StaggerWrapper delay={0.1}>
                    <h1 id="projects-heading" className="font-sora text-3xl text-accent md:text-5xl">
                        projects.
                    </h1>
                </StaggerWrapper>

                <StaggerWrapper delay={0.25}>
                    <FeaturedProjectsGrid projects={FEATURED_PROJECTS} />
                </StaggerWrapper>

                <StaggerWrapper delay={0.4}>
                    <ul className="divide-y divide-secondary/30 border-y border-secondary/30">
                        {otherProjects.map(project => (
                            <li
                                key={project.name}
                                className="grid gap-3 py-5 md:grid-cols-[1fr_3fr_0.25fr] md:items-start md:gap-6"
                                onPointerMove={event => handlePointerMove(event, project.imgPath)}
                                onPointerLeave={handlePointerLeave}
                            >
                                <h2 className="font-sora text-lg text-default">
                                    {project.name}
                                </h2>

                                <div className="space-y-2">
                                    <p className="text-secondary font-manrope text-sm font-medium">
                                        { project.category }
                                    </p>

                                    <p className="font-manrope text-primary">
                                        {project.description}
                                    </p>

                                    {project.tags?.length ? (
                                        <ul className="flex flex-wrap gap-x-3 gap-y-1">
                                            {project.tags.map((tag, i) => {
                                                const label = typeof tag === 'string' ? tag : tag.name;
                                                return (
                                                    <Tag 
                                                        key={ i }
                                                        text={ label }
                                                        icon={ typeof tag === 'string' ? undefined : tag.icon }
                                                        bordered={ false }
                                                        extendedClass='text-sm text-secondary'
                                                    />
                                                )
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
        </>
    );
}