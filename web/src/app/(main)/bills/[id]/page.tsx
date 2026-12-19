import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export default async function BillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getSiteData();
  const bill = data.bills.find((b) => b.id === id);
  if (!bill) notFound();
  const session = data.sessions.find((s) => s.id === bill.session_id);
  const content = data.bill_contents.find(
    (c) => c.bill_id === bill.id && c.level === "normal",
  );
  return (
    <main>
      <h1>
        {bill.number_label} {bill.title}
      </h1>
      <p>会期: {session?.name ?? bill.session_id}</p>
      <p>種別: {bill.kind}</p>
      <p>結果: {bill.result}</p>
      {content ? (
        <>
          <h2>概要</h2>
          <p>{content.summary}</p>
          <p>{content.body}</p>
        </>
      ) : (
        <p>
          この議案の要約・議事の詳しい説明は準備中です。公式資料で確認できる内容だけを、週に約20件ずつ追加していきます。公式サイトに載っていない賛否や問答は推測で書きません。
        </p>
      )}
      <p>
        <a href={bill.source_url}>
          {bill.number_label} {bill.title} の公式資料
          {bill.source_is_pdf ? "（PDF・外部リンク）" : "（外部リンク）"}
        </a>
      </p>
      <p>
        <Link href={`/bills/${bill.id}/detailed`}>
          {bill.number_label} {bill.title} の詳しい版を開く
        </Link>
      </p>
      <p>
        <Link href="/">会期ごとの議案一覧へ戻る</Link>
      </p>
    </main>
  );
}
