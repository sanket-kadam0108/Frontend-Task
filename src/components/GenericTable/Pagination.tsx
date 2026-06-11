import React from 'react';

interface PaginationProps {
  /** Current active page (1-based) */
  currentPage: number;
  /** Total number of pages – already accounting for search filter */
  totalPages: number;
  /** Callback when user clicks any page control */
  onPageChange: (page: number) => void;
  /** Total number of filtered rows (used for "Showing X–Y of Z" label) */
  totalItems: number;
  /** Rows displayed per page */
  pageSize: number;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
}) => {
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem   = Math.min(currentPage * pageSize, totalItems);

  const WINDOW = 5;
  const getPageWindow = (): number[] => {
    let start = Math.max(1, currentPage - Math.floor(WINDOW / 2));
    let end   = start + WINDOW - 1;

    if (end > totalPages) {
      end   = totalPages;
      start = Math.max(1, end - WINDOW + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const pageWindow = getPageWindow();
  const showStartEllipsis = pageWindow[0] > 1;
  const showEndEllipsis   = pageWindow[pageWindow.length - 1] < totalPages;

  return (
    <div className="pagination-wrapper" role="navigation" aria-label="Table pagination">
      <span className="pagination-info" aria-live="polite" aria-atomic="true">
        {totalItems === 0
          ? 'No results'
          : `Showing ${startItem}–${endItem} of ${totalItems}`}
      </span>

      <div className="pagination-controls">
        <button
          id="btn-first-page"
          className="page-btn page-nav"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          aria-label="Go to first page"
          title="First page"
        >
          «
        </button>

        <button
          id="btn-prev-page"
          className="page-btn page-nav"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
          title="Previous page"
        >
          ‹
        </button>

        {showStartEllipsis && (
          <span className="page-ellipsis" aria-hidden="true">…</span>
        )}

        {pageWindow.map((page) => (
          <button
            key={page}
            id={`btn-page-${page}`}
            className={`page-btn ${currentPage === page ? 'page-active' : ''}`}
            onClick={() => onPageChange(page)}
            aria-label={`Go to page ${page}`}
            aria-current={currentPage === page ? 'page' : undefined}
          >
            {page}
          </button>
        ))}

        {showEndEllipsis && (
          <span className="page-ellipsis" aria-hidden="true">…</span>
        )}

        <button
          id="btn-next-page"
          className="page-btn page-nav"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
          title="Next page"
        >
          ›
        </button>

        <button
          id="btn-last-page"
          className="page-btn page-nav"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          aria-label="Go to last page"
          title="Last page"
        >
          »
        </button>
      </div>
    </div>
  );
};

export default Pagination;
