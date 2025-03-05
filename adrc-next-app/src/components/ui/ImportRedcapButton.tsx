import { ENDPOINTS } from "@/app/constants";
import React, { useState } from "react";
import { toast } from "sonner";

export function ImportRedcapButton({ className = "", btnStyle = "" }: { className?: string; btnStyle?: string }) {
  const url = `${ENDPOINTS.redcap}/?queryBy=ingest`;
  const [isDisabled, setIsDisabled] = useState<boolean>(false);

  async function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    setIsDisabled(true);
    const promise = fetch(url, { cache: "no-cache" })
      .then(async (response) => {
        if (!response?.ok) {
          const { error } = await response.json();
          throw `${response.status} - ${error}`;
        } else {
          return response ? response.json() : null;
        }
      })
      .then((json) => {
        console.log(json.data);
        setIsDisabled(false);
        return `Imported Redcap records`;
      })
      .catch((err) => {
        setIsDisabled(false);
        throw err;
      });

    toast.promise(promise, {
      loading: "Loading...",
      success: (msg) => msg,
      error: (msg) => msg,
    });
  }

  return (
    <div className={className}>
      <button type="button" className={btnStyle} onClick={handleClick} disabled={isDisabled}>
        Re-import REDCAP Data
      </button>
    </div>
  );
}
