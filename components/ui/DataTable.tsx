import React from 'react';
import { Search } from 'lucide-react';

export interface ColumnDef {
  key: string;
  label: string;
  minWidth?: string;
  render?: (row: any) => React.ReactNode;
}

interface DataTableProps {
  data: any[];
  columns: ColumnDef[];
}

export function DataTable({ data, columns }: DataTableProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">{data.length} resultados encontrados</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-white border-b border-gray-200">
            <tr>
              {columns.map((col) => (
                <th 
                  key={col.key} 
                  className="px-6 py-4 font-semibold whitespace-nowrap"
                  style={{ minWidth: col.minWidth || 'auto' }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.length > 0 ? (
              data.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50/80 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="px-6 py-4 text-gray-700">
                      {col.render ? col.render(row) : (
                        <span className="line-clamp-3" title={String(row[col.key] || '-')}>
                          {row[col.key] || '-'}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500">
                  <div className="flex flex-col items-center justify-center">
                    <Search className="h-8 w-8 mb-3 text-gray-300" />
                    <p className="font-medium text-gray-600">Nenhum resultado corresponde aos filtros</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
