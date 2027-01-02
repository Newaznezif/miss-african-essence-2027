import { ActionLink } from "@/components/demo-ui";
export function DemoEntry({ kind }: { kind: "register" | "login" | "forgot" | "reset" }) {
  const titles = {
    register: "Registration preview",
    login: "Participant login preview",
    forgot: "Password recovery preview",
    reset: "Password reset preview",
  };
  return (
    <section className="content-page">
      <p className="eyebrow">Frontend demonstration</p>
      <h1>{titles[kind]}</h1>
      <p>Account services are not connected. No credentials are collected or verified here.</p>
      <div className="panel">
        <h2>Account screen preview</h2>
        <p>Example fields for the future account experience.</p>
        {(kind === "register" || kind === "login" || kind === "forgot") && (
          <label>
            Example email
            <input value="participant@example.invalid" readOnly />
          </label>
        )}
        {(kind === "register" || kind === "login" || kind === "reset") && (
          <label>
            Password field preview
            <input disabled placeholder="Not collected" />
          </label>
        )}
        <p>Open the demo workspace to explore the participant journey without signing in.</p>
        <div className="actions">
          <ActionLink href="/portal">Open demo portal</ActionLink>
          <ActionLink href="/portal/application/new" secondary>
            Start application demo
          </ActionLink>
        </div>
      </div>
      <div className="actions">
        <ActionLink href="/register" secondary>
          Registration preview
        </ActionLink>
        <ActionLink href="/login" secondary>
          Login preview
        </ActionLink>
        <ActionLink href="/forgot-password" secondary>
          Recovery preview
        </ActionLink>
        <ActionLink href="/reset-password" secondary>
          Reset preview
        </ActionLink>
        <ActionLink href="/admin/login" secondary>
          Staff entry
        </ActionLink>
      </div>
    </section>
  );
}
