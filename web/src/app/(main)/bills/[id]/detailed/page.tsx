import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export default async function BillDetailedPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getSiteData();
  const bill = data.bills.find((b) => b.id === id);
  if (!bill) notFound();
  const content = data.bill_contents.find(
    (c) => c.bill_id === bill.id && c.level === "detailed",
  );
  return (
    <main>
      <h1>
        {bill.number_label} {bill.title}（詳しい版）
      </h1>
      <p>結果: {bill.result}</p>
      {content ? (
        <>
          <h2>議事の詳しい説明</h2>
          <p>{content.summary}</p>
          <p>{content.body}</p>
          <p>
            <a href={content.source_url}>
              {bill.number_label} {bill.title} の詳しい版の出典（外部リンク）
            </a>
          </p>
        </>
      ) : (
        <p>
          詳しい版は準備中です。会議録や議会だよりの議事要旨をもとに、何が問われ、どう答弁され、どこで意見が分かれたのかを、公式資料で確認できる範囲で週に約20件ずつ追加します。
        </p>
      )}
      <p>
        <a href={bill.source_url}>
          {bill.number_label} {bill.title} の公式資料
          {bill.source_is_pdf ? "（PDF・外部リンク）" : "（外部リンク）"}
        </a>
      </p>
      <p>
        <Link href={`/bills/${bill.id}`}>
          {bill.number_label} {bill.title} の通常版へ戻る
        </Link>
      </p>
    </main>
  );
}
