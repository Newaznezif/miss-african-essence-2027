"use client";
import type { DemoFields } from "./validation";
import { createContext, useContext, useState, type ReactNode } from "react";
import { initialApplications, type DemoApplication, type ApplicationStatus } from "./data";
type DemoContextValue = {
  applications: DemoApplication[];
  update: (id: string, patch: Partial<DemoApplication>) => void;
  saveDraft: (fields: DemoFields, status: ApplicationStatus) => void;
  draft: DemoApplication | undefined;
  checkIns: string[];
  addCheckIn: (id: string) => void;
  profileName: string;
  setProfileName: (name: string) => void;
  notice: string;
  notify: (message: string) => void;
};
const DemoContext = createContext<DemoContextValue | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState(initialApplications);
  const [notice, setNotice] = useState("");
  const [profileName, setProfileName] = useState("Demo Participant");
  const [checkIns, setCheckIns] = useState<string[]>([]);
  const addCheckIn = (id: string) =>
    setCheckIns((items) => (items.includes(id) ? items : [...items, id]));
  const update = (id: string, patch: Partial<DemoApplication>) =>
    setApplications((items) =>
      items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  const saveDraft: DemoContextValue["saveDraft"] = (fields, status) =>
    setApplications((items) => {
      const record: DemoApplication = { ...fields, id: "DEMO-004", status, notes: [] };
      return [...items.filter((item) => item.id !== record.id), record];
    });
  return (
    <DemoContext.Provider
      value={{
        applications,
        profileName,
        setProfileName,
        update,
        saveDraft,
        checkIns,
        addCheckIn,
        draft: applications.find((item) => item.id === "DEMO-004"),
        notice,
        notify: setNotice,
      }}
    >
      {children}
      {notice && (
        <div className="demo-toast" role="status">
          {notice}
          <button onClick={() => setNotice("")} aria-label="Dismiss notification">
            ×
          </button>
        </div>
      )}
    </DemoContext.Provider>
  );
}
export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("Demo provider missing");
  return context;
}
