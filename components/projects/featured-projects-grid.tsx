import type { Project } from "@/utils/types";
import { ProjectCard } from './project-card';

interface ProjectGridProps {
    projects: Project[];
}

export const FeaturedProjectsGrid = ({ projects }: ProjectGridProps) => (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2">
        {projects.map((project, index) => (
            <li
                key={ index }
                className={ index === 0 ? 'min-w-0 md:col-span-2' : 'min-w-0' }
            >
                <ProjectCard {...project} />
            </li>
        ))}
    </ul>
)