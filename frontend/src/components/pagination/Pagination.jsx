export default function Pagination({ page, pageSize, total, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  if (totalPages <= 1) return null;

  const pages = [];
  const addPage = (p) => {
    if (p >= 1 && p <= totalPages && !pages.includes(p)) {
      pages.push(p);
    }
  };

  addPage(1);
  addPage(page - 1);
  addPage(page);
  addPage(page + 1);
  addPage(totalPages);

  pages.sort((a, b) => a - b);

  const display = [];
  for (let i = 0; i < pages.length; i++) {
    display.push(pages[i]);
    if (i < pages.length - 1 && pages[i + 1] !== pages[i] + 1) {
      display.push("...");
    }
  }

  return (
    <div className="flex items-center justify-center gap-2 py-4 bg-creamy">
      {display.map((item, idx) =>
        item === "..." ? (
          <span
            key={`dots-${idx}`}
            className="px-2 text-xs text-slate-500 select-none"
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            onClick={() => onPageChange(item)}
            className={`min-w-[40px] rounded-md border text-xs py-1.5 px-3 transition ${
              item === page
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-border-light hover:bg-creamy"
            }`}
          >
            {item}
          </button>
        )
      )}
    </div>
  );
}
