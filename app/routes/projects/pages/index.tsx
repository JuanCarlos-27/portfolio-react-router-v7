import ProjectCard from '~/routes/projects/components/project-card';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import Pagination from '~/shared/Pagination';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectCategory, type Project, type ProjectAPIResponse } from '../types';
import type { Route } from './+types';
import { appFetch } from '~/utils/http';
import CategorySelector from '../components/category-selector';
import { adaptProject } from '../adapters/projectsAdapter';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Friendly Dev | Projects' }, { name: 'description', content: 'Projects' }];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[]; meta: ProjectAPIResponse['meta'] }> {
  const url = new URL(request.url);
  const page = url.searchParams.get('page') ?? 1;
  const limit = 4;
  const category = url.searchParams.get('category') ?? '';

  let apiUrl: `/${string}` = `/projects?populate=*&pagination[page]=${page}&pagination[pageSize]=${limit}`;

  if (category && category !== ProjectCategory.ALL) {
    apiUrl = `/projects?populate=*&pagination[page]=${page}&pagination[pageSize]=${limit}&filters[category][$eq]=${category}`;
  }

  const [data, error] = await appFetch<ProjectAPIResponse>(apiUrl);

  if (error) {
    return { projects: [], meta: { pagination: { page: 1, pageSize: 6, pageCount: 0, total: 0 } } };
  }

  const adaptedProjects = adaptProject(data);

  return { projects: adaptedProjects, meta: data.meta };
}

export default function ProjectsPage({ loaderData }: Route.ComponentProps) {
  const {
    projects,
    meta: { pagination },
  } = loaderData;

  const { page, pageCount } = pagination;
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const currentCategory = (searchParams.get('category') as ProjectCategory) ?? ProjectCategory.ALL;
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>(currentCategory);

  const handleCategoryChange = (category: ProjectCategory) => {
    setSelectedCategory(category);
    const newSearchParams = new URLSearchParams(searchParams);

    if (category !== ProjectCategory.ALL) {
      newSearchParams.set('category', category);
    } else {
      newSearchParams.delete('category');
    }

    // Reset to page 1 when changing category
    newSearchParams.delete('page');

    navigate(`?${newSearchParams.toString()}`, { replace: true });
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>

      <CategorySelector selectedCategory={selectedCategory} onSelection={handleCategoryChange} />

      <AnimatePresence mode="wait">
        <motion.div layout className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => {
            return (
              <motion.div key={project.id} layout>
                <ProjectCard project={project} />
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      <Pagination currentPage={page} totalPages={pageCount} />
    </>
  );
}
