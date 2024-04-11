import { RANGE_CHECKS } from "@/app/constants";
import { generateRangeValidator } from "@/lib/functions";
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
  defaultValue = "",
  readOnly = false,
  flipped = false,
  disabled = false,
  pattern,
  datalistID,
  placeholder,
  onBlur,
  onKeyDown,
  onChange,
  activeValidation,
  activeValidator,
  range = {min: -Infinity, max: Infinity},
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
  readOnly?: boolean;
  flipped?: boolean;
  disabled?: boolean;
  pattern?: string;
  datalistID?: string;
  placeholder?: string;
  onBlur?: FocusEventHandler;
  onKeyDown?: KeyboardEventHandler;
  onChange?: ChangeEventHandler;
  activeValidation?: boolean;
  activeValidator?: FocusEventHandler;
  range?: {min: number, max: number};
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
      checked: boolean,
      value?: string
    }) => (
      <div key={label} className={cn("h-6 flex gap-1", inputStyles, flipped && "flex-row-reverse justify-self-start")}>
        <input
          readOnly={readOnly}
          title={label}
          type={inputType}
          name={key}
          value={value}
          checked={checked}
          onBlur={onBlur}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
        <label htmlFor={label}>{label}</label>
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

  const {min, max} = range
  const handleBlur = activeValidator ?? ((e: React.FocusEvent<HTMLInputElement>) => {
    if (activeValidation) {
      const tgt = e.target as HTMLInputElement;
      const curr = Number(tgt.value);

      if (curr < min || curr > max) {
        tgt.value = defaultValue
        return
      }
    }

    // Invoke onBlur handler if provided
    if (onBlur) {
      onBlur(e);
    }
  });

  return (
    <label className={className ? className : "flex justify-between gap-3 "}>
      <div className={labelStyles}> {labelPrompt}</div>
      {inputType == "textarea" ? (
        <textarea
          readOnly={readOnly}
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
          readOnly={readOnly}
          list={datalistID}
          type={inputType}
          name={labelName}
          className={"h-6 flex-1 min-w-0 " + (inputStyles ? inputStyles : "")}
          defaultValue={inputType === 'date' ?  (defaultValue as string).replace(/T\d\d(:\d\d)*$/, '') : defaultValue}
          placeholder={placeholder}
          onBlur={handleBlur}
          onChange={onChange}
          onKeyDown={onKeyDown}
          pattern={pattern}
          min={min}
          max={max}
          disabled={disabled}
        />
      )}
    </label>
  );
}
