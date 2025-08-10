export interface PostsApiResponse {
  posts: Post[];
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: Date;
}
