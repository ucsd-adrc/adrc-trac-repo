import { ENDPOINTS } from "@/app/constants";
import MailingListTemplate from "@/components/pdfs/MailingListTemplate";
import { getData, getDataByID } from "@/lib/functions";
import { DefaultMailingData, MailingData } from "@/lib/types";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { ValueOf } from "next/dist/shared/lib/constants";
import { useEffect, useState } from "react";

export function MailingLabelsPDFButton(
    { className, endpoint, defaultData, text }:
        { className?: string, endpoint: ValueOf<typeof ENDPOINTS>, defaultData: MailingData, text: string }
) {
    const [data, setData] = useState<MailingData[]>([]);
    const fileName = text.split(" ").join("_") + ".pdf";

    useEffect(() => {
        getData(endpoint, DefaultMailingData).then((responseData) => setData(responseData));
    }, []);

    console.log(data)

    return (
        <div>
            {data.length > 0 && (
                <PDFDownloadLink
                    document={<MailingListTemplate entries={data} />}
                    fileName={fileName}
                >
                    {
                        ({ loading }) => (<section id="PrintButtons" className={className}>
                            <button>
                                {loading ? "Loading document..." : text}
                            </button>
                        </section>)
                    }
                </PDFDownloadLink>
            )}
        </div>
    )
}