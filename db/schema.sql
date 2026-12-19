-- みらい議会＠石巻市 Neon (Postgres, Singapore) schema
-- 接続文字列はVercel環境変数 DATABASE_URL のみに置く。コードに書かない。
create table if not exists sessions (
  id text primary key,
  name text not null,
  kind text not null,
  starts_on date,
  ends_on date,
  status text not null check (status in ('held','scheduled')),
  summary text not null default '',
  source_url text not null,
  sort_order int not null
);
create table if not exists bills (
  id text primary key,
  session_id text not null references sessions(id),
  number_label text not null,
  kind text not null,
  title text not null,
  result text not null,
  source_url text not null,
  source_is_pdf boolean not null default false,
  sort_order int not null,
  unique (session_id, number_label, title)
);
create table if not exists bill_contents (
  bill_id text not null references bills(id),
  level text not null check (level in ('normal','detailed')),
  summary text not null default '',
  body text not null default '',
  source_url text not null,
  primary key (bill_id, level)
);
create table if not exists general_questions (
  session_id text not null references sessions(id),
  member_name text not null,
  faction text,
  topics jsonb not null default '[]',
  answer_summary text,
  notice_only boolean not null default true,
  source_url text not null,
  sort_order int not null,
  primary key (session_id, sort_order)
);
create table if not exists councilors (
  seat_number int primary key,
  name text not null,
  role text,
  faction text,
  source_url text not null
);
