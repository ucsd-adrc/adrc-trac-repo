import { ENUM_PLACEHOLDER } from "@/app/constants";
import { useAuthContext } from "@/app/contexts";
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
  alertCheck,
  alertMessage,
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
  alertCheck?: boolean;
  alertMessage?: string;
}): React.JSX.Element {
  const updatedValues = [...Object.values(datalist), ""];
  const isValid = updatedValues.includes(String(defaultValue));
  const { isReadonlyTab } = useAuthContext();

  return (
    <div className={className ? className : "flex justify-between gap-3"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      <select
        required
        name={labelName}
        id={labelName}
        disabled={isReadonlyTab}
        className={
          "h-6 min-w-0 flex-1 truncate" +
          " " +
          (inputStyles ? inputStyles : "") +
          " " +
          ((defaultValue == "" && placeholder == "State") || (defaultValue == "State" && placeholder == "State")
            ? "text-gray-400"
            : "") + 
            (!isValid ? "border-red-500 bg-red-200" : "")
        }
        placeholder={placeholder}
        value={byID ? Number(defaultValue) : defaultValue}
        onChange={onChange}
      >
        <option selected={!defaultValue} disabled>
          -- please select an option --
        </option>
        {Object.entries(datalist).map(([id, val], _) => (
          <option key={id} value={byID ? Number(id) : val}>
            {val}
          </option>
        ))}
        {!Object.values(datalist).includes(defaultValue as string) && (
          <option hidden value={byID ? 0 : defaultValue}>
            {defaultValue}
          </option>
        )}
      </select>
    </div>
  );
}
