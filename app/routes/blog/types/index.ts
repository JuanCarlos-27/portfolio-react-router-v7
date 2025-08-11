export interface PostsAPIResponse {
  data: PostAPI[] | PostAPI;
  meta: Meta;
}

export interface PostAPI {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date;
  image: {
    url: string;
  };
}

export interface Meta {
  pagination: Pagination;
}

export interface Pagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: Date;
  image: string;
  body: string;
}
