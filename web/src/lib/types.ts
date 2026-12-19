export type Session = {
  id: string;
  name: string;
  kind: string;
  starts_on: string | null;
  ends_on: string | null;
  status: "held" | "scheduled";
  summary: string;
  source_url: string;
  sort_order: number;
};
export type Bill = {
  id: string;
  session_id: string;
  number_label: string;
  kind: string;
  title: string;
  result: string;
  source_url: string;
  source_is_pdf: boolean;
  sort_order: number;
};
export type BillContent = {
  bill_id: string;
  level: "normal" | "detailed";
  summary: string;
  body: string;
  source_url: string;
};
export type GeneralQuestion = {
  session_id: string;
  member_name: string;
  faction: string | null;
  topics: string[];
  answer_summary: string | null;
  notice_only: boolean;
  source_url: string;
  sort_order: number;
};
export type Councilor = {
  seat_number: number;
  name: string;
  role: string | null;
  faction: string | null;
  source_url: string;
};
export type SiteData = {
  sessions: Session[];
  bills: Bill[];
  bill_contents: BillContent[];
  general_questions: GeneralQuestion[];
  councilors: Councilor[];
};
