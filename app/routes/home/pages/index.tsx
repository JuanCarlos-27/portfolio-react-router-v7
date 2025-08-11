import AboutPreview from '~/routes/about/components/about-preview';
import FeaturedProjects from '~/routes/projects/components/featured-projects';
import LatestPosts from '~/routes/blog/components/latest-posts';
import type { Route } from './+types';
import type { Project, ProjectAPIResponse } from '~/routes/projects/types';
import type { Post, PostsAPIResponse } from '~/routes/blog/types';
import { appFetch } from '~/utils/http';
import { adaptProject } from '~/routes/projects/adapters/projectsAdapter';
import adaptPost from '~/routes/blog/adapters/postAdapter';

export async function loader({}: Route.LoaderArgs): Promise<{
  projects: Project[];
  posts: Post[];
}> {
  const [projectsResult, postsResult] = await Promise.allSettled([
    appFetch<ProjectAPIResponse>(
      '/projects?filters[featured][$eq]=true&pagination[limit]=2&populate=*',
    ),
    appFetch<PostsAPIResponse>('/posts/?pagination[limit]=3&sort=date:desc&populate=*'),
  ]);

  const projects =
    projectsResult.status === 'fulfilled' ? adaptProject(projectsResult.value[0]) : [];

  const posts = postsResult.status === 'fulfilled' ? adaptPost(postsResult.value[0]) : [];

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
      <FeaturedProjects projects={projects} />
      <AboutPreview />
      <LatestPosts posts={posts} />
    </>
  );
}
