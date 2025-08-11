import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import PostCard from '~/routes/blog/components/post-card';
import PostFilter from '~/routes/blog/components/post-filter';
import type { Post, PostsAPIResponse } from '../types';
import type { Route } from './+types';
import { appFetch } from '~/utils/http';
import Pagination from '~/shared/Pagination';
import adaptPost from '../adapters/postAdapter';

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ posts: Post[]; meta: PostsAPIResponse['meta'] }> {
  const url = new URL(request.url);
  const page = url.searchParams.get('page') ?? 1;
  const limit = 2;
  const query = url.searchParams.get('query') ?? '';

  let apiUrl: `/${string}` = `/posts?populate=*&pagination[page]=${page}&pagination[pageSize]=${limit}&filters[title][$containsi]=${query}`;

  if (query) {
    apiUrl = `/posts?populate=*&filters[title][$containsi]=${query}`;
  }

  const [data, error] = await appFetch<PostsAPIResponse>(apiUrl);

  if (error) {
    return { posts: [], meta: { pagination: { page: 1, pageSize: 10, pageCount: 0, total: 0 } } };
  }

  const postsAdapter = adaptPost(data);

  return { posts: postsAdapter, meta: data.meta };
}

export default function BlogPage({ loaderData }: Route.ComponentProps) {
  const {
    posts,
    meta: { pagination },
  } = loaderData;

  const { page, pageCount } = pagination;
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const currentQuery = searchParams.get('query') ?? '';
  const [searchQuery, setSearchQuery] = useState(currentQuery);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    const newSearchParams = new URLSearchParams(searchParams);

    if (query) {
      newSearchParams.set('query', query);
    } else {
      newSearchParams.delete('query');
    }

    // Reset to page 1 when searching
    newSearchParams.delete('page');

    navigate(`?${newSearchParams.toString()}`, { replace: true });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 px-6 py-5 bg-gray-900">
      <h1 className="text-3xl font-bold text-white mb-2">About</h1>

      <PostFilter searchQuery={searchQuery} onSearchChange={handleSearchChange} />

      <div className="space-y-8">
        {!posts.length && <strong>No posts found</strong>}
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <Pagination currentPage={page} totalPages={pageCount} />
    </div>
  );
}
