function Pagination({ page, totalPages, onPageChange }) {
  const canGoPrev = page > 1;
  const canGoNext = page < totalPages;

  return (
    <div data-testid="pagination-controls" className="pagination-controls">
      <button type="button" onClick={() => onPageChange(page - 1)} disabled={!canGoPrev}>
        Previous
      </button>
      <span>
        Page {page} of {Math.max(totalPages, 1)}
      </span>
      <button
        type="button"
        data-testid="pagination-next"
        onClick={() => onPageChange(page + 1)}
        disabled={!canGoNext}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
