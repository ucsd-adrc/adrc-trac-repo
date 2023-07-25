import React, { HTMLProps } from "react";

export default function Dropdown({
  labelName,
  labelPrompt,
  className,
  labelStyles,
  inputStyles,
}: {
  labelName: string;
  labelPrompt: string;
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
}): React.JSX.Element {
  return (
    <div className={className ? className : "flex gap-3 justify-between"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      <select
        name={labelName}
        id={labelName}
        className={"flex-1 h-6 " + (inputStyles ? inputStyles : "")}
      />
    </div>
  );
}
