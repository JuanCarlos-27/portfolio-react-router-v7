import { appFetch } from '~/utils/http';
import { Button } from '~/shared/buttons/default-button';
import { formatDate } from '~/utils/date-format';
import ReactMarkdown from 'react-markdown';
import type { Post } from '../types';
import type { Route } from './+types/details';

export async function loader({ params }: Route.LoaderArgs) {
  const { slug } = params;

  const [data, error] = await appFetch<Post[]>(`/posts?slug=${slug}`);

  if (error) {
    throw new Error('Post not found');
  }

  const markdown = await import(`../markdown/${slug}.md?raw`);

  return {
    postMeta: data?.at(0),
    markdown: markdown.default,
  };
}

export default function BlogDetailsPage({ loaderData }: Route.ComponentProps) {
  const { postMeta, markdown } = loaderData;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 bg-gray-900">
      <h1 className="text-3xl font-bold-text-blue-400 mb-2">{postMeta?.title}</h1>
      <p className="text-sm text-gray-400 mb-6">{formatDate(String(postMeta?.date))}</p>

      <div className="prose prose-invert max-w-none mb-12">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>

      <Button redirectTo="/blog" type="secondary">
        Back to Blog
      </Button>
    </div>
  );
}
