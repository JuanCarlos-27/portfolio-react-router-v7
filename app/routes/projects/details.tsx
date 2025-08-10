import type { Route } from './+types/details';
import type { Project } from '~/types';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router';

export async function clientLoader({ params }: Route.ClientLoaderArgs): Promise<Project> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/projects/${params.id}`);

  if (!res.ok) throw new Response('Project not found', { status: 404 });

  const project = await res.json();
  return project;
}

export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function ProjectsDetailsPage({ loaderData: project }: Route.ComponentProps) {
  return (
    <>
      <Link
        to="/projects"
        className="flex gap-2 items-center text-blue-400 hover:text-blue-500 mb-6 transition"
      >
        <FaArrowLeft /> Back to projects
      </Link>
      <article className="grid gap-8 items-start md:grid-cols-2">
        <img src={project.image} alt={project.title} className="w-full rounded-lg shadow-md" />
        <aside>
          <h2 className="text-3xl font-bold text-blue-400 mb-4">{project.title}</h2>
          <time className="text-gray-300 text-sm mb-4">
            {new Date(project.date).toLocaleDateString()}
          </time>
          <p> {project.category}</p>
          <p className="text-gray-200 mb-6">{project.description}</p>
          <a
            href={project.url}
            target="_blank"
            className="inline-block text-white bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded transition"
            rel="noreferrer"
          >
            View Live Site
          </a>
        </aside>
      </article>
    </>
  );
}
