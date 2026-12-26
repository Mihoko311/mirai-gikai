import Image from "next/image";
import { SessionTabs } from "@/components/session-tabs";
import { HERO_IMAGE_ALT, HERO_IMAGE_PATH } from "@/config/site";
import { getSiteData } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getSiteData();
  return (
    <main>
      <h1>みらい議会＠石巻市</h1>
      <figure>
        <Image
          className="hero"
          src={HERO_IMAGE_PATH}
          alt={HERO_IMAGE_ALT}
          width={2048}
          height={1152}
          priority
        />
        <figcaption>AIが生成した画像です</figcaption>
      </figure>
      <h2>石巻市議会の議案と質問（令和8年度）</h2>
      <p>
        石巻市議会公式サイトの資料をもとに、令和8年度（2026年4月〜2027年3月）の全会期について、議案・審議結果と一般質問を会期ごとにまとめています。令和8年度は第2回臨時会・第2回定例会・第3回臨時会・第3回定例会・第4回定例会が開かれ、次は令和9年第1回定例会が開催予定です。
      </p>
      <p>
        第4回定例会（2026年12月）は、市長提出議案41件と一般質問21人分の通告一覧が公表され、2026-12-21には議員別賛否一覧（3件）と請願第2号の採択も公表されましたが、議案一覧・議決結果の全件と議会だよりは2026-12-26時点で公式サイトに未公表のため、結果は「議決結果は公式サイトで未公表」と表示しています。資料がそろった時点で全件を確定して更新します。公式サイトに載っていない賛否や問答は推測で書いていません。議員ごと・会派ごとの賛否が公表されていない会期では賛否表を作らず、討論・質疑や否決・不認定などの結果から意見の分かれを追える形にします。議員や質問への評価・点数付けはしていません。
      </p>
      <SessionTabs
        sessions={data.sessions}
        bills={data.bills}
        questions={data.general_questions}
      />
      <section aria-labelledby="councilors-heading">
        <h2 id="councilors-heading">議員名簿（{data.councilors.length}人）</h2>
        <ul className="councilors">
          {data.councilors.map((c) => (
            <li key={c.seat_number}>
              議席{c.seat_number}番 {c.name}
              {c.role ? `（${c.role}）` : ""}
            </li>
          ))}
        </ul>
        <p>
          <a href="https://www.city.ishinomaki.lg.jp/cont/30101000/0014/0400/0800/20260529162147.html">
            石巻市議会公式サイトの議席図・議員一覧（外部リンク）
          </a>
        </p>
      </section>
      <section aria-labelledby="about-heading">
        <h2 id="about-heading">このサイトについて</h2>
        <p>
          「みらい議会＠石巻市」は、石巻市議会公式サイトの資料をもとに、個人が非公式に運営するサイトです。政党チームみらいの公式サイトではありません。AIインタビュー等のAI機能は提供していません。
        </p>
      </section>
    </main>
  );
}
