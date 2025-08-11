import { useState } from 'react';
import PostCard from '~/routes/blog/components/post-card';
import PostFilter from '~/routes/blog/components/post-filter';
import type { Post, PostsAPIResponse } from '../types';
import type { Route } from './+types';
import { appFetch } from '~/utils/http';
import usePagination from '~/shared/hooks/usePagination';
import Pagination from '~/shared/Pagination';
import adaptPost from '../adapters/postAdapter';

export async function loader({ request }: Route.LoaderArgs): Promise<{ posts: Post[] }> {
  const [data, error] = await appFetch<PostsAPIResponse>('/posts?populate=*');

  if (error) {
    return { posts: [] };
  }

  const postsAdapter = adaptPost(data);

  return { posts: postsAdapter };
}

export default function BlogPage({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const { currentPage, setCurrentPage, totalPages, currentItems } = usePagination(filteredPosts, 3);

  return (
    <div className="max-w-3xl mx-auto mt-10 px-6 py-5 bg-gray-900">
      <h1 className="text-3xl font-bold text-white mb-2">About</h1>

      <PostFilter searchQuery={searchQuery} onSearchChange={(query) => setSearchQuery(query)} />

      <div className="space-y-8">{!filteredPosts.length && <strong>No posts found</strong>}</div>

      {currentItems.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {totalPages > 1 && (
        <Pagination currentPage={currentPage} onNext={setCurrentPage} totalPages={totalPages} />
      )}
    </div>
  );
}
