import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ColumnDef, flexRender, getCoreRowModel, getPaginationRowModel, useReactTable } from "@tanstack/react-table";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  editable?: boolean
}

export default function DataTable<TData, TValue>({
  columns,
  data,
  editable = false
}: DataTableProps<TData, TValue>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    meta: editable ? {
    } : {}
    // {
    //   editedRows,
    //   setEditedRows,
    //   addRow: () => {
    //     const newRow: TData = {}
    //     const setFunc = (old: TData[]) => [...old, newRow];
    //     setData(setFunc);
    //     setOriginalData(setFunc);
    //   } : {}
    // }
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
      <div className="flex items-center gap-2">
        <button type='button' disabled={!table.getCanPreviousPage()} onClick={() => table.setPageIndex(0)} className="border rounded p-1 aspect-square">{'<<'}</button>
        <button type='button' disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()} className="border rounded p-1 aspect-square">{'<'}</button>
        <button type='button' disabled={!table.getCanNextPage()} onClick={() => table.nextPage()} className="border rounded p-1 aspect-square">{'>'}</button>
        <button type='button' disabled={!table.getCanNextPage()} onClick={() => table.setPageIndex(table.getPageCount() - 1)} className="border rounded p-1 aspect-square">{'>>'}</button>
      </div>
    </div>
  )
}