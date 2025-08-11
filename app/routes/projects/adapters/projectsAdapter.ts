import { VITE_IMAGE_URL } from '~/config/env';
import type { Project, ProjectAPIResponse } from '../types';

export function adaptProject(project: ProjectAPIResponse): Project[] {
  const dataArray = Array.isArray(project.data) ? project.data : [project.data];
  return dataArray.map((item) => ({
    id: item.documentId,
    title: item.title,
    description: item.description,
    image: `${VITE_IMAGE_URL}${item.image?.formats?.medium?.url}`,
    url: item.url,
    date: new Date(item.date),
    category: item.category,
    featured: item.featured,
  }));
}
