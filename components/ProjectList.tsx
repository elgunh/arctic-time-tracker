"use client";

import { useState } from "react";
import { Pencil, Trash2, Loader2 } from "lucide-react";
import { useProjects, useUpdateProject, useDeleteProject } from "@/hooks/useProjects";
import { ProjectForm } from "./ProjectForm";
import { ConfirmDialog } from "./ConfirmDialog";
import type { Project } from "@/lib/types";

export function ProjectList() {
  const { data: projects = [], isLoading } = useProjects();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);

  const handleUpdate = (data: { name: string; color: string }) => {
    if (!editingProject) return;
    updateProject.mutate({ id: editingProject.id, data }, { onSuccess: () => setEditingProject(null) });
  };

  const handleDelete = () => {
    if (!deletingProject) return;
    deleteProject.mutate(deletingProject.id, { onSuccess: () => setDeletingProject(null) });
  };

  if (isLoading) return <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-gray-400" /></div>;
  if (projects.length === 0) return <p className="py-12 text-center text-sm text-gray-400">No projects yet. Create one above!</p>;

  return (
    <>
      <div className="space-y-2">
        {projects.map((project) => {
          if (editingProject?.id === project.id) {
            return (
              <div key={project.id} className="rounded-md border border-blue-200 bg-blue-50 p-3">
                <ProjectForm mode="edit" initialName={project.name} initialColor={project.color}
                  onSubmit={handleUpdate} onCancel={() => setEditingProject(null)} isPending={updateProject.isPending} />
              </div>
            );
          }
          return (
            <div key={project.id} className="group flex items-center gap-3 rounded-md border border-gray-100 bg-white p-3 transition-colors hover:border-gray-200">
              <span className="h-5 w-5 flex-shrink-0 rounded-full" style={{ backgroundColor: project.color }} />
              <span className="flex-1 text-sm font-medium text-gray-900">{project.name}</span>
              <span className="font-mono text-xs text-gray-400">{project.color}</span>
              <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <button onClick={() => setEditingProject(project)} className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600" title="Edit">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => setDeletingProject(project)} className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500" title="Delete">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <ConfirmDialog open={!!deletingProject} title="Delete Project"
        message={`Delete "${deletingProject?.name}"? Existing time entries will be kept but unlinked from this project.`}
        onConfirm={handleDelete} onCancel={() => setDeletingProject(null)} />
    </>
  );
}
