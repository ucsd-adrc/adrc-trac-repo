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
  checkOptionsMap = {},
  radioOptionsMap = {},
  defaultValue,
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
  checkOptionsMap?: { [key: string]: { label: string, checked: boolean } };
  radioOptionsMap?: { [key: string]: { label: string, checked: boolean, value: number }[] }
  defaultValue?: string | number | readonly string[];
  flipped?: boolean;
  disabled?: boolean;
  datalistID?: string;
  placeholder?: string;
  onBlur?: FocusEventHandler;
  onKeyDown?: KeyboardEventHandler;
  onChange?: ChangeEventHandler;
}): React.JSX.Element {
  if (inputType == "radio" || inputType == "checkbox") {
    const generate_options_map = ({
      key,
      label,
      checked,
      value
    }: {
      key: string,
      label: string,
      checked?: boolean,
      value?: string
    }) => (
      <div key={label} className={"h-6 flex gap-1 " + inputStyles}>
        {flipped ? (
          <>
            <label htmlFor={label}>{label}</label>
            <input
              title={label}
              type={inputType}
              name={key}
              value={value}
              defaultChecked={checked}
              onBlur={onBlur}
              onChange={onChange}
              onKeyDown={onKeyDown}
            />
          </>
        ) : (
          <>
            <input
              title={label}
              type={inputType}
              name={key}
              value={value}
              defaultChecked={checked}
              onBlur={onBlur}
              onChange={onChange}
              onKeyDown={onKeyDown}
            />
            <label htmlFor={label}>{label}</label>
          </>
        )
        }
      </div>
    )

    return (
      <div className={cn("flex gap-5", className)}>
        <div className={labelStyles}>{labelPrompt}</div>
        {
          inputType == "radio" ?
            Object.entries(radioOptionsMap).map(([key, valuesList], _) => {
              return valuesList.map(({ label, value, checked }, _) => generate_options_map({
                key: key,
                label: label,
                checked: checked,
                value: String(value)
              }))
            }) :
            Object.entries(checkOptionsMap).map(([key, { label, checked }], _) => generate_options_map({
              key: key,
              label: label,
              checked: checked
            }))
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
          defaultValue={defaultValue}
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
          defaultValue={defaultValue}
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
