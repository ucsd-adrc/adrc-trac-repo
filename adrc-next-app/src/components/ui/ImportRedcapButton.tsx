import { ENDPOINTS } from "@/app/constants";
import { toast } from "sonner";

export function ImportRedcapButton({ className = "", btnStyle = "" }: { className?: string; btnStyle?: string }) {
  async function handleClick() {
    const url = `${ENDPOINTS.redcap}/?queryBy=ingest`;

    const promise = fetch(url, { cache: "no-cache" })
      .catch((err) => console.log(err))
      .then((response) => {
        if (!response?.ok) {
          throw `Failed to import Redcap records`;
        } else {
          return response ? response.json() : null;
        }
      })
      .then((json) => {
        if (json) {
          console.log(json.data);
        }
        return `Imported Redcap records`;
      });

    toast.promise(promise, {
      loading: "Loading...",
      success: (msg) => msg,
      error: (msg) => msg,
    });
  }

  return (
    <div className={className}>
      <button type="button" className={btnStyle} onClick={handleClick}>
        Re-import REDCAP Data
      </button>
    </div>
  );
}
