"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDemo } from "./provider";
import { demoFieldsSchema, validateStep, type DemoFields } from "./validation";
import { ActionLink, Dialog } from "@/components/demo-ui";
const steps = ["Personal", "Contact", "Background", "Questions", "Document", "Review"];
export function ApplicationWizard() {
  const { draft, saveDraft, notify } = useDemo();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [fields, setFields] = useState<DemoFields>({
    name: draft?.name ?? "",
    region: draft?.region ?? "",
    email: draft?.email ?? "",
    bio: draft?.bio ?? "",
    response: draft?.response ?? "",
    document: draft?.document ?? "",
  });
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const change = (key: keyof DemoFields, value: string) => {
    setFields((old) => ({ ...old, [key]: value }));
    setError("");
  };
  const next = () => {
    const issue = validateStep(fields, step);
    if (issue) {
      setError(issue);
      return;
    }
    if (step === 5) {
      const result = demoFieldsSchema.safeParse(fields);
      if (!result.success) {
        setError("Complete all steps before submitting.");
        return;
      }
      setConfirm(true);
      return;
    }
    setError("");
    setStep((s) => s + 1);
  };
  return (
    <>
      <h1>Application wizard</h1>
      <p className="step-caption">
        Step {step + 1} of {steps.length} · {steps[step]}
      </p>
      <progress
        className="step-progress"
        value={step + 1}
        max={steps.length}
        aria-label="Application progress"
      />
      <ol className="steps">
        {steps.map((label, index) => (
          <li key={label} aria-current={step === index ? "step" : undefined}>
            {index + 1}. {label}
          </li>
        ))}
      </ol>
      <div className="panel">
        <h2>{steps[step]}</h2>
        <p>Use fictional information only. No data is sent to a server.</p>
        {step === 0 && (
          <label>
            Fictional display name
            <input value={fields.name} onChange={(e) => change("name", e.target.value)} />
          </label>
        )}
        {step === 1 && (
          <>
            <label>
              Demo contact region
              <input value={fields.region} onChange={(e) => change("region", e.target.value)} />
            </label>
            <label>
              Fictional email
              <input
                type="email"
                placeholder="participant@example.invalid"
                value={fields.email}
                onChange={(e) => change("email", e.target.value)}
              />
            </label>
          </>
        )}
        {step === 2 && (
          <label>
            Sample biography
            <textarea value={fields.bio} onChange={(e) => change("bio", e.target.value)} />
          </label>
        )}
        {step === 3 && (
          <>
            <p>
              Official competition questions await approval. This sample question demonstrates the
              form.
            </p>
            <label>
              What would the fictional participant like to share about cultural expression?
              <textarea
                value={fields.response}
                onChange={(e) => change("response", e.target.value)}
              />
            </label>
          </>
        )}
        {step === 4 && (
          <label>
            Local file selection preview
            <input
              type="file"
              onChange={(e) =>
                change("document", e.target.files?.length ? "Demo file selected" : "")
              }
            />
            <span>
              Only the selection state is used. File contents and names are not uploaded or saved.
            </span>
          </label>
        )}
        {step === 4 && (
          <label>
            Sample document
            <select value={fields.document} onChange={(e) => change("document", e.target.value)}>
              <option value="">Choose a sample</option>
              <option>Sample portfolio.pdf</option>
              <option>Demo file selected</option>
            </select>
          </label>
        )}
        {step === 5 && (
          <dl>
            {Object.entries(fields).map(([key, value]) => (
              <div key={key}>
                <dt>
                  {
                    {
                      name: "Display name",
                      region: "Region",
                      email: "Email",
                      bio: "Biography",
                      response: "Sample response",
                      document: "Document",
                    }[key]
                  }
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <div className="actions">
          <button
            className="action secondary"
            onClick={() => {
              saveDraft(fields, "Draft");
              notify("Demo draft saved in this session.");
            }}
          >
            Save draft
          </button>
          {step > 0 && (
            <button
              className="action secondary"
              onClick={() => {
                setStep(step - 1);
                setError("");
              }}
            >
              Previous
            </button>
          )}
          <button className="action" onClick={next}>
            {step === 5 ? "Review submission" : "Next"}
          </button>
        </div>
      </div>
      <Dialog open={confirm} onClose={() => setConfirm(false)} title="Confirm demo submission">
        <p>This only updates the local demonstration.</p>
        <button
          className="action"
          onClick={() => {
            saveDraft(fields, "Submitted");
            setConfirm(false);
            router.push("/portal/confirmation");
          }}
        >
          Confirm demo submission
        </button>
      </Dialog>
      <p className="mt-4">
        <ActionLink href="/portal" secondary>
          Back to overview
        </ActionLink>
      </p>
    </>
  );
}
