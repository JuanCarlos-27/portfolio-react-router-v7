import { Link } from 'react-router';
import type { Post } from '../types';
import { formatDate } from '~/utils/date-format';

interface Props {
  posts: Post[];
  limit: number;
}

export default function LatestPosts({ posts, limit }: Props) {
  posts = posts
    .slice(0, limit)
    .toSorted((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6 text-white">Latest Posts</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => {
          return (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="block p-4 border border-gray-700 rounded-lg bg-gray-800 hover:shadow-md transition"
            >
              <div className="h3 text-lg font-semibold text-blue-400 mb-1">{post.title}</div>
              <p className="text-sm text-gray-300">{post.excerpt}</p>
              <time className="block mt-3 text-xs text-gray-400">
                {formatDate(String(post.date))}
              </time>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
