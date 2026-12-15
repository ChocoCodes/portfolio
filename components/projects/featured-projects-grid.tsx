import type { Project } from "@/utils/types";
import { ProjectCard } from './project-card';

interface ProjectGridProps {
    projects: Project[];
    showDetails?: boolean;
}

export const FeaturedProjectsGrid = ({ projects, showDetails }: ProjectGridProps) => (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2">
        {projects.map((project, index) => (
            <li
                key={ index }
                className={ index === 0 ? 'min-w-0 md:col-span-2' : 'min-w-0' }
            >
                <ProjectCard {...project} showDetails={showDetails} />
            </li>
        ))}
    </ul>
)