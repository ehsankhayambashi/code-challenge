import type { Item } from "../types";

interface ItemTableProps {
  items: Item[];
}

export default function ItemTable({ items }: ItemTableProps) {
  const formatToJalali = (dateString: string) => {
    try {
      return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(dateString));
    } catch {
      return "خطا در تاریخ";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-700 text-sm font-semibold">
              <th className="p-4 w-16 text-center">شناسه</th>
              <th className="p-4">عنوان</th>
              <th className="p-4">توضیحات</th>
              <th className="p-4 w-44 text-center">تاریخ ایجاد (شمسی)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-600 text-sm">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 text-center font-medium text-gray-900">
                  {item.id}
                </td>
                <td className="p-4 font-semibold text-gray-800">
                  {item.title}
                </td>
                <td className="p-4 text-gray-500 max-w-xs truncate">
                  {item.description}
                </td>
                <td
                  className="p-4 text-center text-gray-500 whitespace-nowrap"
                  dir="ltr"
                >
                  {formatToJalali(item.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
