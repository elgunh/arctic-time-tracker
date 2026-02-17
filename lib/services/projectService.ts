import { projectRepo } from "@/lib/repositories/projectRepo";
import { createProjectSchema, updateProjectSchema, type CreateProjectInput, type UpdateProjectInput } from "@/lib/validations/project";

export const projectService = {
  getAll() { return projectRepo.findAll(); },
  getById(id: string) { return projectRepo.findById(id); },
  create(input: CreateProjectInput) {
    const data = createProjectSchema.parse(input);
    return projectRepo.create(data);
  },
  update(id: string, input: UpdateProjectInput) {
    const data = updateProjectSchema.parse(input);
    return projectRepo.update(id, data);
  },
  remove(id: string) { return projectRepo.remove(id); },
};
