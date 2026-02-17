"use client";

import { ProjectForm } from "@/components/ProjectForm";
import { ProjectList } from "@/components/ProjectList";
import { useCreateProject } from "@/hooks/useProjects";

export default function ProjectsPage() {
  const createProject = useCreateProject();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        <p className="mt-1 text-sm text-gray-500">Manage your projects and their colors.</p>
      </div>
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-gray-700">New Project</h2>
        <ProjectForm mode="create" onSubmit={(data) => createProject.mutate(data)} isPending={createProject.isPending} />
      </div>
      <div>
        <h2 className="mb-3 text-sm font-semibold text-gray-700">All Projects</h2>
        <ProjectList />
      </div>
    </div>
  );
}
