import { ENUM_PLACEHOLDER } from "@/app/constants";
import { data } from "autoprefixer";
import React, { ChangeEvent, ChangeEventHandler, HTMLProps } from "react";

export default function Dropdown({
  labelName,
  labelPrompt,
  className,
  labelStyles,
  inputStyles,
  datalist = ENUM_PLACEHOLDER,
  memDatalist,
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
  memDatalist?: React.ReactNode
  placeholder?: string;
  defaultValue?: string | number | readonly string[];
  onChange?: ChangeEventHandler;
}): React.JSX.Element {

  const [selectedValue, setSelectedValue] = React.useState(defaultValue);

  const handleChange = (event: ChangeEvent) => {
    setSelectedValue((event.target as HTMLInputElement).value)
    onChange ? onChange(event) : {}
  };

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
        value={selectedValue}
        onChange={handleChange}
      >
        {typeof datalist === "object" && typeof memDatalist === 'undefined' ? (Object.entries(datalist).map(([id, val], _) => <option key={id} value={id}>{val}</option>)) 
        : Object.entries(memDatalist as Object).map(([id, val], _) => {
          return <option key={id} value={id}>{val.props.value}</option>
        })}
      </select>
    </div>
  );
}
