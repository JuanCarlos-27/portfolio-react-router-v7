import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
  layout('layouts/home.tsx', [index('routes/home/pages/index.tsx')]),
  layout('layouts/main.tsx', [
    route('about', 'routes/about/pages/index.tsx'),
    route('contact', 'routes/contact/pages/index.tsx'),
    route('projects', 'routes/projects/pages/index.tsx'),
    route('projects/:id', 'routes/projects/pages/details.tsx'),
    route('blog', 'routes/blog/pages/index.tsx'),
    route('blog/:slug', 'routes/blog/pages/details.tsx'),
    route('*', 'routes/errors/pages/not-found.tsx'),
  ]),
] satisfies RouteConfig;
