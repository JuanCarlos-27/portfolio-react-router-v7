import { VITE_IMAGE_URL } from '~/config/env';
import type { Post, PostsAPIResponse } from '../types';

export default function adaptPost(post: PostsAPIResponse): Post[] {
  if (Array.isArray(post.data)) {
    return post.data.map((item) => ({
      id: item.id,
      slug: item.slug,
      title: item.title,
      excerpt: item.excerpt,
      date: item.date,
      image: `${VITE_IMAGE_URL}${item.image.url}`,
      body: item.body,
    }));
  }

  const item = post.data;
  return [
    {
      id: item.id,
      slug: item.slug,
      title: item.title,
      excerpt: item.excerpt,
      date: item.date,
      image: `${VITE_IMAGE_URL}${item.image.url}`,
      body: item.body,
    },
  ];
}
