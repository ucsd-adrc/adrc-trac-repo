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
  defaultValue?: string | number | readonly string[];
  byID?: boolean;
  onChange?: ChangeEventHandler;
}): React.JSX.Element {
  return (
    <div className={className ? className : "flex justify-between gap-3"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      <select
        name={labelName}
        id={labelName}
        className={
          "h-6 min-w-0 flex-1 truncate" +
          " " +
          (inputStyles ? inputStyles : "") +
          " " +
          ((defaultValue == "" && placeholder == "State") || (defaultValue == "State" && placeholder == "State")
            ? "text-gray-400"
            : "")
        }
        placeholder={placeholder}
        value={byID ? Number(defaultValue as string) : defaultValue}
        onChange={onChange}
        onInput={(e) => {
          const currTarget = e.currentTarget;
          const isValid = Object.values(datalist).includes(String(defaultValue))
          if (!isValid) {
            currTarget.setCustomValidity("Invalid input");
          } else {
            currTarget.setCustomValidity("");
          }
          currTarget.reportValidity();
        }}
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
