import { Outlet } from 'react-router';
import type { Route } from '../+types/root';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Friendly Dev' },
    { name: 'description', content: 'Custom website development' },
  ];
}

export default function MainLayout() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 my-8">
        <Outlet />
      </section>
    </>
  );
}
