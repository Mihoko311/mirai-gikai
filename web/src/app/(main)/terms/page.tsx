import { EXTERNAL_LINKS } from "@/config/external-links";

export default function TermsPage() {
  return (
    <main>
      <h1>利用規約</h1>
      <h2>運営主体</h2>
      <p>
        本サイト「みらい議会＠石巻市」は個人が非公式に運営するもので、政党チームみらいや石巻市が運営するものではありません。
      </p>
      <h2>掲載内容</h2>
      <p>
        掲載内容は石巻市議会公式サイトの資料の要約です。正確さは公式資料が優先します。公式サイトに載っていない賛否や問答は推測で書きません。議員や質問への評価・点数付けはしません。
      </p>
      <h2>AI機能について</h2>
      <p>AIインタビュー・AIチャット等のAI機能は提供していません。</p>
      <h2>誤りの報告</h2>
      <p>
        誤りを見つけた場合は、公式資料をご確認のうえ、
        <a href={EXTERNAL_LINKS.REPORT}>
          誤りの報告（GitHub Issues・外部リンク）
        </a>
        からお知らせください。
      </p>
      <h2>ソースコード</h2>
      <p>
        本サイトのソースコードはAGPL-3.0に基づき
        <a href={EXTERNAL_LINKS.SOURCE_REPO}>
          公開リポジトリ（外部リンク）
        </a>
        で公開しています。
      </p>
    </main>
  );
}
