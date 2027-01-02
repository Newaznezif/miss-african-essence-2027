"use client";
import { useState } from "react";
import { useDemo } from "./provider";
import { Dialog, Empty, Workspace } from "@/components/demo-ui";
type Result = "Valid" | "Invalid" | "Revoked" | "Already checked in";
const resultGuidance: Record<Result, string> = {
  Valid: "The sample pass is ready for a demo check-in.",
  Invalid: "The sample reference was not recognized. Check it and try again.",
  Revoked: "This sample pass has been revoked. Check-in is unavailable.",
  "Already checked in": "This sample pass has already been used.",
};
export function ScannerView({ history = false }: { history?: boolean }) {
  const [result, setResult] = useState<Result | null>(null);
  const { checkIns: records, addCheckIn } = useDemo();
  const [confirm, setConfirm] = useState(false);
  const [camera, setCamera] = useState(false);
  const [lookup, setLookup] = useState("");
  return (
    <Workspace area="scanner">
      {history ? (
        <>
          <h1>Check-in history</h1>
          {records.length ? (
            <ul className="panel">
              {records.map((r, i) => (
                <li key={i}>{r} · Demo check-in</li>
              ))}
            </ul>
          ) : (
            <Empty>No demo check-ins yet.</Empty>
          )}
        </>
      ) : (
        <>
          <h1>Event check-in</h1>
          <div className="panel">
            <h2>Scanner demonstration</h2>
            <div className="scanner-frame" aria-hidden="true">
              ◇
            </div>
            <p>Camera access is simulated. No camera or pass data is used.</p>
            <button className="action secondary" onClick={() => setCamera((v) => !v)}>
              {camera ? "End camera simulation" : "Simulate camera permission"}
            </button>
            {camera && <p role="status">Demo camera permission shown as granted.</p>}
            <label>
              Simulated result
              <select
                value={result ?? ""}
                onChange={(e) => setResult((e.target.value || null) as Result | null)}
              >
                <option value="">Select a result</option>
                {(["Valid", "Invalid", "Revoked", "Already checked in"] as Result[]).map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            {result && (
              <div
                className={
                  result === "Valid" ? "scan-result scan-valid" : "scan-result scan-warning"
                }
                role="status"
              >
                <h3>{result} demo pass</h3>
                <p>{resultGuidance[result]}</p>
                {result === "Valid" && (
                  <button className="action" onClick={() => setConfirm(true)}>
                    Confirm check-in demo
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="panel">
            <h2>Manual lookup demo</h2>
            <label>
              Fictional reference
              <input
                value={lookup}
                onChange={(e) => setLookup(e.target.value)}
                placeholder="DEMO-001"
              />
            </label>
            <button
              className="action secondary"
              disabled={!lookup.trim()}
              onClick={() => setResult(lookup.trim() === "DEMO-001" ? "Valid" : "Invalid")}
            >
              Look up sample
            </button>
          </div>
          <Dialog open={confirm} onClose={() => setConfirm(false)} title="Confirm demo check-in">
            <p>This changes only the current demonstration.</p>
            <button
              className="action"
              onClick={() => {
                addCheckIn("DEMO-001");
                setResult("Already checked in");
                setConfirm(false);
              }}
            >
              Confirm
            </button>
          </Dialog>
        </>
      )}
    </Workspace>
  );
}
