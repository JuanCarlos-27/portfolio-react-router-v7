import { Outlet } from 'react-router';
import Hero from '~/shared/Hero';

export default function HomeLayout() {
  return (
    <>
      <Hero
        name="Juan"
        text="I build friendly web experiences and help others become confident, modern developers."
      />

      <section className="max-w-6xl mx-auto px-6 my-8">
        <Outlet />
      </section>
    </>
  );
}
