import { appFetch } from '~/utils/http';
import { Button } from '~/shared/buttons/default-button';
import { formatDate } from '~/utils/date-format';
import ReactMarkdown from 'react-markdown';
import type { PostsAPIResponse } from '../types';
import type { Route } from './+types/details';
import adaptPost from '../adapters/postAdapter';

export async function loader({ params }: Route.LoaderArgs) {
  const { slug } = params;

  const [data, error] = await appFetch<PostsAPIResponse>(
    `/posts?filters[slug][$eq]=${slug}&populate=*`,
  );

  if (error) {
    return {
      postMeta: null,
      markdown: null,
    };
  }

  const [dataAdapter] = adaptPost(data);

  return {
    postMeta: dataAdapter,
    markdown: dataAdapter.body,
  };
}

export default function BlogDetailsPage({ loaderData }: Route.ComponentProps) {
  const { postMeta, markdown } = loaderData;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 bg-gray-900">
      <h1 className="text-3xl font-bold-text-blue-400 mb-2">{postMeta?.title}</h1>
      <p className="text-sm text-gray-400 mb-6">{formatDate(String(postMeta?.date))}</p>
      <img
        src={postMeta?.image}
        alt={postMeta?.title}
        className="w-full h-48 object-cover rounded-lg mb-6"
      />

      <div className="prose prose-invert max-w-none mb-12">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>

      <Button redirectTo="/blog" type="secondary">
        Back to Blog
      </Button>
    </div>
  );
}
