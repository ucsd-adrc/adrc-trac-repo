import React, { HTMLProps } from "react";

export default function Dropdown({
  labelName,
  labelPrompt,
  className,
  labelStyles,
  inputStyles,
  datalistID = "placeholder",
  placeholder,
}: {
  labelName: string;
  labelPrompt: string;
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  datalistID?: string;
  placeholder?: string;
}): React.JSX.Element {
  return (
    <div className={className ? className : "flex gap-3 justify-between"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      <input
        list={datalistID}
        name={labelName}
        id={labelName}
        className={"flex-1 h-6 min-w-0 " + (inputStyles ? inputStyles : "")}
        placeholder={placeholder}
      />
    </div>
  );
}
