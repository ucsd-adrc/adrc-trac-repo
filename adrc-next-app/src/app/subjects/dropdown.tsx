import React from "react";

export default function Dropdown({
  labelName,
  labelPrompt,
}: {
  labelName: string;
  labelPrompt: string;
}): React.JSX.Element {
  return (
    <div className="flex gap-3">
      <label htmlFor={labelName}>{labelPrompt}</label>
      <select name={labelName} id={labelName} className="flex-1 h-6" />
    </div>
  );
}
