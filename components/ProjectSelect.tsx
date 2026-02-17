"use client";

import { useProjects } from "@/hooks/useProjects";

interface ProjectSelectProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function ProjectSelect({ value, onChange, className = "" }: ProjectSelectProps) {
  const { data: projects = [], isLoading } = useProjects();
  return (
    <div className={`relative ${className}`}>
      <select value={value} onChange={(e) => onChange(e.target.value)} disabled={isLoading}
        className="w-full appearance-none rounded-md border border-gray-300 bg-white px-3 py-2 pr-8 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
        <option value="">Select a project...</option>
        {projects.map((project) => (
          <option key={project.id} value={project.id}>{project.name}</option>
        ))}
      </select>
      {value && projects.length > 0 && (
        <span className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full"
          style={{ backgroundColor: projects.find((p) => p.id === value)?.color ?? "transparent" }} />
      )}
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
        <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
