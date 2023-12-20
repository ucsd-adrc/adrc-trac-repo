import { ENUM_PLACEHOLDER } from "@/app/constants";
import React, { ChangeEvent, ChangeEventHandler, HTMLProps } from "react";

export default function Dropdown({
  labelName,
  labelPrompt,
  className,
  labelStyles,
  inputStyles,
  datalist = ENUM_PLACEHOLDER,
  placeholder,
  defaultValue,
  onChange,
}: {
  labelName: string;
  labelPrompt: string;
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  datalist?: { [key: number]: string };
  placeholder?: string;
  defaultValue?: string | number | readonly string[];
  onChange?: ChangeEventHandler;
}): React.JSX.Element {

  // const [selectedValue, setSelectedValue] = React.useState(defaultValue);

  // const handleChange = (event: ChangeEvent) => {
  //   setSelectedValue((event.target as HTMLInputElement).value)
  //   onChange ? onChange(event) : {}
  // };

  return (
    <div className={className ? className : "flex gap-3 justify-between"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      <select
        name={labelName}
        id={labelName}
        className={"flex-1 h-6 min-w-0 truncate " + (inputStyles ? inputStyles : "")}
        placeholder={placeholder}
        value={defaultValue}
        onChange={onChange}
      >
        {Object.entries(datalist).map(([id, val], _) => <option key={id} value={id}>{val}</option>)}
      </select>
    </div>
  );
}
