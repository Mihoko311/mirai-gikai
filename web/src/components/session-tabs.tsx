"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Bill, GeneralQuestion, Session } from "@/lib/types";

function sourceLabel(b: Bill) {
  return b.source_is_pdf
    ? `${b.number_label} ${b.title} の公式資料（PDF・外部リンク）`
    : `${b.number_label} ${b.title} の公式資料（外部リンク）`;
}

export function SessionTabs({
  sessions,
  bills,
  questions,
}: {
  sessions: Session[];
  bills: Bill[];
  questions: GeneralQuestion[];
}) {
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const q = query.trim();
  const match = (text: string) => !q || text.includes(q);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % sessions.length;
    if (e.key === "ArrowLeft")
      next = (index - 1 + sessions.length) % sessions.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = sessions.length - 1;
    if (next !== null) {
      e.preventDefault();
      setSelected(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section aria-labelledby="sessions-heading">
      <h2 id="sessions-heading">会期ごとの議案・審議結果と一般質問</h2>
      <label htmlFor="search">議案と一般質問を検索</label>
      <input
        id="search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="議案名・議員名・質問項目で絞り込み"
      />
      <div className="tabs" role="tablist" aria-label="会期">
        {sessions.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            id={`tab-${s.id}`}
            aria-selected={selected === i}
            aria-controls={`panel-${s.id}`}
            tabIndex={selected === i ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {s.name}
            {s.status === "scheduled" ? "（開催予定）" : ""}
          </button>
        ))}
      </div>
      {sessions.map((s, i) => {
        const sb = bills.filter(
          (b) =>
            b.session_id === s.id &&
            match(`${b.number_label} ${b.title} ${b.result}`),
        );
        const sq = questions.filter(
          (x) =>
            x.session_id === s.id &&
            match(`${x.member_name} ${x.topics.join(" ")}`),
        );
        return (
          <div
            key={s.id}
            role="tabpanel"
            id={`panel-${s.id}`}
            aria-labelledby={`tab-${s.id}`}
            hidden={selected !== i}
            className="panel"
          >
            <h3>{s.name}</h3>
            <p>
              {s.starts_on
                ? `会期: ${s.starts_on}${s.ends_on && s.ends_on !== s.starts_on ? ` 〜 ${s.ends_on}` : ""}`
                : "開催予定です。資料はまだ入れていません。"}
            </p>
            <p>{s.summary}</p>
            <p>
              <a href={s.source_url}>
                {s.name}の公式資料の索引（外部リンク）
              </a>
            </p>
            {s.status === "held" && (
              <>
                <h4>議案・審議結果（全{sb.length}件）</h4>
                {sb.length === 0 ? (
                  <p>検索に一致する議案はありません。</p>
                ) : (
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">番号</th>
                        <th scope="col">件名</th>
                        <th scope="col">結果</th>
                        <th scope="col">公式資料</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sb.map((b) => (
                        <tr key={b.id}>
                          <td>{b.number_label}</td>
                          <td>
                            <Link href={`/bills/${b.id}`}>
                              {b.number_label} {b.title} のページを開く
                            </Link>
                          </td>
                          <td>{b.result}</td>
                          <td>
                            <a href={b.source_url}>{sourceLabel(b)}</a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                <h4>一般質問（{sq.length}人）</h4>
                {sq.length === 0 ? (
                  <p>
                    この会期の一般質問はありません（または検索に一致しません）。
                  </p>
                ) : (
                  <ul className="cards">
                    {sq.map((x) => (
                      <li className="card" key={`${x.session_id}-${x.sort_order}`}>
                        <h5>{x.member_name} 議員</h5>
                        {x.faction && <p>会派: {x.faction}</p>}
                        <ul>
                          {x.topics.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                        {x.answer_summary ? (
                          <p>答弁要旨: {x.answer_summary}</p>
                        ) : (
                          <p className="note">
                            通告一覧に基づく質問項目です。答弁要旨は公式資料で確認できるまで掲載しません。
                          </p>
                        )}
                        <p>
                          <a href={x.source_url}>
                            {x.member_name}議員の一般質問通告一覧（公式・外部リンク）
                          </a>
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        );
      })}
    </section>
  );
}
