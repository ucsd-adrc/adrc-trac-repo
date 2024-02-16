import { ENDPOINTS } from "@/app/constants";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ColumnDef, CoreRow, RowData, flexRender, getCoreRowModel, getPaginationRowModel, useReactTable } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

// https://tanstack.com/table/v8/docs/api/core/column-def#meta
declare module '@tanstack/react-table' {
  interface TableMeta<TData extends RowData> {
    revertData: (rowIndex: number) => void
    saveData: (rowIndex: number) => void
    toggleRowEdit: (rowId: string) => void
    updateData: (rowIndex: number, columnId: string, value: unknown) => void
    endpoint?: ValueOf<typeof ENDPOINTS>
    editedRows: {[key: string]: boolean}
  }
}

export default function DataTable<TData>({
  data,
  columns,
  endpoint,
  editable = false,
  paginated = false,
  originalData,
  setOriginalData,
  setData,
}: {
  data: TData[]
  columns: ColumnDef<TData, ValueOf<TData>>[]
  endpoint?: ValueOf<typeof ENDPOINTS>
  editable?: boolean
  paginated?: boolean
  originalData?: TData[]
  setOriginalData?: Dispatch<SetStateAction<TData[]>>
  setData?: Dispatch<SetStateAction<TData[]>>
}) {
  const [editedRows, setEditedRows] = useState<{[key: string]: boolean}>({});

  const table = useReactTable<TData>({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      revertData: (rowIndex) => {
        setData!((old) => old.map<TData>((row, index) =>
          index === rowIndex ? originalData![rowIndex] : row
        ));
      },
      saveData: (rowIndex) => {
        setOriginalData!((old) => old.map<TData>((row, index) => 
          index === rowIndex ? data[rowIndex] : row
        ))
      },
      toggleRowEdit: (rowId) => {
        setEditedRows((old) => ({
          ...old,
          [rowId]: !old[rowId]
        }))
      },
      updateData: (rowIndex, columnId, value) => {
        setData!((old) => old.map((row, index) => {
          if (index === rowIndex) {
            return {
              ...old[rowIndex],
              [columnId]: value,
            };
          }
          return row;
        }))
      },
      endpoint: endpoint,
      editedRows: editedRows,
    },
    getPaginationRowModel: paginated ? (getPaginationRowModel()) : (undefined),
  })

  return (
    <div className="rounded-md border bg-white w-full p-2 space-y-2">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <TableHead key={header.id}>
                  {header.isPlaceholder ? null : flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </TableHead>
              ))
              }
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map(row => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id} className="py-1">
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )
                  }
                </TableCell>
              ))
              }
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex gap-2 justify-end">
        {
          paginated && <>
            <button
              type='button'
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.setPageIndex(0)}
              className="border rounded p-1">
              {'<<'}
            </button>
            <button
              type='button'
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
              className="border rounded p-1">
              {'< '}
            </button>
            <button
              type='button'
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
              className="border rounded p-1">
              {' >'}
            </button>
            <button
              type='button'
              disabled={!table.getCanNextPage()}
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              className="border rounded p-1">
              {'>>'}
            </button>
          </>
        }
        {
          editable &&
          <button
            type='button'
            onClick={() => setData!(data.concat([[]] as TData[]))}
            className="border rounded p-1 px-4">
            +
          </button>
        }
      </div>
    </div>
  )
}