/** Stable URL slug for a project name (e.g. "Management Platform" → "management-platform"). */
export function projectSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function findProjectBySlug<T extends { name: string }>(
  projects: T[],
  slug: string,
): T | undefined {
  return projects.find((p) => projectSlug(p.name) === slug);
}
