import type { Project } from "~/types"
import ProjectCard from "./ProjectCard";

interface Props {
  projects: Project[];
  count: number;
}

export default function FeaturedProjects({ projects, count }: Props) {
  const featured = projects.filter(({ featured }) => featured).slice(0, count)

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-200">
        Featured Projects
      </h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {
          featured.map(item => (
            <ProjectCard key={item.id} project={item} />
          ))
        }
      </div>
    </section>
  )
}