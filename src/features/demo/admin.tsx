"use client";
import { useState } from "react";
import { ActionLink, Badge, Dialog, Empty, Workspace } from "@/components/demo-ui";
import { statuses, type ApplicationStatus } from "./data";
import { useDemo } from "./provider";
import { filterApplications } from "./application-filter";
export function AdminView({ section = [] }: { section?: string[] }) {
  const { applications, update, notify } = useDemo();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [decision, setDecision] = useState<ApplicationStatus | null>(null);
  const [note, setNote] = useState("");
  const [documentOpen, setDocumentOpen] = useState(false);
  const route = section.join("/");
  const record =
    section[0] === "applications" && section[1]
      ? applications.find((a) => a.id === section[1])
      : undefined;
  const filtered = filterApplications(applications, query, filter);
  let content;
  if (route === "login")
    content = (
      <>
        <h1>Staff access demo</h1>
        <p>This is a visual entry point. No authentication is performed.</p>
        <ActionLink href="/admin">Enter demo workspace</ActionLink>
      </>
    );
  else if (section[0] === "applications" && section[1])
    content = record ? (
      <>
        <p className="eyebrow">Application {record.id}</p>
        <h1>{record.name}</h1>
        <Badge status={record.status} />
        <div className="panel">
          <h2>Application review</h2>
          <p>{record.region}</p>
          <p>{record.bio}</p>
          <h3>Document review</h3>
          <p>{record.document || "No sample document"} · Demo only</p>
          <button
            className="action secondary"
            disabled={!record.document}
            onClick={() => setDocumentOpen(true)}
          >
            Preview sample document
          </button>
          <Dialog
            open={documentOpen}
            onClose={() => setDocumentOpen(false)}
            title="Sample document preview"
          >
            <p>This is a fictional portfolio placeholder. No file has been uploaded.</p>
          </Dialog>
          <label>
            Demo review note
            <textarea value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          <button
            className="action secondary"
            disabled={!note.trim()}
            onClick={() => {
              update(record.id, { notes: [...record.notes, note.trim()] });
              setNote("");
              notify("Demo note saved.");
            }}
          >
            Save note
          </button>
          {record.notes.map((n, i) => (
            <p key={i}>{n}</p>
          ))}
        </div>
        <div className="actions">
          {(["Approved", "Declined", "Needs information"] as ApplicationStatus[]).map((s) => (
            <button className="action secondary" key={s} onClick={() => setDecision(s)}>
              {s === "Needs information"
                ? "Request information"
                : s === "Approved"
                  ? "Approve"
                  : "Decline"}
            </button>
          ))}
        </div>
        <Dialog
          open={decision !== null}
          onClose={() => setDecision(null)}
          title="Confirm demo decision"
        >
          <p>Change this fictional record to {decision}?</p>
          <button
            className="action"
            onClick={() => {
              if (decision) update(record.id, { status: decision });
              setDecision(null);
              notify("Demo decision recorded.");
            }}
          >
            Confirm
          </button>
        </Dialog>
        <ActionLink href="/admin/applications" secondary>
          Back to applications
        </ActionLink>
      </>
    ) : (
      <Empty>
        Demo application not found.{" "}
        <ActionLink href="/admin/applications">View applications</ActionLink>
      </Empty>
    );
  else if (route === "applications" || route === "applicants")
    content = (
      <>
        <h1>{route === "applicants" ? "Applicant directory" : "Applications"}</h1>
        <div className="filter-row">
          <label>
            Search
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              placeholder="Name or reference"
            />
          </label>
          <label>
            Status
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(0);
              }}
            >
              <option>All</option>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
        {filtered.length ? (
          <>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Applicant</th>
                    <th>Status</th>
                    <th>Review</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.slice(page * 3, page * 3 + 3).map((a) => (
                    <tr key={a.id}>
                      <td data-label="Reference">{a.id}</td>
                      <td data-label="Applicant">{a.name || "Untitled"}</td>
                      <td data-label="Status">
                        <Badge status={a.status} />
                      </td>
                      <td data-label="Review">
                        <ActionLink href={"/admin/applications/" + a.id} secondary>
                          Review
                        </ActionLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="actions">
              <button
                className="action secondary"
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </button>
              <span>
                Page {page + 1} of {Math.ceil(filtered.length / 3)}
              </span>
              <button
                className="action secondary"
                disabled={(page + 1) * 3 >= filtered.length}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <Empty>
            No matching demo records.{" "}
            <button
              className="text-action"
              onClick={() => {
                setQuery("");
                setFilter("All");
                setPage(0);
              }}
            >
              Clear filters
            </button>
          </Empty>
        )}
      </>
    );
  else if (route === "reports")
    content = (
      <>
        <h1>Reports</h1>
        <div className="metrics">
          {statuses
            .filter((s) => applications.some((a) => a.status === s))
            .map((s) => (
              <div className="panel" key={s}>
                <p>{s}</p>
                <strong>{applications.filter((a) => a.status === s).length}</strong>
              </div>
            ))}
        </div>
      </>
    );
  else if (route === "notifications")
    content = (
      <>
        <h1>Notifications</h1>
        <Empty>No staff demo notifications.</Empty>
      </>
    );
  else if (route === "settings" || route === "profile")
    content = (
      <>
        <h1>Staff settings</h1>
        <div className="panel">
          <p>Demo staff workspace</p>
          <button
            className="action secondary"
            onClick={() => notify("Demo preferences acknowledged.")}
          >
            Acknowledge preferences
          </button>
        </div>
      </>
    );
  else if (route === "")
    content = (
      <>
        <p className="eyebrow">Staff workspace</p>
        <h1>Administration overview</h1>
        <div className="metrics">
          <div className="panel">
            <p>Demo applications</p>
            <strong>{applications.length}</strong>
          </div>
          <div className="panel">
            <p>In review</p>
            <strong>{applications.filter((a) => a.status === "In review").length}</strong>
          </div>
        </div>
        <div className="actions">
          <ActionLink href="/admin/applications">Review applications</ActionLink>
          <ActionLink href="/admin/applicants" secondary>
            Applicant directory
          </ActionLink>
          <ActionLink href="/admin/login" secondary>
            Staff entry
          </ActionLink>
        </div>
      </>
    );
  else
    content = (
      <Empty>
        Section unavailable. <ActionLink href="/admin">Return to overview</ActionLink>
      </Empty>
    );
  return <Workspace area="admin">{content}</Workspace>;
}
