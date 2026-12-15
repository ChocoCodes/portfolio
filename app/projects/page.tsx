import { ProjectsSection } from "@/components/projects/projects-gallery";
import { ResearchPapersSection } from "@/components/projects/research-papers";

export const metadata = {
  title: "Projects",
  description: "Showcasing featured projects by John Octavio, including web development and embedded system works."
};


export default function Projects() {
	return (
    <section className="flex w-full flex-col gap-12 md:gap-16">
        <ProjectsSection />
        <ResearchPapersSection />
    </section>
	)
}