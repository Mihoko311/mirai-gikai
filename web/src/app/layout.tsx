import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { EXTERNAL_LINKS } from "@/config/external-links";
import {
  HERO_IMAGE_ALT,
  HERO_IMAGE_PATH,
  LAST_UPDATED,
  NEXT_UPDATE,
  SITE_TITLE,
} from "@/config/site";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: SITE_TITLE,
  description:
    "石巻市議会公式サイトの資料をもとに、個人が非公式に運営するサイトです。令和8年度の全会期の議案・審議結果と一般質問をまとめています。",
  icons: { icon: "/favicon.svg" },
  manifest: "/manifest.json",
  openGraph: {
    title: SITE_TITLE,
    description:
      "石巻市議会公式サイトの資料をもとに、個人が非公式に運営するサイトです。令和8年度の全会期の議案・審議結果と一般質問をまとめています。",
    type: "website",
    locale: "ja_JP",
    images: [
      {
        url: HERO_IMAGE_PATH,
        width: 2048,
        height: 1152,
        alt: HERO_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "石巻市議会公式サイトの資料をもとに、個人が非公式に運営するサイトです。令和8年度の全会期の議案・審議結果と一般質問をまとめています。",
    images: [{ url: HERO_IMAGE_PATH, alt: HERO_IMAGE_ALT }],
  },
};

export const viewport: Viewport = { themeColor: "#144a6b" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <header className="site">
          <nav aria-label="サイト内">
            <Link className="brand" href="/">
              {SITE_TITLE}
            </Link>
            <Link href="/about">このサイトについて</Link>
            <Link href="/terms">利用規約</Link>
            <Link href="/privacy">プライバシーポリシー</Link>
          </nav>
        </header>
        {children}
        <footer className="site">
          <div className="inner">
            <p>
              <strong>
                これは政党チームみらいが運営しているものではありません。
              </strong>
              個人が非公式に運営するサイトです。AIインタビュー等のAI機能は提供していません。
            </p>
            <p>
              <a href={EXTERNAL_LINKS.SOURCE_REPO}>
                このサイトのソースコード（公開リポジトリ・外部リンク）
              </a>
              {" ／ "}
              <a href={EXTERNAL_LINKS.REPORT}>
                誤りの報告（GitHub Issues・外部リンク）
              </a>
              {" ／ "}
              <a href={EXTERNAL_LINKS.UPSTREAM_REPO}>
                Fork元の本家リポジトリ（外部リンク）
              </a>
            </p>
            <p>
              最終更新日: <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
              {" ／ "}次回更新予定日:{" "}
              <time dateTime={NEXT_UPDATE}>{NEXT_UPDATE}</time>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
