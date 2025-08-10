import ReactMarkdown from 'react-markdown';
import type { Route } from './+types/details';
import type { Post } from '~/types';
import { Link } from 'react-router';

export async function loader({ params }: Route.LoaderArgs) {
  const { slug } = params;

  const res = await fetch(`${import.meta.env.VITE_API_URL}/posts?slug=${slug}`);

  if (!res.ok) {
    throw new Response("Post doesn't exist", { status: 401 });
  }

  const data = await res.json();

  const markdown = await import(`../../posts/${slug}.md?raw`);

  return {
    postMeta: data?.at(0) as Post,
    markdown: markdown.default,
  };
}

export default function BlogDetailsPage({ loaderData }: Route.ComponentProps) {
  const { postMeta, markdown } = loaderData;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 bg-gray-900">
      <h1 className="text-3xl font-bold-text-blue-400 mb-2">{postMeta.title}</h1>
      <p className="text-sm text-gray-400 mb-6">{new Date(postMeta.date).toLocaleDateString()}</p>

      <div className="prose prose-invert max-w-none mb-12">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>

      <Link
        to={'/blog'}
        className="inline-block bg-blue--600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Back To Post
      </Link>
    </div>
  );
}
