import { FaArrowLeft } from 'react-icons/fa';
import type { Project, ProjectAPIResponse } from '../types';
import type { Route } from './+types/details';
import { Button } from '~/shared/buttons/default-button';
import { formatDate } from '~/utils/date-format';
import { appFetch } from '~/utils/http';
import { adaptProject } from '../adapters/projectsAdapter';

export async function loader({ params }: Route.LoaderArgs): Promise<Project> {
  const [data, error] = await appFetch<ProjectAPIResponse>(`/projects/${params.id}?populate=*`);

  const projectsAdapter = adaptProject(data);

  if (error) throw new Response('Project not found', { status: 404 });

  return projectsAdapter[0];
}

export default function ProjectsDetailsPage({ loaderData: project }: Route.ComponentProps) {
  return (
    <>
      <Button redirectTo="/projects" type="inline">
        <FaArrowLeft /> Back to projects
      </Button>

      <article className="grid gap-8 items-start md:grid-cols-2">
        <img src={project.image} alt={project.title} className="w-full rounded-lg shadow-md" />
        <aside>
          <h2 className="text-3xl font-bold text-blue-400 mb-4">{project.title}</h2>
          <time className="text-gray-300 text-sm mb-4">{formatDate(String(project.date))}</time>
          <p> {project.category}</p>
          <p className="text-gray-200 mb-6">{project.description}</p>
          <Button openInNewTab redirectTo={project.url} type="primary">
            View Live Site
          </Button>
        </aside>
      </article>
    </>
  );
}
