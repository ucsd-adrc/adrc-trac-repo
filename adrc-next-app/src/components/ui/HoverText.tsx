import { createPortal } from "react-dom";
import { useState } from "react";
export default function EntryHover({
  fullText,
  truncatedText,
  id,
  innerCode,
}: {
  fullText: string;
  truncatedText: string;
  id: string;
  innerCode?: any;
}) {
  const [isActive, setIsActive] = useState(false);
  const el = document.getElementById(id) || document.body;
  var rect = el.getBoundingClientRect();
  return (
    <>
      <div className="group relative block w-full" id={id}>
        <span
          className="block w-full cursor-pointer truncate"
          onMouseMove={() => {
            setIsActive(true);
          }}
          onMouseOut={() => setIsActive(false)}
        >
          {truncatedText}
        </span>
        {innerCode}
      </div>
      {isActive &&
        createPortal(
          <div
            className="max-w-20 fixed z-50 whitespace-normal break-words rounded bg-slate-100 p-2 text-xs text-black text-opacity-95 shadow-sm"
            style={{ top: rect.top - 42, left: rect.left - 10 }}
          >
            {fullText}
          </div>,
          document.body,
        )}
    </>
  );
}
