import { ENDPOINTS } from "@/app/constants";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Column,
  ColumnDef,
  PaginationState,
  SortDirection,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { EditCell } from "./Cells";
import { PopUp } from "./PopUp";
import React from "react";
import { BarsArrowDownIcon, BarsArrowUpIcon } from "@heroicons/react/24/solid";
import { useAuthContext } from "@/app/contexts";
import { useRouter } from "next/navigation";
import { usePopupContext } from "@/contexts/PopupContext";

export default function DataTable<TData extends { id: number; valid?: boolean }>({
  initialData,
  columns,
  endpoint,
  editable = false,
  initialPageSize = 50,
  defaultData,
  subjectID,
  protocolID,
  component,
  componentParams,
  readonlyRowDeterminer,
  usePopup,
  customAddHoverText,
  redirectTo,
  hasRequiredFields,
  hasDateTimeLocal,
  customTableHeaderStyle,
}: {
  initialData: TData[];
  columns: ColumnDef<TData, ValueOf<TData>>[];
  endpoint?: ValueOf<typeof ENDPOINTS>;
  editable?: boolean;
  initialPageSize?: number;
  defaultData?: TData;
  subjectID?: number;
  protocolID?: number;
  component?: React.FC<any>;
  componentParams?: any;
  usePopup?: boolean;
  readonlyRowDeterminer?: (data: TData) => boolean;
  customAddHoverText?: string;
  redirectTo?: string;
  hasRequiredFields?: boolean;
  hasDateTimeLocal?: boolean;
  customTableHeaderStyle?: string;
}) {
  const router = useRouter();
  const { openPopup, setOpenPopup } = usePopupContext();

  // tracks pagination state
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  });

  // tracks edit toggle state for rows
  const [editedRows, setEditedRows] = useState<{ [key: string]: boolean }>({});
  const [showPopup, setShowPopup] = useState(false);
  const [currentRowID, setCurrentRowID] = useState<string | undefined>();

  // separate states for tracking data (needed for proper saves and reverts)
  // * localData - tracks state of ColumnData within application only
  // * serverData - tracks state of ColumnData within the database
  const [localData, setLocalData] = useState<TData[]>([]);
  const [serverData, setServerData] = useState<TData[]>([]);

  // useAuthContext to decide whether to disable the edit/add buttons
  const { isReadonlyTab } = useAuthContext();

  // Refresh data when initialData changes
  // - relies on encapsulating component to handle API calls for data refresh
  useEffect(() => {
    setLocalData([...initialData]);
    setServerData([...initialData]);
  }, [initialData]);

  // conditionally render the edit column if editability is enabled for Table
  const editColumn: ColumnDef<TData> = {
    id: "edit",
    cell: EditCell,
  };

  // define tanstack react table instance
  // provide functions that the cells can use to handle edit actions
  const table = useReactTable<TData>({
    data: localData,
    columns: columns.concat(editable ? editColumn : []),
    getCoreRowModel: getCoreRowModel(),
    meta: {
      revertLocalData: (rowIndex) => {
        setLocalData((old) => old.map<TData>((row, index) => (index === rowIndex ? serverData![rowIndex] : row)));
      },
      saveServerData: (rowIndex) => {
        setServerData((old) => old.map<TData>((row, index) => (index === rowIndex ? localData[rowIndex] : row)));
      },
      toggleRowEdit: (rowId) => {
        if (usePopup) {
          setLoading(true);
          setShowPopup(true);
        }

        setEditedRows((old) => ({
          ...old,
          [rowId]: !old[rowId],
        }));

        // Keeps track of the row currently being edited
        if (!currentRowID) {
          setCurrentRowID(rowId);
        }
        // if no rows are being edited then, set current edit to be undefined
        // there should supposedly only be one true mapping in editedRows
        else {
          setCurrentRowID(undefined);
        }
      },
      updateLocalData: (rowIndex, columnId, value) => {
        setLocalData((old) =>
          old.map((row, index) => {
            if (index === rowIndex) {
              return {
                ...old[rowIndex],
                [columnId]: value,
              };
            }
            return row;
          }),
        );
      },
      deleteRow: (rowIndex) => {
        const filteredLocalData = localData.filter((_, index) => index !== rowIndex);
        setLocalData(filteredLocalData);

        const filteredServerData = serverData.filter((_, index) => index !== rowIndex);
        setServerData(filteredServerData);
      },
      endpoint: endpoint,
      editedRows: editedRows,
      serverData: serverData,
      popUpMode: usePopup,
    },
    getPaginationRowModel: initialPageSize ? getPaginationRowModel() : undefined,
    getSortedRowModel: getSortedRowModel(),
    autoResetPageIndex: false,
    onPaginationChange: setPagination,
    initialState: {
      columnPinning: {
        right: ["edit"],
      },
    },
    state: {
      pagination: pagination,
    },
  });

  // resolve sort headers and icons
  const resolveSortHeaderTitle = (nextSortOrder: false | SortDirection) => {
    if (nextSortOrder === "asc") return "Sorted ascending";
    if (nextSortOrder === "desc") return "Sorted descending";
  };

  const resolveSortIcon = (currSortOrder: false | SortDirection) => {
    const className = "bg-white h-6 rounded-r-md pr-1";
    if (currSortOrder === "asc") return <BarsArrowUpIcon className={className} />;
    if (currSortOrder === "desc") return <BarsArrowDownIcon className={className} />;
  };

  // extract options and table info to const since they're re-used a lot
  const pageOptions = [5, 10, 25, 50, 75, 100];
  const currentRows = table.getRowModel().rows;
  const { pageIndex, pageSize } = table.getState().pagination;

  // use ref to dynamically set minHeight for consistent table UI sizing
  const rowRef = useRef<HTMLTableRowElement>(null);
  const [rowHeight, setRowHeight] = useState(0);
  useEffect(() => {
    if (rowRef.current) {
      setRowHeight(rowRef.current.offsetHeight);
    }
  }, [currentRows.length]);

  // handle column pinning using CSS sticky positioning
  const getCommonPinningStyles = (column: Column<TData>): CSSProperties => {
    const isPinned = column.getIsPinned();
    return {
      position: isPinned ? "sticky" : "relative",
      left: isPinned === "left" ? `${column.getStart("left")}px` : undefined,
      right: isPinned === "right" ? `${column.getStart("right")}px` : undefined,
      width: column.getSize(),
      zIndex: isPinned ? 1 : 0,
      background: isPinned ? "white" : "",
    };
  };

  const handleSetLocalData = (rowData: TData) => {
    if (editedRows[rowData.id]) {
      const updatedData = localData.map((row) => {
        if (row.id === rowData.id) {
          return { ...rowData };
        }
        return row; // Return unchanged row
      });
      setLocalData(updatedData); // Update localData with the modified array
      setServerData(updatedData);
    } else {
      setLocalData(localData.concat([rowData])); // Add rowData to localData
      setServerData(localData.concat([rowData]));
    }
  };

  //sets the add button's hover text to a custom value if one is declared, if none declared then set to default "add row"
  const addButtonHoverText = customAddHoverText == undefined ? "add row" : customAddHoverText;

  useEffect(() => {
    if (openPopup) {
      setShowPopup(true);
      setOpenPopup(false);
    }
  }, [showPopup]);

  //sets loading screen icon
  const [loading, setLoading] = useState(false);

  return (
    // minHeight = pageSize * rowHeight + headerHeight + scrollbarHeight + various padding
    <div className="flex max-h-[48vh] w-full flex-col justify-between rounded-md border border-black bg-white p-2 ">
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-white">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={
                    header.column.columnDef.meta?.headerStyles
                      ? header.column.columnDef.meta?.headerStyles
                      : customTableHeaderStyle
                        ? customTableHeaderStyle
                        : "whitespace-nowrap py-1"
                  }
                  style={{ ...getCommonPinningStyles(header.column) }}
                >
                  {header.isPlaceholder ? null : (
                    <div
                      className={header.column.getCanSort() ? "cursor-pointer select-none" : ""}
                      onClick={header.column.getToggleSortingHandler()}
                      title={
                        header.column.getCanSort() ? resolveSortHeaderTitle(header.column.getIsSorted()) : undefined
                      }
                    >
                      <span className="flex items-center gap-4">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {resolveSortIcon(header.column.getIsSorted())}
                      </span>
                    </div>
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow
              ref={rowRef}
              key={row.id + editedRows[row.id] + row.original.id}
              className={
                row.original.valid != undefined && !row.original.valid ? "bg-red-200" : "" + " hover:bg-slate-200"
              }
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id + cell.getValue()}
                  className="whitespace-nowrap py-1"
                  style={{ ...getCommonPinningStyles(cell.column), maxWidth: cell.column.columnDef.size }}
                >
                  {!readonlyRowDeterminer || cell.column.id !== "edit" || !readonlyRowDeterminer(row.original) ? (
                    flexRender(cell.column.columnDef.cell, cell.getContext())
                  ) : (
                    <></>
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex justify-end gap-3">
        {Boolean(initialPageSize) && (
          <>
            <select
              title="page size"
              className="rounded border p-1"
              value={pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
            >
              {pageOptions.map((pageOption) => (
                <option value={pageOption} key={pageOption}>
                  {pageOption} per page
                </option>
              ))}
            </select>
            <div className="flex rounded border">
              <div className="border-r-2 px-4 py-1">
                <b>
                  {pageIndex * pageSize + 1} - {pageIndex * pageSize + currentRows.length}
                </b>{" "}
                of {localData.length}
              </div>
              <button
                type="button"
                title="first"
                disabled={!table.getCanPreviousPage()}
                onClick={() => table.setPageIndex(0)}
                className="px-4 py-1 hover:enabled:bg-slate-50 disabled:text-slate-300"
              >
                {"<<"}
              </button>
              <button
                type="button"
                title="previous"
                disabled={!table.getCanPreviousPage()}
                onClick={() => table.previousPage()}
                className="px-4 py-1 hover:enabled:bg-slate-50 disabled:text-slate-300"
              >
                {"< "}
              </button>
              <button
                type="button"
                title="next"
                disabled={!table.getCanNextPage()}
                onClick={() => table.nextPage()}
                className="px-4 py-1 hover:enabled:bg-slate-50 disabled:text-slate-300"
              >
                {" >"}
              </button>
              <button
                type="button"
                title="last"
                disabled={!table.getCanNextPage()}
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                className="px-4 py-1 hover:enabled:bg-slate-50 disabled:text-slate-300"
              >
                {">>"}
              </button>
            </div>
          </>
        )}
        {editable && (
          <button
            type="button"
            title={addButtonHoverText}
            disabled={isReadonlyTab}
            onClick={() => {
              setLoading(false);
              if (redirectTo) {
                router.push(redirectTo);
              } else {
                setShowPopup(true);
              }
            }}
            className="rounded border p-1 px-4 hover:enabled:bg-slate-50 disabled:text-slate-300"
          >
            +
          </button>
        )}
        {showPopup && (
          <PopUp
            togglePopup={(show: boolean) => setShowPopup(show)}
            setLocalData={(rowData: TData) => handleSetLocalData(rowData)}
            endpoint={endpoint}
            defaultData={defaultData}
            subjectID={subjectID}
            protocolID={protocolID}
            rowID={Number(currentRowID)}
            component={component}
            componentParams={componentParams}
            toggleEdit={table.options.meta!.toggleRowEdit}
            hasRequiredFields={hasRequiredFields ? hasRequiredFields : false}
            hasDateTimeLocal={hasDateTimeLocal ? hasDateTimeLocal : false}
            loading={loading}
            setLoading={setLoading}
          />
        )}
      </div>
    </div>
  );
}
