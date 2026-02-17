export interface Project {
  id: string;
  name: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export interface TimeEntry {
  id: string;
  taskName: string;
  projectId: string | null;
  project: Project | null;
  startTime: string | null;
  endTime: string | null;
  durationMinutes: number;
  entryDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReportResult {
  rangeStart: string;
  rangeEnd: string;
  totalMinutes: number;
  byProject: ProjectSummary[];
  entries: ReportEntry[];
}

export interface ProjectSummary {
  projectId: string | null;
  projectName: string;
  projectColor: string;
  totalMinutes: number;
}

export interface ReportEntry {
  id: string;
  entryDate: string;
  taskName: string;
  projectName: string;
  projectColor: string;
  durationMinutes: number;
  startTime: string | null;
  endTime: string | null;
}
