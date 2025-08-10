import ProjectCard from '~/routes/projects/components/project-card';
import { useState } from 'react';
import Pagination from '~/shared/Pagination';
import { AnimatePresence, motion } from 'framer-motion';
import type { Project, ProjectAPIResponse } from '../types';
import type { Route } from './+types';
import { appFetch } from '~/utils/http';

export function meta({ }: Route.MetaArgs) {
  return [{ title: 'Friendly Dev | Projects' }, { name: 'description', content: 'Projects' }];
}

export async function loader({ }: Route.LoaderArgs): Promise<ProjectAPIResponse> {
  const [data, error] = await appFetch<Project[]>('/projects');

  if (error) {
    throw new Error('Failed to fetch projects');
  }

  return { projects: data };
}

export default function ProjectsPage({ loaderData }: Route.ComponentProps) {
  const { projects } = loaderData;

  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(projects.map(({ category }) => category))];

  const filterProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 10;

  const totalPages = Math.ceil(filterProjects.length / projectsPerPage);
  const indexOfLast = currentPage * projectsPerPage;

  const indexOfFirst = indexOfLast - projectsPerPage;
  const currentProjects = filterProjects.slice(indexOfFirst, indexOfLast);

  return (
    <>
      <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            className={`cursor-pointer px-3 py-1 rounded text-sm ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'} `}
            onClick={() => {
              setSelectedCategory(category);
              setCurrentPage(1);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div layout className="grid gap-6 sm:grid-cols-2">
          {currentProjects.map((project) => {
            return (
              <motion.div key={project.id} layout>
                <ProjectCard project={project} />
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {totalPages > 1 && (
        <Pagination currentPage={currentPage} onNext={setCurrentPage} totalPages={totalPages} />
      )}
    </>
  );
}
