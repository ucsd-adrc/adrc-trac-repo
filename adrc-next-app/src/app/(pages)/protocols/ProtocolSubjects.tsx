'use client'
import { faker } from "@faker-js/faker";
import { ProtocolSubjectData, columns } from "./columns";
import { LANGUAGES } from "@/app/constants";
import { STATUSES } from "../subjects/(protocols-assigned)/columns";
import { useEffect, useState } from "react";
import DataTable from "@/app/(components)/DataTable";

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

export function ProtocolSubjects() {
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
