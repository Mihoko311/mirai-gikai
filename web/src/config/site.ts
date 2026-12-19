// Fork作成後に実URLへ差し替える。Vercel環境変数 NEXT_PUBLIC_SOURCE_REPO_URL でも上書き可能。
export const SOURCE_REPO_URL =
  process.env.NEXT_PUBLIC_SOURCE_REPO_URL ??
  "https://github.com/Mihoko311/mirai-gikai";
export const REPORT_ISSUES_URL = `${SOURCE_REPO_URL}/issues`;
export const UPSTREAM_REPO_URL = "https://github.com/team-mirai/mirai-gikai";
export const SITE_TITLE = "みらい議会＠石巻市";
export const HERO_IMAGE_PATH = "/images/hero-ishinomaki.webp";
export const HERO_IMAGE_ALT =
  "漁船が並ぶ港と川、海に面した市街地と緑の丘を高台から望む、石巻らしい風景のイラスト";
export const LAST_UPDATED = "2026-12-19";
export const NEXT_UPDATE = "2026-12-26";
