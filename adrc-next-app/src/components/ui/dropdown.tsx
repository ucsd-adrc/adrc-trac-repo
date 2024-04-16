import { ENUM_PLACEHOLDER } from "@/app/constants";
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
  onChange,
}: {
  labelName: string;
  labelPrompt: string;
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  datalist?: { [key: number]: string };
  placeholder?: string;
  defaultValue?: string | number | readonly string[] | boolean;
  byID?: boolean;
  onChange?: ChangeEventHandler;
}): React.JSX.Element {
  console.log("defaultValue:", defaultValue);
  return (
    <div className={className ? className : "flex gap-3 justify-between"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      <select
        name={labelName}
        id={labelName}
        className={
          "flex-1 h-6 min-w-0 truncate" +
          " " +
          (inputStyles ? inputStyles : "") +
          " " +
          (defaultValue == "State" || defaultValue == "" ? "text-gray-400" : "")
        }
        placeholder={placeholder}
        value={
          byID
            ? Number(defaultValue as string)
            : typeof defaultValue === "boolean"
            ? defaultValue
              ? 1
              : 0
            : defaultValue
        }
        onChange={onChange}
      >
        {Object.entries(datalist).map(([id, val], _) => (
          <option key={id} value={byID ? Number(id) : val}>
            {val}
          </option>
        ))}
      </select>
    </div>
  );
}
