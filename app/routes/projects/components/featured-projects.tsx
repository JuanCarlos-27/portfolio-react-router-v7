import type { Project } from '../types';
import ProjectCard from './project-card';

interface Props {
  projects: Project[];
}

export default function FeaturedProjects({ projects }: Props) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-200">Featured Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((item) => (
          <ProjectCard key={item.id} project={item} />
        ))}
      </div>
    </section>
  );
}
