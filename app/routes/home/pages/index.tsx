import AboutPreview from '~/routes/about/components/about-preview';
import FeaturedProjects from '~/routes/projects/components/featured-projects';
import LatestPosts from '~/routes/blog/components/latest-posts';
import type { Route } from './+types';
import type { Project } from '~/routes/projects/types';
import type { Post } from '~/routes/blog/types';
import { appFetch } from '~/utils/http';

export async function loader({}: Route.LoaderArgs): Promise<{
  projects: Project[];
  posts: Post[];
}> {
  const [projectsResult, postsResult] = await Promise.allSettled([
    appFetch<Project[]>('/projects'),
    appFetch<Post[]>('/posts'),
  ]);

  const projectData = projectsResult.status === 'fulfilled' ? projectsResult.value[0] : [];
  const postData = postsResult.status === 'fulfilled' ? postsResult.value[0] : [];

  return { projects: projectData, posts: postData };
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
