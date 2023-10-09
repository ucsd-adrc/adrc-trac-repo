'use client'
import DataTable from "@/components/ui/DataTable";
import { faker } from "@faker-js/faker";
import { useEffect, useState } from "react";
import { LANGUAGES } from "@/app/constants";
import { ProtocolSubjectData, columns } from "./columns";
import { STATUSES } from "../subjects/(protocols-assigned)/columns";

async function getData(): Promise<ProtocolSubjectData[]> {
  return new Array(10).fill(null).map(() => ({
    initContact: faker.date.past({ years: 10 }),
    subjID: faker.number.int(1000),
    adrcID: faker.number.int(5000),
    protocolSubjID: faker.number.int(100),
    hispanic: faker.datatype.boolean(0.10),
    language: faker.helpers.arrayElement(LANGUAGES),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    link: "./subjects",
    clinImpression: "",
    status: faker.helpers.arrayElement(STATUSES),
    statusDate: faker.date.past({ years: 10 }),
    statusReason: "",
    statusComment: "",
    referralSrc: "",
    referringPhys: "",
    del: ""
  }))
}

export function ProtocolSubjectsTab() {
  const [data, setData] = useState<ProtocolSubjectData[]>([]);
  useEffect(() => {
    (async () => {
      const result = await getData()
      console.log(result)
      setData(result)
    })()
  }, [])

  return (
    <section>
      <DataTable<ProtocolSubjectData> data={data} columns={columns} editable setData={setData} />
    </section>
  );
}
