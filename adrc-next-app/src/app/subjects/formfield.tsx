import React, { HTMLInputTypeAttribute } from "react";

export default function FormField({
  labelName,
  labelPrompt,
  inputType,
  className,
  labelStyles,
}: {
  labelName: string;
  labelPrompt: string;
  inputType: HTMLInputTypeAttribute | "textarea";
  className?: string;
  labelStyles?: string;
}): React.JSX.Element {
  return (
    <div className={className ? className : "flex gap-3"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      {inputType == "textarea" ? (
        <textarea name={labelName} id={labelName} rows={2} />
      ) : (
        <input
          type={inputType}
          name={labelName}
          id={labelName}
          className="h-6"
        />
      )}
    </div>
  );
}
