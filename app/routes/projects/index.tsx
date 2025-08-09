import type { ProjectAPiResponse } from "~/types";
import type { Route } from "./+types/index";
import ProjectCard from "~/components/ProjectCard";

export async function loader({ request }: Route.LoaderArgs): Promise<ProjectAPiResponse> {
  const res = await fetch("http://localhost:8080/projects");
  const data = await res.json();
  return { projects: data }
}

export default function ProjectsPage({ loaderData }: Route.ComponentProps) {
  const { projects } = loaderData;

  return (
    <>
      <h1 className="text-3xl font-bold text-white mb-2">
        Projects
      </h1>

      <div className="grid gap-6 sm:grid-cols-2">
        {
          projects.map(project => {
            return (
              <ProjectCard key={project.id} project={project} />
            )
          })
        }
      </div>
    </>
  )
}