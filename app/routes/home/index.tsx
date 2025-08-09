import Hero from "~/components/Hero";
import type { Route } from "./+types/index";


export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Friendly Dev | Welcome" },
    { name: "description", content: "Custom website development" },
  ];
}

export default function Home() {
  return (
    <h1 className="text-3xl font-bold text-white mb-2">
      Home Page
    </h1>
  )
}
