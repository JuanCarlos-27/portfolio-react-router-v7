import AboutPreview from '~/routes/about/components/about-preview';
import FeaturedProjects from '~/routes/projects/components/featured-projects';
import LatestPosts from '~/routes/blog/components/latest-posts';
import type { Route } from './+types';
import type { Project } from '~/routes/projects/types';
import type { Post } from '~/routes/blog/types';
import { VITE_API_URL } from '~/config/env';

export async function loader({}: Route.LoaderArgs): Promise<{
  projects: Project[];
  posts: Post[];
}> {
  const [projectsResult, postsResult] = await Promise.allSettled([
    fetch(`${VITE_API_URL}/projects`).then((res) => res.json()),
    fetch(`${VITE_API_URL}/posts`).then((res) => res.json()),
  ]);

  const projects = projectsResult.status === 'fulfilled' ? projectsResult.value : [];
  const posts = postsResult.status === 'fulfilled' ? postsResult.value : [];

  return { projects, posts };
}

export function meta({}: Route.MetaArgs) {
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
