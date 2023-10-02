import { cn } from "@/lib/utils";
import React, { ChangeEventHandler, FocusEventHandler, HTMLInputTypeAttribute, HTMLProps, KeyboardEventHandler } from "react";

export default function FormField({
  labelName,
  labelPrompt,
  inputType,
  className,
  labelStyles,
  inputStyles,
  rows = 2,
  radioOptions = [],
  radioOptionsMap = {},
  defaultOption,
  flipped = false,
  disabled = false,
  datalistID,
  placeholder,
  onBlur,
  onKeyDown,
  onChange
}: {
  labelName: string;
  labelPrompt: string;
  inputType: HTMLInputTypeAttribute | "textarea";
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  rows?: number;
  radioOptions?: string[];
  radioOptionsMap?: { [key: string]: boolean }
  defaultOption?: string | number | readonly string[];
  flipped?: boolean;
  disabled?: boolean;
  datalistID?: string;
  placeholder?: string;
  onBlur?: FocusEventHandler;
  onKeyDown?: KeyboardEventHandler;
  onChange?: ChangeEventHandler;
}): React.JSX.Element {
  if (inputType == "radio" || inputType == "checkbox") {
    return (
      <div className={cn("flex gap-5", className)}>
        <div className={labelStyles}>{labelPrompt}</div>
        {Object.entries(radioOptionsMap).map(([option, val], _) => (
          <div key={option} className={"h-6 flex gap-1 " + inputStyles}>
            {flipped ? (
              <>
                <label htmlFor={option}>{option}</label>
                <input
                  title={option}
                  type={inputType}
                  name={labelName}
                  defaultChecked={val}
                  onBlur={onBlur}
                  onChange={onChange}
                  onKeyDown={onKeyDown}
                />
              </>
            ) : (
              <>
                <input
                  title={option}
                  type={inputType}
                  name={labelName}
                  defaultChecked={val}
                  onBlur={onBlur}
                  onChange={onChange}
                  onKeyDown={onKeyDown}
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
          defaultValue={defaultOption}
          placeholder={placeholder}
          onBlur={onBlur}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      ) : (
        <input
          list={datalistID}
          type={inputType}
          name={labelName}
          className={"h-6 flex-1 min-w-0 " + (inputStyles ? inputStyles : "")}
          defaultValue={defaultOption}
          placeholder={placeholder}
          onBlur={onBlur}
          onChange={onChange}
          onKeyDown={onKeyDown}
          disabled={disabled}
        />
      )}
    </label>
  );
}
