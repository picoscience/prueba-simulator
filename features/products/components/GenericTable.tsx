import { ReactNode } from "react";

interface GenericTableProps<T> {
  data: T[];
  columns: {
    key: keyof T;
    label: ReactNode;
    render?: (item: T, index: number) => ReactNode;
  }[];
  getRowKey?: (item: T) => string | number;
  actions?: (item: T) => ReactNode;
}

export default function GenericTable<T>({
  data,
  columns,
  getRowKey,
  actions,
}: GenericTableProps<T>) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="text-sm text-gray-500 border-b border-gray-200">
          {columns.map((col) => (
            <th key={String(col.key)} className="p-3 text-left font-medium">
              {col.label}
            </th>
          ))}
          {actions && <th className="p-3 text-center font-medium">Acciones</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => {
          const rowKey = getRowKey?.(item) ?? index;
          return (
            <tr
              key={rowKey}
              className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition"
            >
              {columns.map((col) => (
                <td key={String(col.key)} className="p-3 text-sm text-gray-700">
                  {col.render ? col.render(item, index) : String(item[col.key])}
                </td>
              ))}
              {actions && (
                <td className="flex items-center justify-center py-1">
                  {actions(item)}
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
