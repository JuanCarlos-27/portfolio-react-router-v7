import ProjectCard from '~/routes/projects/components/project-card';
import { useState } from 'react';
import Pagination from '~/shared/Pagination';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectCategory, type Project, type ProjectAPIResponse } from '../types';
import type { Route } from './+types';
import { appFetch } from '~/utils/http';
import usePagination from '~/shared/hooks/usePagination';
import CategorySelector from '../components/category-selector';
import { adaptProject } from '../adapters/projectsAdapter';

export function meta({ }: Route.MetaArgs) {
  return [{ title: 'Friendly Dev | Projects' }, { name: 'description', content: 'Projects' }];
}

export async function loader({ }: Route.LoaderArgs): Promise<{ projects: Project[] }> {
  const [data, error] = await appFetch<ProjectAPIResponse>('/projects?populate=*');

  const adaptedProjects = adaptProject(data);

  if (error) {
    return { projects: [] };
  }

  return { projects: adaptedProjects };
}

export default function ProjectsPage({ loaderData }: Route.ComponentProps) {
  const { projects } = loaderData;

  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>(ProjectCategory.ALL);

  const filterProjects =
    selectedCategory === ProjectCategory.ALL
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const { currentPage, setCurrentPage, totalPages, currentItems } = usePagination(
    filterProjects,
    10,
  );

  return (
    <>
      <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>

      <CategorySelector
        selectedCategory={selectedCategory}
        onSelection={(category) => {
          setSelectedCategory(category);
          setCurrentPage(1);
        }}
      />

      <AnimatePresence mode="wait">
        <motion.div layout className="grid gap-6 sm:grid-cols-2">
          {currentItems.map((project) => {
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
