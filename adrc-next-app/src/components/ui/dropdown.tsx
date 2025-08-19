import { ENUM_PLACEHOLDER } from "@/app/constants";
import { useAuthContext } from "@/app/contexts";
import React, { ChangeEventHandler, HTMLProps } from "react";

export default function Dropdown({
  labelName,
  labelPrompt,
  className,
  labelStyles,
  inputStyles,
  datalist = ENUM_PLACEHOLDER,
  placeholder,
  defaultValue = "",
  byID = false,
  isBool = false,
  onChange,
  alertCheck = true,
  alertMessage,
  disabled = false,
}: {
  labelName: string;
  labelPrompt: string;
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  datalist?: { [key: number]: string } | Map<number, string>;
  placeholder?: string;
  defaultValue?: null | string | number | readonly string[];
  byID?: boolean;
  isBool?: boolean;
  onChange?: ChangeEventHandler;
  alertCheck?: boolean;
  alertMessage?: string;
  disabled?: boolean;
}): React.JSX.Element {
  const isMap = datalist instanceof Map;
  const updatedValues = byID
    ? isMap
      ? [...Array.from(datalist.keys()), 0]
      : [...Object.keys(datalist).map(Number), 0]
    : isMap
      ? [...Array.from(datalist.values()), 0]
      : [...Object.values(datalist), ""];
  const isValid = isBool
    ? true
    : byID
      ? updatedValues.includes(Number(defaultValue))
      : updatedValues.includes(String(defaultValue));
  const { isReadonlyTab } = useAuthContext();

  return (
    <div className={className ? className : "flex justify-between gap-3"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      <select
        required
        name={labelName}
        id={labelName}
        disabled={isReadonlyTab || disabled}
        className={
          "h-6 min-w-0 flex-1 truncate" +
          " " +
          (inputStyles ? inputStyles : "") +
          " " +
          (alertCheck ? "" : "border-2 border-red-500 bg-red-200 ") +
          " " +
          ((defaultValue == "" && placeholder == "State") || (defaultValue == "State" && placeholder == "State")
            ? "text-gray-400"
            : "") +
          (!isValid ? "border-red-500 bg-red-200" : "")
        }
        title={alertCheck ? undefined : alertMessage}
        placeholder={placeholder}
        value={
          byID
            ? Number(defaultValue)
            : isBool
              ? Number(defaultValue) === 2
                ? "N"
                : Number(defaultValue) === 1
                  ? "T"
                  : "F"
              : defaultValue ?? ""
        }
        onChange={onChange}
      >
        <option selected={!defaultValue} disabled>
          -- please select an option --
        </option>
        {isMap
          ? Array.from(datalist.entries()).map(([id, val], _) => (
              <option
                key={id}
                value={byID ? Number(id) : isBool ? (Number(id) === 2 ? "N" : Number(id) === 1 ? "T" : "F") : val}
              >
                {val}
              </option>
            ))
          : Object.entries(datalist).map(([id, val], _) => (
              <option
                key={id}
                value={byID ? Number(id) : isBool ? (Number(id) === 2 ? "N" : Number(id) === 1 ? "T" : "F") : val}
              >
                {val}
              </option>
            ))}
        {!Object.values(datalist).includes(defaultValue as string) && (
          <option hidden value={byID ? 0 : defaultValue ?? ""}>
            {defaultValue}
          </option>
        )}
      </select>
    </div>
  );
}
