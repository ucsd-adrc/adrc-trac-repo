import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import Protocols from "./Protocols";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";
import {
  DefaultProtocolData,
  DefaultStaffData,
  DefaultSubjectData,
  ProtocolData,
  StaffData,
  SubjectData,
} from "@/lib/types";
import { getData } from "@/lib/functions";
import AddProtocol from "./AddProtocol";
import FinalizeParticipant from "./FinalizeParticipant";

export default async function Wrapper({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const protocolList = await getData<ProtocolData>(ENDPOINTS.protocols, DefaultProtocolData);
  const staffList = await getData<StaffData>(ENDPOINTS.staff, DefaultStaffData);
  const subjectList = await getData<SubjectData>(ENDPOINTS.subjects, DefaultSubjectData);

  const id = parseInt(resolveParam("id", searchParams) ?? "0");
  let index = protocolList.findIndex((protocol) => protocol.id === id);
  if (index == -1) {
    redirect(MAIN_PAGES.Protocols);
  }

  const protocolId = parseInt(resolveParam("protocolId", searchParams) ?? "0");
  let protocolIndex = protocolList.findIndex((protocol) => protocol.id === protocolId);
  if (protocolIndex == -1) {
    redirect(MAIN_PAGES.Protocols);
  }

  const page = resolveParam("page", searchParams) ?? "";
  if (page === "finalize-participant") {
    return <FinalizeParticipant />;
  }

  const subjectId = parseInt(resolveParam("subjectId", searchParams) ?? "0");
  let subjectIndex = subjectList.findIndex((subject) => subject.id === subjectId);
  if (subjectIndex == -1) {
    redirect(MAIN_PAGES.Participants);
  }

  if (page === "add-protocol") {
    return <AddProtocol />;
  }

  return <Protocols initialIndex={index} staffList={staffList} subjectList={subjectList} />;
}
