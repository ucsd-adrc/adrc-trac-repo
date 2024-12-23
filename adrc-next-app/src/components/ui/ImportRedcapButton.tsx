import { ENDPOINTS } from "@/app/constants";

export function ImportRedcapButton({ className = "", btnStyle = "" }: { className?: string; btnStyle?: string }) {
  async function handleClick() {
    const url = `${ENDPOINTS.redcap}/?queryBy=ingest`;

    const response = await fetch(url, { cache: "no-cache" }).catch((err) => console.log(err));
    if (!response?.ok) {
      console.log(`Failed to fetch ${url}: ${response?.status}`);
    }
    const json: Promise<{ data: any }> = await response?.json();
    const data = (await json)?.data;

    console.log(data);
  }

  return (
    <div className={className}>
      <button type="button" className={btnStyle} onClick={handleClick}>
        Re-import REDCAP Data
      </button>
    </div>
  );
}
