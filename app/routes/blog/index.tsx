import type { PostsApiResponse } from '~/types';
import type { Route } from './+types/index';
import PostCard from '~/components/PostCard';

export async function loader({ request }: Route.LoaderArgs): Promise<PostsApiResponse> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/posts`);
  if (!res.ok) {
    throw new Response('Posts not found', { status: 500 });
  }

  const data = await res.json();

  return { posts: data };
}

export default function BlogPage({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;

  return (
    <div className="max-w-3xl mx-auto mt-10 px-6 py-5 bg-gray-900">
      <h1 className="text-3xl font-bold text-white mb-2">About</h1>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
