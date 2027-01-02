"use client";
import { useState } from "react";
import { ActionLink, Badge, Empty, Workspace } from "@/components/demo-ui";
import { useDemo } from "./provider";
import { ApplicationWizard } from "./wizard";
export function PortalView({ section = [] }: { section?: string[] }) {
  const { draft, notify, profileName, setProfileName } = useDemo();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profileName);
  const route = section.join("/");
  let content;
  if (route === "application/new" || route === "application/edit" || route === "application")
    content = <ApplicationWizard />;
  else if (route === "confirmation")
    content = (
      <>
        <p className="eyebrow">Demo confirmation</p>
        <h1>Submission demonstrated</h1>
        <p>Your fictional application has been saved in this browser session.</p>
        <ActionLink href="/portal">Return to overview</ActionLink>
      </>
    );
  else if (route === "application/status" || route === "application/details")
    content = (
      <>
        <h1>Application details</h1>
        {draft ? (
          <div className="panel">
            <Badge status={draft.status} />
            <h2>{draft.name || "Untitled draft"}</h2>
            <p>{draft.bio || "No biography yet."}</p>
            <p>{draft.region}</p>
            <p>{draft.email}</p>
            <p>{draft.response}</p>
            <p>{draft.document}</p>
            <ActionLink href="/portal/application/edit" secondary>
              Edit or resubmit demo
            </ActionLink>
          </div>
        ) : (
          <Empty>
            No demo application yet.{" "}
            <ActionLink href="/portal/application/new">Start a demo application</ActionLink>
          </Empty>
        )}
      </>
    );
  else if (route === "profile" || route === "settings")
    content = (
      <>
        <h1>{route === "profile" ? "Participant profile" : "Account settings"}</h1>
        <div className="panel">
          <label>
            Demo display name
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setEditing(true);
              }}
            />
          </label>
          <button
            className="action"
            disabled={!editing || !name.trim()}
            onClick={() => {
              setProfileName(name.trim());
              setEditing(false);
              notify("Demo profile updated for this session.");
            }}
          >
            Save demo settings
          </button>
        </div>
      </>
    );
  else if (route === "notifications")
    content = (
      <>
        <h1>Notifications</h1>
        {draft && draft.status !== "Draft" ? (
          <div className="panel">
            <h2>Application update</h2>
            <p>Demo status: {draft.status}</p>
            <ActionLink href="/portal/application/details" secondary>
              View application
            </ActionLink>
          </div>
        ) : (
          <Empty>No demo notifications yet.</Empty>
        )}
      </>
    );
  else if (route === "")
    content = (
      <>
        <p className="eyebrow">Participant workspace</p>
        <h1>Your overview</h1>
        <p>Explore the sample participant journey.</p>
        <div className="panel">
          <h2>Application</h2>
          {draft ? (
            <>
              <Badge status={draft.status} />
              <p>{draft.name || "Untitled draft"}</p>
              <ActionLink href="/portal/application/details">View details</ActionLink>
            </>
          ) : (
            <>
              <p>No application has been started in this demo.</p>
              <ActionLink href="/portal/application/new">Start application demo</ActionLink>
            </>
          )}
        </div>
        <div className="panel">
          <h2>Profile and updates</h2>
          <div className="actions">
            <ActionLink href="/portal/profile" secondary>
              View profile
            </ActionLink>
            <ActionLink href="/portal/notifications" secondary>
              Notifications
            </ActionLink>
          </div>
        </div>
      </>
    );
  else
    content = (
      <Empty>
        This demo section is unavailable. <ActionLink href="/portal">Return to overview</ActionLink>
      </Empty>
    );
  return <Workspace area="portal">{content}</Workspace>;
}
