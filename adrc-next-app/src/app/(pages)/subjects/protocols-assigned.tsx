import Link from "next/link";
import { ContactsButton } from "./recruitments";

function Table({ data }: { data: string[][] }) {
  const headers = data[0];
  const rows = data.slice(1);
  return (
    <table className="w-full table-auto border-spacing-2">
      <thead className="text-left">
        <tr>
          {headers.map((header) => (
            <th key={header} className="border border-charcoal p-2">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const [protocol, link, refSrc, statDate, stat] = row;
          const className = "border border-charcoal p-2";
          const key = row.join(":");
          return (
            <tr key={key}>
              <td className={className}>{protocol}</td>
              <td className={className}>
                <Link href={link}>👓</Link>
              </td>
              <td className={className}>{refSrc}</td>
              <td className={className}>
                <input
                  title="statusDate"
                  type="date"
                  name={`${key}.date`}
                  id={key}
                  value={statDate}
                  placeholder={statDate}
                />
              </td>
              <td className={className}>{stat}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function ProtocolsAssigned() {
  const contactsBtn = <ContactsButton />;

  const mockData = [
    ["Protocol", "Link", "Referral Source", "Status Date", "Status"],
    [
      "NIA - ADRC Lognitudinal Study",
      "./protocols?id=protocolIDHere&param2=value2",
      "How did caller hear about ADRC?",
      "3/23/2023",
      "Completed",
    ],
    [
      "Brewer - ADRC vMRI Studies (non-DLB)",
      "./protocols?id=protocolIDHere&param2=value2",
      "or Resource Referral Request",
      "9/28/2015",
      "Completed",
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
