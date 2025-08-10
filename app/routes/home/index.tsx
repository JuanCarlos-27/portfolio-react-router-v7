import AboutPreview from '~/components/AboutPreview';
import type { Route } from './+types/index';
import FeaturedProjects from '~/components/FeaturedProjects';
import type { Post, Project } from '~/types';
import LatestPosts from '~/components/LatestPosts';

export async function loader({ }: Route.LoaderArgs): Promise<{
  projects: Project[];
  posts: Post[];
}> {
  const [projectsResult, postsResult] = await Promise.allSettled([
    fetch(`${import.meta.env.VITE_API_URL}/projects`).then((res) => res.json()),
    fetch(`${import.meta.env.VITE_API_URL}/posts`).then((res) => res.json()),
  ]);

  const projects = projectsResult.status === 'fulfilled' ? projectsResult.value : [];
  const posts = postsResult.status === 'fulfilled' ? postsResult.value : [];

  return { projects, posts };
}

export function meta({ }: Route.MetaArgs) {
  return [
    { title: 'Friendly Dev | Welcome' },
    { name: 'description', content: 'Custom website development' },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { projects, posts } = loaderData;
  return (
    <>
      <FeaturedProjects projects={projects} count={4} />
      <AboutPreview />
      <LatestPosts posts={posts} limit={3} />
    </>
  );
}
