import { cn } from "@/lib/utils";
import React, { ChangeEventHandler, HTMLInputTypeAttribute, HTMLProps, KeyboardEventHandler } from "react";

export default function FormField({
  labelName,
  labelPrompt,
  inputType,
  className,
  labelStyles,
  inputStyles,
  rows = 2,
  radioOptions = [],
  defaultOption,
  flipped = false,
  onChange,
  onKeyDown
}: {
  labelName: string;
  labelPrompt: string;
  inputType: HTMLInputTypeAttribute | "textarea";
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  rows?: number;
  radioOptions?: string[];
  defaultOption?: string | number | readonly string[];
  flipped?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
}): React.JSX.Element {
  if (inputType == "radio" || inputType == "checkbox") {
    return (
      <div className={cn("flex gap-5", className)}>
        <div className={labelStyles}>{labelPrompt}</div>
        {radioOptions.map((option) => (
          <div key={option} className={"h-6 flex gap-1 " + inputStyles}>
            {flipped ? (
              <>
                <label htmlFor={option}>{option}</label>
                <input
                  title={option}
                  type={inputType}
                  name={labelName}
                  defaultChecked={option == defaultOption}
                />
              </>
            ) : (
              <>
                <input
                  title={option}
                  type={inputType}
                  name={labelName}
                  defaultChecked={option == defaultOption}
                />
                <label htmlFor={option}>{option}</label>
              </>
            )
            }
          </div>
        ))
        }
      </div >
    );
  }

  return (
    <label className={className ? className : "flex justify-between gap-3 "}>
      <div className={labelStyles}> {labelPrompt}</div>
      {inputType == "textarea" ? (
        <textarea
          name={labelName}
          rows={rows}
          className={"flex-1 " + (inputStyles ? inputStyles : "")}
        />
      ) : (
        <input
          type={inputType}
          name={labelName}
          className={"h-6 flex-1 min-w-0 " + (inputStyles ? inputStyles : "")}
          defaultValue={defaultOption}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      )}
    </label>
  );
}
