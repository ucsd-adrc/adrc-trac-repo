import React, { HTMLInputTypeAttribute } from "react";

export default function FormField({
  labelName,
  labelPrompt,
  inputType,
}: {
  labelName: string;
  labelPrompt: string;
  inputType: HTMLInputTypeAttribute;
}): React.JSX.Element {
  return (
    <div className="flex gap-3">
      <label htmlFor={labelName}>{labelPrompt}</label>
      <input type={inputType} name={labelName} id={labelName} className="h-6" />
    </div>
  );
}
