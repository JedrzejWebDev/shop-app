type PropsPagination = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PropsPagination) => {
  if (totalPages <= 1) return null; // brak paginacji przy małej ilości

  const maxVisible = 3;
  let startPage = Math.max(currentPage - 1, 1);
  const endPage = Math.min(startPage + maxVisible - 1, totalPages);

  // Dopasowanie jeśli jesteśmy blisko końca
  if (endPage - startPage + 1 < maxVisible) {
    startPage = Math.max(endPage - maxVisible + 1, 1);
  }

  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <nav className="no-focus">
      <ul className="pagination justify-content-center">
        {/* Strzałka wstecz */}
        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
          >
            &laquo;
          </button>
        </li>

        {/* Widoczne numery stron */}
        {pages.map((num) => (
          <li
            key={num}
            className={`page-item ${num === currentPage ? "active" : ""}`}
          >
            <button className="page-link" onClick={() => onPageChange(num)}>
              {num}
            </button>
          </li>
        ))}

        {/* Strzałka w przód */}
        <li
          className={`page-item ${
            currentPage === totalPages ? "disabled" : ""
          }`}
        >
          <button
            className="page-link"
            onClick={() =>
              currentPage < totalPages && onPageChange(currentPage + 1)
            }
          >
            &raquo;
          </button>
        </li>
      </ul>
    </nav>
  );
};
