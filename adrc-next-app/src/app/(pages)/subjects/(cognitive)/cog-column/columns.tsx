import { LinkCell } from "@/components/ui/Cells";
import { DateCell } from "@/components/ui/Cells";
import { ColumnDef } from "@tanstack/react-table";
import { Tooltip } from "react-tooltip";

type CognitiveData = {
  id: number;
  subject_id: number;
  yr_in_study: string; // adrc visit number; should this be a number???
  mmse_date: string;
  mmse: number;
  moca_date: string;
  moca: number;
  drs_date: string;
  drs: number;
  dx_date: string;
  dx: string; // adrc diagnosis
  cdr_date: string;
  cdr_glob: number; // CDR
  neuro_date: string;
  neuro_dx: string; // clinical impression
  visit_date: string; // Date
  lm_date: string;
  lm_immediate_recall: number;
  lm_delayed_recall: number;
  cs_date: string;
  cs_immediate_recall: number;
  cs_delayed_recall: number;
  source_protocol: string;
  subjective_complaint_date: string;
  subjective_complaint: string;
  cog_comment: string;
  moca_mis: number;
  t_moca: number;
};

export function CognitiveColumns({}: {}): ColumnDef<CognitiveData>[] {
  return [
    {
      accessorKey: "yr_in_study",
      header: "ADRC Visit #",
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "visit_date",
      header: "Date",
      cell: DateCell<CognitiveData>,
    },
    {
      accessorKey: "subjective_complaint",
      header: "Subjective Complaint",
      cell: (info) => {
        return <div>{info.getValue() as string}</div>;
      },
    },
    {
      accessorKey: "neuro_dx",
      header: "Clinical Impression",
      cell: (info) => {
        return <input title="Clinical Impression" type="text" defaultValue={info.getValue() as string} />;
      },
    },
    {
      accessorKey: "dx",
      header: "ADRC Diagnosis",
      cell: (info) => {
        return <input title="ADRC Diagnosis" type="text" defaultValue={info.getValue() as string} />;
      },
    },
    {
      accessorKey: "mmse",
      header: (props) => (
        <span className="nmse-anchor-element">
          {"MMSE"}
          <Tooltip anchorSelect=".nmse-anchor-element">
            <div>Mini Mental Status Exam</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "moca",
      header: (props) => (
        <span className="moca-anchor-element">
          {"MoCA"}
          <Tooltip anchorSelect=".moca-anchor-element">
            <div>Montreal Cognitive Assessment</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "moca_mis",
      header: (props) => (
        <span className="moca-anchor-element">
          {"MoCA MIS"}
          <Tooltip anchorSelect=".moca-anchor-element">
            <div>MoCA MIS</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "t_moca",
      header: (props) => (
        <span className="moca-anchor-element">
          {"T-MoCA"}
          <Tooltip anchorSelect=".moca-anchor-element">
            <div>T-MoCA</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "drs",
      header: (props) => (
        <span className="drs-anchor-element">
          {"DRS"}
          <Tooltip anchorSelect=".drs-anchor-element">
            <div>Dementia Rating Scale</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "cdr_glob",
      header: (props) => (
        <span className="cdr-anchor-element">
          {"CDR"}
          <Tooltip anchorSelect=".cdr-anchor-element">
            <div>Clinical Dementia Rating</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "lm_immediate_recall",
      header: (props) => (
        <span className="lm-i-anchor-element">
          {"LM\u2011I"}
          <Tooltip anchorSelect=".lm-i-anchor-element">
            <div>Logical Memory - Immediate Recall</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "lm_delayed_recall",
      header: (props) => (
        <span className="lm-d-anchor-element">
          {"LM\u2011D"}
          <Tooltip anchorSelect=".lm-d-anchor-element">
            <div>Logical Memory - Delayed Recall</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "cs_immediate_recall",
      header: (props) => (
        <span className="cs-i-anchor-element">
          {"CS\u2011I"}
          <Tooltip anchorSelect=".cs-i-anchor-element">
            <div>Craft Story - Immediate Recall</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "cs_delayed_recall",
      header: (props) => (
        <span className="cs-d-anchor-element">
          {"CS\u2011D"}
          <Tooltip anchorSelect=".cs-d-anchor-element">
            <div>Craft Story - Delayed Recall</div>
          </Tooltip>
        </span>
      ),
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "source_protocol",
      header: "Source Protocol",
      cell: (info) => {
        return <div>{(info.getValue() as string) || ""}</div>;
      },
    },
    {
      accessorKey: "cog_comment",
      header: "Comment",
      cell: (info) => {
        return <div>{info.getValue() as string}</div>;
      },
    },
  ];
}
