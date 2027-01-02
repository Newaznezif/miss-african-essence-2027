export function WorkspaceLoading() {
  return (
    <div className="content-page" role="status" aria-label="Loading workspace">
      <p className="eyebrow">Loading workspace</p>
      <div className="skeleton-line" />
      <div className="skeleton-panel" />
    </div>
  );
}
