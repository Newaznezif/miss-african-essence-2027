export type ApplicationStatus =
  "Draft" | "Submitted" | "In review" | "Approved" | "Needs information" | "Declined";
export type DemoApplication = {
  email?: string;
  response?: string;
  id: string;
  name: string;
  region: string;
  bio: string;
  status: ApplicationStatus;
  notes: string[];
  document: string;
};
export const initialApplications: DemoApplication[] = [
  {
    id: "DEMO-001",
    name: "Amina Example",
    region: "Demo region A",
    bio: "A fictional cultural storyteller.",
    status: "In review",
    notes: [],
    document: "Sample portfolio.pdf",
  },
  {
    id: "DEMO-002",
    name: "Zuri Example",
    region: "Demo region B",
    bio: "A fictional arts advocate.",
    status: "Submitted",
    notes: [],
    document: "Sample portfolio.pdf",
  },
  {
    id: "DEMO-003",
    name: "Nia Example",
    region: "Demo region C",
    bio: "A fictional creative mentor.",
    status: "Needs information",
    notes: [],
    document: "Sample portfolio.pdf",
  },
];
export const statuses: ApplicationStatus[] = [
  "Draft",
  "Submitted",
  "In review",
  "Approved",
  "Needs information",
  "Declined",
];
