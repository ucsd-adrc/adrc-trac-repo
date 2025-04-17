import { createPortal } from "react-dom";
import { useState } from "react";
export default function EntryHover({
  protocolTitle,
  truncatedTitle,
  id,
}: {
  protocolTitle: string;
  truncatedTitle: string;
  id: string;
}) {
  const [isActive, setIsActive] = useState(false);
  const el = document.getElementById(id) || document.body;
  var rect = el.getBoundingClientRect();
  return (
    <>
      <div className="group relative inline-block" id={id}>
        <span
          className="cursor-pointer"
          onMouseMove={() => {
            setIsActive(true);
          }}
          onMouseOut={() => setIsActive(false)}
        >
          {truncatedTitle}
        </span>
      </div>
      {isActive &&
        createPortal(
          <div
            className="max-w-20 fixed whitespace-normal break-words rounded bg-slate-100 p-2 text-xs text-black text-opacity-95 shadow-sm"
            style={{ top: rect.top - 42, left: rect.left - 10 }}
          >
            {protocolTitle}
          </div>,
          document.body,
        )}
    </>
  );
}
