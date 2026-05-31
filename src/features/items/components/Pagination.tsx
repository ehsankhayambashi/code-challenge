interface PaginationProps {
  skip: number;
  take: number;
  total: number;
  onPageChange: (newSkip: number) => void;
}

export default function Pagination({
  skip,
  take,
  total,
  onPageChange,
}: PaginationProps) {
  const currentPage = Math.floor(skip / take) + 1;
  const totalPages = Math.ceil(total / take);

  return (
    <div
      className="flex flex-col sm:flex-row items-center justify-between p-4 bg-gray-50 border-t border-gray-200 rounded-b-xl gap-4"
      dir="ltr"
    >
      <button
        onClick={() => onPageChange(skip - take)}
        disabled={skip === 0}
        className="w-full sm:w-auto px-4 py-2 border rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        Previous
      </button>

      <span className="text-sm text-gray-600">
        Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> (
        {total} items total)
      </span>

      <button
        onClick={() => onPageChange(skip + take)}
        disabled={skip + take >= total}
        className="w-full sm:w-auto px-4 py-2 border rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        Next
      </button>
    </div>
  );
}
