import { PLACEHOLDER_LIST } from "@/app/constants";
import React, { HTMLProps } from "react";

export default function Dropdown({
  labelName,
  labelPrompt,
  className,
  labelStyles,
  inputStyles,
  datalist = PLACEHOLDER_LIST,
  placeholder,
  defaultValue,
}: {
  labelName: string;
  labelPrompt: string;
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  datalist?: string[];
  placeholder?: string;
  defaultValue?: string | number | readonly string[];
}): React.JSX.Element {
  return (
    <div className={className ? className : "flex gap-3 justify-between"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      <select
        name={labelName}
        id={labelName}
        className={"flex-1 h-6 min-w-0 " + (inputStyles ? inputStyles : "")}
        placeholder={placeholder}
        defaultValue={defaultValue}
      >
        {([""].concat(datalist)).map(option => <option value={option}>{option}</option>)}
      </select>
    </div>
  );
}
