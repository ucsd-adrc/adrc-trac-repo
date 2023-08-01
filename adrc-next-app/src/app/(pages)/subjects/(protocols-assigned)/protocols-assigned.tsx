'use client'
import { faker } from "@faker-js/faker";
import { ProtocolData, STATUSES, columns } from "./columns";
import DataTable from "../../../(components)/DataTable";
import { useEffect, useState } from "react";

async function getData(): Promise<ProtocolData[]> {
  return new Array(50).fill(null).map(() => ({
    protocolID: faker.number.int(1000),
    protocol: "Protocol Name",
    link: "./protocols",
    referralSrc: "Source",
    statusDate: new Date(faker.date.past({ years: 10 })),
    status: faker.helpers.arrayElement(STATUSES),
    statusReason: "Reason",
    statusComment: "Comment",
    protocolSubjID: faker.number.int(100)
  }))
}

export function ProtocolsAssigned() {
  const [data, setData] = useState<ProtocolData[]>([]);
  useEffect(() => {
    (async () => {
      const result = await getData()
      console.log(result)
      setData(result)
    })()
  }, [])

  return (
    <div className="m-5 space-y-5">
      <section id="protoAssignTable">
        <DataTable columns={columns} data={data} />
      </section>
    </div>
  );
}
