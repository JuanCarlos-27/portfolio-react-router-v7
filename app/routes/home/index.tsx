import AboutPreview from "~/components/AboutPreview";
import type { Route } from "./+types/index";
import FeaturedProjects from "~/components/FeaturedProjects";
import type { Project, ProjectAPIResponse } from "~/types";

export async function loader({ request }: Route.LoaderArgs): Promise<ProjectAPIResponse> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`);
  const data = await res.json();
  return { projects: data }
}

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Friendly Dev | Welcome" },
    { name: "description", content: "Custom website development" },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { projects } = loaderData;
  return (
    <>
      <FeaturedProjects projects={projects} count={4} />
      <AboutPreview />
    </>
  )
}
