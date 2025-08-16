// src/components/DataTable.tsx
import React, { useState } from "react";

export interface Column<T> {
  key: keyof T;
  label: string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T extends { id: number | string }>({
  data,
  columns,
  loading,
  selectable,
  onRowSelect,
}: DataTableProps<T>) {
  const [selected, setSelected] = useState<T[]>([]);
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [asc, setAsc] = useState(true);

  const handleSelect = (row: T) => {
    let updated: T[];
    if (selected.includes(row)) {
      updated = selected.filter((r) => r !== row);
    } else {
      updated = [...selected, row];
    }
    setSelected(updated);
    onRowSelect?.(updated);
  };

  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      setAsc(!asc);
    } else {
      setSortKey(key);
      setAsc(true);
    }
  };

  const sortedData = sortKey
    ? [...data].sort((a, b) => {
        if (a[sortKey]! < b[sortKey]!) return asc ? -1 : 1;
        if (a[sortKey]! > b[sortKey]!) return asc ? 1 : -1;
        return 0;
      })
    : data;

  if (loading) return <p>Loading...</p>;
  if (!data.length) return <p>No data available</p>;

  return (
    <table className="min-w-full border border-gray-300 rounded-md">
      <thead className="bg-gray-100">
        <tr>
          {selectable && <th></th>}
          {columns.map((col) => (
            <th
              key={String(col.key)}
              onClick={() => handleSort(col.key)}
              className="px-4 py-2 cursor-pointer text-left"
            >
              {col.label} {sortKey === col.key ? (asc ? "▲" : "▼") : ""}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row) => (
          <tr key={row.id} className="border-t">
            {selectable && (
              <td className="px-2">
                <input
                  type="checkbox"
                  checked={selected.includes(row)}
                  onChange={() => handleSelect(row)}
                />
              </td>
            )}
            {columns.map((col) => (
              <td key={String(col.key)} className="px-4 py-2">
                {String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
