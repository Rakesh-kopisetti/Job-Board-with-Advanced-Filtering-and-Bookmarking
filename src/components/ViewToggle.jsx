function ViewToggle({ viewMode, onChange }) {
  return (
    <div className="view-toggle" role="group" aria-label="Toggle job list view">
      <button
        type="button"
        data-testid="grid-view-btn"
        className={viewMode === "grid" ? "active" : ""}
        onClick={() => onChange("grid")}
      >
        Grid View
      </button>
      <button
        type="button"
        data-testid="list-view-btn"
        className={viewMode === "list" ? "active" : ""}
        onClick={() => onChange("list")}
      >
        List View
      </button>
    </div>
  );
}

export default ViewToggle;
