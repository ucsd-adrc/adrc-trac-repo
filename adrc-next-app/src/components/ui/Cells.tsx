import { useAuthContext } from "@/app/contexts";
import { parseChange } from "@/lib/functions";
import { PencilSquareIcon, XCircleIcon, CheckCircleIcon, TrashIcon } from "@heroicons/react/24/solid";
import { CellContext, NoInfer, RowData } from "@tanstack/react-table";
import Link from "next/link";
import { ChangeEvent, MouseEvent, useState } from "react";
import { toast } from "sonner";

export const EditCell = <TData extends RowData & { id: number }, TValue>({
  row,
  table,
}: CellContext<TData, TValue>) => {
  const {
    endpoint,
    editedRows,
    serverData,
    popUpMode,
    toggleRowEdit,
    saveServerData,
    revertLocalData,
    deleteRow,
    updateLocalData,
  } = table.options.meta!;
  const data = row.original;
  const rowNo = row.index + 1;
  const { isReadonlyTab } = useAuthContext();

  const handleEditEvent = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.currentTarget.name === "edit") {
      if (popUpMode) {
        toggleRowEdit(row.original.id.toString());
      } else {
        toggleRowEdit(row.id);
      }
    }

    if (e.currentTarget.name === "save") {
      if (data === serverData[row.index]) {
        toggleRowEdit(row.id);
        return;
      }

      const { id: _, ...datafields } = data;
      const payload = JSON.stringify(datafields);

      const promise = fetch(`${endpoint}/${data.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: payload,
      })
        .catch((err) => {
          console.log("Received unexpected error while executing PATCH request:", err);
        })
        .then((res) => {
          if (!res?.ok) {
            throw `Failed to save row ${rowNo}`;
          } else {
            saveServerData(row.index);
            toggleRowEdit(row.id);
            return res ? res.json() : null;
          }
        })
        .then((res_data) => {
          if (res_data) {
            if ("data" in res_data) {
              for (const [key, value] of Object.entries(res_data.data)) {
                updateLocalData(row.index, key, value);
              }
            }
          }
          return `Sucessfully saved row ${rowNo}`;
        });

      toast.promise(promise, {
        loading: "Saving...",
        success: (msg) => msg,
        error: (msg) => msg,
      });
    }

    if (e.currentTarget.name === "cancel") {
      revertLocalData(row.index);
      toggleRowEdit(row.id);
      toast.info(`Reverting changes to row ${rowNo}`);
    }

    if (e.currentTarget.name === "delete") {
      const promise = fetch(`${endpoint}/${data.id}`, {
        method: "DELETE",
      })
        .catch((err) => {
          console.log("Received unexpected error while executint DELETE request:", err);
        })
        .then((res) => {
          if (!res?.ok) {
            throw `Failed to delete row ${rowNo}`;
          } else {
            deleteRow(row.index);
            return `Sucessfully deleted row ${rowNo}`;
          }
        });

      toast.promise(promise, {
        loading: "Deleting...",
        success: (msg) => msg,
        error: (msg) => msg,
      });
    }
  };

  return (
    <div className="flex justify-end">
      {" "}
      {editedRows[row.id] && !popUpMode ? (
        <>
          <button
            className="border px-3 hover:text-green-500"
            aria-label="Save"
            name="save"
            type="button"
            onClick={handleEditEvent}
          >
            <CheckCircleIcon className="h-5" />
          </button>
          <button
            className="border px-3 hover:text-red-500"
            aria-label="Cancel"
            name="cancel"
            onClick={handleEditEvent}
          >
            <XCircleIcon className="h-5" />
          </button>
        </>
      ) : (
        <>
          <button
            className="border px-3 hover:enabled:text-green-500 disabled:text-slate-300"
            aria-label="Edit"
            name="edit"
            type="button"
            onClick={handleEditEvent}
            disabled={isReadonlyTab}
          >
            <PencilSquareIcon className="h-5" />
          </button>
        </>
      )}
    </div>
  );
};

export const InputCell = <TData extends RowData & { id: number }, TValue>({
  getValue,
  row,
  column,
  table,
}: CellContext<TData, TValue>) => {
  // meta contains logic (callbacks) and info (variables) passed in during
  // column or table creation
  const { editedRows, updateLocalData } = table.options.meta!;
  const { inputType, inputStyles, options, byID } = column.columnDef.meta!;

  // derive any other necessary info from CellContext
  const rowIndex = row.index;
  const labelName = column.id;
  const initialValue = inputType === "date" ? (getValue() as string)?.replace(/T\d\d(:\d\d)*$/, "") : getValue();

  const disabled = !editedRows[row.id];

  // Keep local state within InputCell
  const [value, setValue] = useState(initialValue);

  function localChangeHandler(e: ChangeEvent) {
    const [_, newVal] = parseChange(e, true);
    setValue(newVal as NoInfer<TValue>);
  }

  function tableStateHandler(e: ChangeEvent) {
    const [_, newVal] = parseChange(e);
    if (initialValue !== newVal) updateLocalData(rowIndex, labelName, newVal);
  }

  if (inputType === "select") {
    return (
      <select
        key={value as string}
        disabled={disabled}
        title={labelName + rowIndex}
        name={labelName}
        id={labelName + rowIndex}
        className={inputStyles}
        value={byID ? Number(value) : (value as string)}
        onChange={tableStateHandler}
      >
        <option value="" disabled>
          -- please select an option --
        </option>
        {Object.entries(options!).map(([id, val]) => (
          <option key={id} value={byID ? Number(id) : val}>
            {val}
          </option>
        ))}
        {!Object.values(options!).includes(value as string) && (
          <option hidden value={byID ? 0 : (value as string)}>
            {value as string}
          </option>
        )}
      </select>
    );
  }

  if (inputType === "textarea") {
    return (
      <textarea
        disabled={disabled}
        title={labelName + rowIndex}
        name={labelName}
        rows={1}
        className={
          inputStyles ??
          "w-full resize-none overflow-hidden whitespace-pre-wrap break-words rounded-sm border border-gray-300 px-4 py-1 text-sm"
        }
        value={value as string}
        onChange={localChangeHandler}
        onBlur={tableStateHandler}
      />
    );
  }

  return (
    <input
      disabled={disabled}
      title={labelName + rowIndex}
      name={labelName}
      checked={value as boolean}
      className={inputStyles}
      type={inputType || "text"}
      value={value as string}
      onChange={localChangeHandler}
      onBlur={tableStateHandler}
    />
  );
};

export const DateCell = <T extends unknown>(info: CellContext<T, unknown>) => {
  const { disabled } = info.column.columnDef.meta ?? { disabled: undefined };

  return (
    <input
      title={info.column.columnDef.header as string}
      type="date"
      defaultValue={(info.getValue() as string)?.replace(/T\d\d(:\d\d)*$/, "")}
      disabled={disabled}
    />
  );
};

export const LinkCell = <T extends unknown>(info: CellContext<T, unknown>) => {
  const link = info.getValue() as string;
  return (
    <Link href={link ? link : "#"} className="btn flex border-gray-300 py-1">
      👓
    </Link>
  );
};
