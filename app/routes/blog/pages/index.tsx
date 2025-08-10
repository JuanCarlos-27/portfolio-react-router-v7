import { useState } from 'react';
import PostCard from '~/routes/blog/components/post-card';
import PostFilter from '~/routes/blog/components/post-filter';
import type { PostsApiResponse } from '../types';
import type { Route } from './+types';
import { VITE_API_URL } from '~/config/env';

export async function loader({ request }: Route.LoaderArgs): Promise<PostsApiResponse> {
  const res = await fetch(`${VITE_API_URL}/posts`);
  if (!res.ok) {
    throw new Response('Posts not found', { status: 500 });
  }

  const data = await res.json();
  return { posts: data };
}

export default function BlogPage({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="max-w-3xl mx-auto mt-10 px-6 py-5 bg-gray-900">
      <h1 className="text-3xl font-bold text-white mb-2">About</h1>

      <PostFilter searchQuery={searchQuery} onSearchChange={(query) => setSearchQuery(query)} />

      <div className="space-y-8">{!filteredPosts.length && <strong>No posts found</strong>}</div>

      {filteredPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
