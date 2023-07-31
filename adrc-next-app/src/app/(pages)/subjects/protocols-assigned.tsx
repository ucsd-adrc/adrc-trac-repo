"use client";
import Link from "next/link";
import { ContactsButton } from "./recruitments";
import { useState } from "react";

function Table({ data }: { data: string[][] }) {
  const headers = data[0];
  const [rows, setRows] = useState(data.slice(1));

  // TODO: Generate option lists from source tables, not from current data
  const [protocolList, refSrcList, statusList]: Set<String>[] = [
    new Set(),
    new Set(),
    new Set(),
  ];
  for (let i = 0; i < rows.length; i++) {
    const [, protocol, , refSrc, , stat] = rows[i];
    protocolList.add(protocol);
    refSrcList.add(refSrc);
    statusList.add(stat);
  }

  const addRow = () => {
    setRows(rows.concat([[]]));
  };

  const delRow = (ind: number) => {
    setRows(rows.slice(0, ind).concat(rows.slice(ind + 1)));
  };

  return (
    <table className="w-full table-auto border-spacing-2">
      <thead className="text-left bg-white">
        <tr>
          {headers.slice(1).map((header) => (
            <th key={header} className="border border-charcoal p-2">
              {header}
            </th>
          ))}
          <th className="border border-charcoal"></th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, ind) => {
          const [
            pid,
            protocol,
            link,
            refSrc,
            statDate,
            stat,
            statReason,
            statComment,
            protoSubjID,
          ] = row;
          const className = "border border-charcoal";
          const inputClass = "w-full pt-1 pb-1";
          const completed = " font-bold text-green-600";
          return (
            <tr key={pid} className="bg-white">
              <td className={className}>
                <select
                  title="Protocol Name"
                  name={`${pid}.protocol`}
                  defaultValue={protocol}
                  className={inputClass}
                >
                  {Array.from(protocolList).map((protocolOption) => (
                    <option selected={protocolOption == protocol}>
                      {protocolOption}
                    </option>
                  ))}
                </select>
              </td>
              <td className={className}>
                <Link
                  href={link ? link : "#"}
                  className="flex justify-center pb-2"
                >
                  👓
                </Link>
              </td>
              <td className={className}>
                <select
                  title="Referral Source"
                  name={`${pid}.refSrc`}
                  defaultValue={refSrc}
                  className={inputClass}
                >
                  {Array.from(refSrcList).map((refSrcOption) => (
                    <option selected={refSrcOption == refSrc}>
                      {refSrcOption}
                    </option>
                  ))}
                </select>
              </td>
              <td className={className}>
                <input
                  title="statusDate"
                  type="date"
                  name={`${pid}.date`}
                  defaultValue={statDate}
                  className={
                    inputClass + (stat == "Completed" ? completed : "")
                  }
                />
              </td>
              <td className={className}>
                <select
                  title="status"
                  name={`${pid}.status`}
                  className={
                    inputClass + (stat == "Completed" ? completed : "")
                  }
                >
                  {Array.from(statusList).map((statusOption) => (
                    <option selected={statusOption == stat}>
                      {statusOption}
                    </option>
                  ))}
                </select>
              </td>
              <td className={className}>
                <input
                  title="Status Reason"
                  type="text"
                  name={`${pid}.statReason`}
                  defaultValue={statReason}
                  className={inputClass}
                />
              </td>
              <td className={className}>
                <input
                  title="Status Comment"
                  type="text"
                  name={`${pid}.statComment`}
                  defaultValue={statComment}
                  className={inputClass}
                />
              </td>
              <td className={className}>
                <input
                  title="Protocol Subject Number"
                  type="number"
                  name={`${pid}.protoSubjID`}
                  defaultValue={protoSubjID}
                  className={inputClass}
                />
              </td>
              <td className={className}>
                <button
                  type="button"
                  className="flex justify-center"
                  onClick={() => {
                    delRow(ind);
                  }}
                // onClick={() => {
                //   setRows(rows.slice(0, ind).concat(rows.slice(ind + 1)));
                // }}
                >
                  🗑️
                </button>
              </td>
            </tr>
          );
        })}
        <tr></tr>
        <tr>
          <td>{`Num rows: ${rows.length}`}</td>
          {headers.slice(2).map(() => {
            return <td></td>;
          })}
          <td>
            <button
              title="Add Protocol"
              type="button"
              className="mt-2 btn btn-gray w-full text-lg"
              onClick={addRow}
            // onClick={() => {
            //   setRows(rows.concat([[]]));
            // }}
            >
              +
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export function ProtocolsAssigned() {
  const contactsBtn = <ContactsButton />;

  const mockData = [
    [
      "Protocol ID",
      "Protocol",
      "Link",
      "Referral Source",
      "Status Date",
      "Status",
      "Status Reason",
      "Status Comment",
      "Protocol's Subject ID",
    ],
    [
      "1",
      "NIA - ADRC Lognitudinal Study",
      "./protocols?id=protocolIDHere&param2=value2",
      "How did caller hear about ADRC?",
      "2023-03-23",
      "Completed",
      "reason example",
      "comment example",
      "123",
    ],
    [
      "2",
      "Brewer - ADRC vMRI Studies (non-DLB)",
      "./protocols?id=protocolIDHere&param2=value2",
      "or Resource Referral Request",
      "2015-09-28",
      "Completed",
      "",
      "",
      "",
    ],
  ];

  return (
    <div className="m-5 space-y-5">
      <section id="protoAssignTabHeader" className="flex">
        {contactsBtn}
      </section>
      <section id="protoAssignTable">
        <Table data={mockData} />
      </section>
    </div>
  );
}
