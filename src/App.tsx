import { useSearchParams } from "react-router-dom";
import { useItems } from "./features/items/hooks/useItems";
import ItemTable from "./features/items/components/ItemTable";
import Pagination from "./features/items/components/Pagination";
import Loader from "./components/Loader";
import { useEffect } from "react";

export default function App() {
  const [searchParams, setSearchParams] = useSearchParams();

  const skip = parseInt(searchParams.get("skip") || "0", 10);
  const take = parseInt(searchParams.get("take") || "10", 10);

  useEffect(() => {
    const hasSkip = searchParams.has("skip");
    const hasTake = searchParams.has("take");

    if (!hasSkip || !hasTake) {
      setSearchParams(
        {
          skip: (searchParams.get("skip") || "0").toString(),
          take: (searchParams.get("take") || "10").toString(),
        },
        { replace: true },
      );
    }
  }, [setSearchParams]);

  const { data, isLoading, isError, error } = useItems(skip, take);

  const handlePageChange = (newSkip: number) => {
    setSearchParams({ skip: newSkip.toString(), take: take.toString() });
  };

  const handleTakeChange = (newTake: number) => {
    setSearchParams({ skip: "0", take: newTake.toString() });
  };

  return (
    <div className="max-w-6xl mx-auto p-6" dir="rtl">
      <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            لیست آیتم‌ها (با ساختار ماژولار)
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            TypeScript • Feature-Based Architecture
          </p>
        </div>

        <div className="flex items-center gap-2 mt-4 md:mt-0" dir="ltr">
          <label className="text-sm text-gray-600 font-medium">
            Items per page:
          </label>
          <select
            value={take}
            onChange={(e) => handleTakeChange(Number(e.target.value))}
            className="border rounded-lg p-1.5 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </header>

      {isLoading && <Loader />}

      {isError && (
        <div
          className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-center my-6"
          dir="ltr"
        >
          <p className="font-bold">Error Fetching Data</p>
          <p className="text-sm">{(error as Error).message}</p>
        </div>
      )}

      {data && (
        <div className="border border-gray-200 rounded-xl shadow-sm bg-white">
          <ItemTable items={data.data} />
          <Pagination
            skip={skip}
            take={take}
            total={data.total}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
}
