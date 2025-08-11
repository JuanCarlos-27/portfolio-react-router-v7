export interface ProjectAPIResponse {
  data: ProjectAPI[] | ProjectAPI;
  meta: Meta;
}

export interface ProjectAPI {
  id: number;
  documentId: string;
  title: string;
  description: string;
  url: string;
  date: Date;
  category: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date;
  image: Image;
}

interface Image {
  id: number;
  documentId: string;
  name: string;
  alternativeText: null;
  caption: null;
  width: number;
  height: number;
  formats: Formats;
  hash: string;
  ext: EXT;
  mime: MIME;
  size: number;
  url: string;
  previewUrl: null;
  provider: string;
  provider_metadata: null;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date;
}

enum EXT {
  PNG = '.png',
}

interface Formats {
  large: Large;
  small: Large;
  medium: Large;
  thumbnail: Large;
}

interface Large {
  ext: EXT;
  url: string;
  hash: string;
  mime: MIME;
  name: string;
  path: null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export enum MIME {
  ImagePNG = 'image/png',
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

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  url: string;
  date: Date;
  category: string;
  featured: boolean;
}

export enum ProjectCategory {
  ALL = 'All',
  FULLSTACK = 'Fullstack',
  FRONTEND = 'Frontend',
}
