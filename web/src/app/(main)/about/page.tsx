import { EXTERNAL_LINKS } from "@/config/external-links";

export default function AboutPage() {
  return (
    <main>
      <h1>このサイトについて</h1>
      <p>
        「みらい議会＠石巻市」は、石巻市議会公式サイトの資料（議案一覧・審議結果・一般質問・議員名簿・議会だより等）をもとに、個人が非公式に運営するサイトです。
        <strong>これは政党チームみらいが運営しているものではありません。</strong>
        石巻市の公式サイトでもありません。掲載内容は公式資料の要約であり、正確さは公式資料が優先します。
      </p>
      <p>
        AIインタビュー・AIチャット等のAI機能は提供していません。会員登録もありません。
      </p>
      <p>
        本サイトは、AGPL-3.0で公開されている本家リポジトリをForkして改修したものです。改変後のソースコードは公開リポジトリで公開しています。
      </p>
      <ul>
        <li>
          <a href={EXTERNAL_LINKS.SOURCE_REPO}>
            このサイトのソースコード（公開リポジトリ・外部リンク）
          </a>
        </li>
        <li>
          <a href={EXTERNAL_LINKS.REPORT}>
            誤りの報告（GitHub Issues・外部リンク）
          </a>
        </li>
        <li>
          <a href={EXTERNAL_LINKS.UPSTREAM_REPO}>
            Fork元の本家リポジトリ（外部リンク）
          </a>
        </li>
        <li>
          <a href={EXTERNAL_LINKS.ISHINOMAKI_COUNCIL}>
            石巻市議会公式サイトの令和8年定例会・臨時会の索引（外部リンク）
          </a>
        </li>
      </ul>
    </main>
  );
}
