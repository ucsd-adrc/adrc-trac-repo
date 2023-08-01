import { faker } from '@faker-js/faker'
import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';

export const STATUSES = [
  "Completed",
  "",
] as const;

type protocolStatus = typeof STATUSES[number];

export interface ProtocolData {
  protocolID: number
  protocol: string
  link: string
  referralSrc: string
  statusDate: Date
  status: protocolStatus
  statusReason: string
  statusComment: string
  protocolSubjID: number
}

export const columns: ColumnDef<ProtocolData>[] = [
  {
    accessorKey: 'protocol',
    header: 'Protocol',
    cell: info => {
      return <input title='Protocol' type='text' defaultValue={info.getValue() as string
      } />
    }
  },
  {
    accessorKey: 'link',
    header: 'Link',
    cell: info => {
      const link = info.getValue() as string
      return <Link href={link ? link : "#"} className="flex justify-center pb-2">
        👓
      </Link>
    }
  },
  {
    accessorKey: 'referralSrc',
    header: 'Referral Source',
    cell: info => {
      return <input title='Referral Source' type='text' defaultValue={info.getValue() as string} />
    }
  },
  {
    accessorKey: 'statusDate',
    header: 'Status Date',
    cell: info => {
      const getDateString = (date?: Date) => {
        const newDate = date ? new Date(date) : new Date();
        return new Date(newDate.getTime() - newDate.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      };
      return <input title='Status Date' type='date' defaultValue={getDateString(info.getValue() as Date)} />
    }
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: info => {
      return <input title='Status' type='text' defaultValue={info.getValue() as protocolStatus} />
    }
  },
  {
    accessorKey: 'statusReason',
    header: 'Status Reason',
    cell: info => {
      return <input title='Status Reason' type='text' defaultValue={info.getValue() as string} />
    }
  },
  {
    accessorKey: 'statusComment',
    header: 'Status Comment',
    cell: info => {
      return <input title='Status Comment' type='text' defaultValue={info.getValue() as string} />
    }
  },
  {
    accessorKey: 'protocolSubjID',
    header: 'Protocol Subject ID',
  },
]

// port of python "range" function to js
const range = (len: number) => {
  const arr = []
  for (let i = 0; i < arr.length; i++) {
    arr.push(i)
  }
  return arr
}

const protocols = ['NIA - ADRC Longitudinal Study', 'Brewer - ADRC vMRI Studies (non-DLB']

const newProtocol = (): ProtocolData => {
  return {
    protocolID: faker.number.int(1000),
    protocol: faker.helpers.arrayElement(protocols),
    link: faker.internet.url(),
    referralSrc: '',
    statusDate: faker.date.anytime(),
    status: faker.helpers.arrayElement(STATUSES),
    statusReason: '',
    statusComment: '',
    protocolSubjID: faker.number.int(100),
  }
}

export function makeData(...lens: number[]) {
  const makeDataLevel = (depth = 0): ProtocolData[] => {
    const len = lens[depth]!
    return range(len).map((d): ProtocolData => {
      return {
        ...newProtocol(),
        // subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
      }
    })
  }

  return makeDataLevel()
}

// export const mockData: ProtocolData[] = [
//   {
//     protocolID: 1,
//     protocol: "NIA - ADRC Lognitudinal Study",
//     link: new URL("./protocols?id=protocolIDHere&param2=value2"),
//     referralSrc: "How did caller hear about ADRC?",
//     statusDate: new Date("2023-03-23"),
//     status: "Completed",
//     statusReason: "reason example",
//     statusComment: "comment example",
//     protocolSubjID: 123,
//   },
//   {
//     protocolID: 2,
//     protocol: "Brewer - ADRC vMRI Studies (non-DLB)",
//     link: new URL("./protocols?id=protocolIDHere&param2=value2"),
//     referralSrc: "or Resource Referral Request",
//     statusDate: new Date("2015-09-28"),
//     status: "Completed",
//     statusReason: "",
//     statusComment: "",
//     protocolSubjID: 144,
//   },
// ];