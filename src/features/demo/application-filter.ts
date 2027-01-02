import type { DemoApplication } from "./data";
export function filterApplications(applications: DemoApplication[], query: string, status: string) {
  const term = query.trim().toLowerCase();
  return applications.filter(
    (application) =>
      (application.name + " " + application.id).toLowerCase().includes(term) &&
      (status === "All" || application.status === status),
  );
}
