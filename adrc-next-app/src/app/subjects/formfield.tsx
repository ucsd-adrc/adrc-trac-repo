import React, { HTMLInputTypeAttribute, HTMLProps } from "react";

export default function FormField({
  labelName,
  labelPrompt,
  inputType,
  className,
  labelStyles,
  inputStyles,
  rows = 2,
}: {
  labelName: string;
  labelPrompt: string;
  inputType: HTMLInputTypeAttribute | "textarea";
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  rows?: number;
}): React.JSX.Element {
  return (
    <div className={className ? className : "flex justify-between gap-3 "}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      {inputType == "textarea" ? (
        <textarea
          name={labelName}
          id={labelName}
          rows={rows}
          className={inputStyles}
        />
      ) : (
        <input
          type={inputType}
          name={labelName}
          id={labelName}
          className={"h-6 flex-1 min-w-0 " + (inputStyles ? inputStyles : "")}
        />
      )}
    </div>
  );
}
