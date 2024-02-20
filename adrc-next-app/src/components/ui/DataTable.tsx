import { ENDPOINTS } from "@/app/constants";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ColumnDef, CoreRow, RowData, flexRender, getCoreRowModel, getPaginationRowModel, useReactTable } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

// https://tanstack.com/table/v8/docs/api/core/column-def#meta
declare module '@tanstack/react-table' {
  interface TableMeta<TData extends RowData> {
    revertLocalData: (rowIndex: number) => void
    saveServerData: (rowIndex: number) => void
    toggleRowEdit: (rowId: string) => void
    updateLocalData: (rowIndex: number, columnId: string, value: unknown) => void
    endpoint?: ValueOf<typeof ENDPOINTS>
    editedRows: {[key: string]: boolean}
  }
}

export default function DataTable<TData>({
  localData: localData,
  columns,
  endpoint,
  editable = false,
  paginated = false,
  serverData: serverData,
  setServerData: setServerData,
  setLocalData: setLocalData,
}: {
  localData: TData[]
  columns: ColumnDef<TData, ValueOf<TData>>[]
  endpoint?: ValueOf<typeof ENDPOINTS>
  editable?: boolean
  paginated?: boolean
  serverData?: TData[]
  setServerData?: Dispatch<SetStateAction<TData[]>>
  setLocalData?: Dispatch<SetStateAction<TData[]>>
}) {
  const [editedRows, setEditedRows] = useState<{[key: string]: boolean}>({});

  const table = useReactTable<TData>({
    data: localData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      revertLocalData: (rowIndex) => {
        setLocalData!((old) => old.map<TData>((row, index) =>
          index === rowIndex ? serverData![rowIndex] : row
        ));
      },
      saveServerData: (rowIndex) => {
        setServerData!((old) => old.map<TData>((row, index) => 
          index === rowIndex ? localData[rowIndex] : row
        ))
      },
      toggleRowEdit: (rowId) => {
        setEditedRows((old) => ({
          ...old,
          [rowId]: !old[rowId]
        }))
      },
      updateLocalData: (rowIndex, columnId, value) => {
        setLocalData!((old) => old.map((row, index) => {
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
            onClick={() => setLocalData!(localData.concat([[]] as TData[]))}
            className="border rounded p-1 px-4">
            +
          </button>
        }
      </div>
    </div>
  )
}