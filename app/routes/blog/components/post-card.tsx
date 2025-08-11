import { formatDate } from '~/utils/date-format';
import type { Post } from '../types';
import { Button } from '~/shared/buttons/default-button';

interface Props {
  post: Post;
}

export default function PostCard({ post }: Props) {
  return (
    <article key={post.id} className="bg-gray-800 p-6 rounded-lg shadow mb-4">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-48 object-cover rounded-t-lg mb-4"
      />
      <h3 className="text-2xl font-semibold text-blue-400">{post.title}</h3>
      <time className="text-sm text-gray-400 mb-2">{formatDate(String(post.date))}</time>
      <p className="text-gray-300 mb-4">{post.excerpt}</p>

      <Button redirectTo={`/blog/${post.slug}`} type="primary">
        Read More
      </Button>
    </article>
  );
}
