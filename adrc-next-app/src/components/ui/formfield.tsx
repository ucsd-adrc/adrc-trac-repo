import { RANGE_CHECKS } from "@/app/constants";
import { cn } from "@/lib/utils";
import React, {
  ChangeEventHandler,
  FocusEventHandler,
  HTMLInputTypeAttribute,
  HTMLProps,
  KeyboardEventHandler,
} from "react";
import { NumericFormat } from "react-number-format";
import { PatternFormat } from "react-number-format";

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
}: {
  labelName: string;
  labelPrompt: string;
  inputType: HTMLInputTypeAttribute | "textarea";
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  rows?: number;
  checkOptionsMap?: { [key: string]: { label: string; checked: boolean } };
  radioOptionsMap?: { [key: string]: { label: string; checked: boolean; value: number }[] };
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
}): React.JSX.Element {
  if (inputType == "radio" || inputType == "checkbox") {
    const generate_options_map = ({
      key,
      label,
      checked,
      value,
    }: {
      key: string;
      label: string;
      checked: boolean;
      value?: string;
    }) => (
      <div key={label} className={cn("flex h-6 gap-1", inputStyles, flipped && "flex-row-reverse justify-self-start")}>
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
    );

    return (
      <div className={cn("flex gap-5", className)}>
        <div className={labelStyles}>{labelPrompt}</div>
        {inputType == "radio"
          ? Object.entries(radioOptionsMap).map(([key, valuesList], _) => {
              return valuesList.map(({ label, value, checked }, _) =>
                generate_options_map({
                  key: key,
                  label: label,
                  checked: checked,
                  value: String(value),
                }),
              );
            })
          : Object.entries(checkOptionsMap).map(([key, { label, checked }], _) =>
              generate_options_map({
                key: key,
                label: label,
                checked: checked,
              }),
            )}
      </div>
    );
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (activeValidation) {
      const tgt = e.target as HTMLInputElement;
      const curr = Number(tgt.value);
      const range = RANGE_CHECKS[labelName as keyof typeof RANGE_CHECKS];
      const min = range.min;
      const max = range.max;

      if (curr < min || curr > max || Number.isNaN(curr)) {
        // Clear the input value if it's out of range
        tgt.value = "";
      } else {
        // otherwise it is in range, keep numbers consistent (removes leading 0's)
        tgt.value = parseInt(tgt.value, 10).toString();
      }
    }
    // Invoke onBlur handler if provided
    if (onBlur) {
      onBlur(e);
    }
  };

  switch (inputType) {
    case "textarea":
      return (
        <label className={className ? className : "flex justify-between gap-3 "}>
          <div className={labelStyles}> {labelPrompt}</div>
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
        </label>
      );
    case "tel":
      return (
        <label className={className ? className : "flex justify-between gap-3 "}>
          <div className={labelStyles}> {labelPrompt}</div>
          <PatternFormat
            name={labelName}
            value={defaultValue as string}
            format="(###) ###-####"
            displayType="input"
            allowEmptyFormatting
            mask="_"
            className={"flex-1 " + (inputStyles ? inputStyles : "")}
          />
        </label>
      );
    default:
      return (
        <label className={className ? className : "flex justify-between gap-3 "}>
          <div className={labelStyles}> {labelPrompt}</div>
          <input
            readOnly={readOnly}
            list={datalistID}
            type={inputType}
            name={labelName}
            className={"h-6 min-w-0 flex-1 " + (inputStyles ? inputStyles : "")}
            defaultValue={inputType === "date" ? (defaultValue as string).replace(/T\d\d(:\d\d)*$/, "") : defaultValue}
            placeholder={placeholder}
            onBlur={handleBlur}
            onChange={onChange}
            onKeyDown={onKeyDown}
            pattern={pattern}
            disabled={disabled}
          />
        </label>
      );
  }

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
          className={"h-6 min-w-0 flex-1 " + (inputStyles ? inputStyles : "")}
          defaultValue={inputType === "date" ? (defaultValue as string).replace(/T\d\d(:\d\d)*$/, "") : defaultValue}
          placeholder={placeholder}
          onBlur={handleBlur}
          onChange={onChange}
          onKeyDown={onKeyDown}
          pattern={pattern}
          disabled={disabled}
        />
      )}
    </label>
  );
}
