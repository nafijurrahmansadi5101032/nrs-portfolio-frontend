import { getProjects } from "@/lib/api";
import ProjectsClient from "@/components/ProjectsClient";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return <ProjectsClient initialProjects={projects} />;
}