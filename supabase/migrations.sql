-- Schema as applied to the Supabase project (migrations "reviews" and "review_settings", 21.12.2026).
create table public.reviews (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 60),
  role text not null check (role in ('parent','student')),
  program text check (program is null or char_length(program) <= 60),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 20 and 1500),
  lang text not null default 'ru' check (lang in ('ru','en')),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  phone text not null,
  phone_norm text not null,
  client_id uuid,
  ip_hash text,
  moderated_at timestamptz,
  reply text check (reply is null or char_length(reply) <= 1000)
);
create index reviews_status_created on public.reviews (status, created_at desc);
create index reviews_phone_created on public.reviews (phone_norm, created_at desc);
create index reviews_client_created on public.reviews (client_id, created_at desc);
create index reviews_ip_created on public.reviews (ip_hash, created_at desc);
alter table public.reviews enable row level security;
revoke all on public.reviews from anon, authenticated;
grant select (id, created_at, name, role, program, rating, body, lang, reply) on public.reviews to anon;
create policy "approved reviews are public" on public.reviews for select to anon using (status = 'approved');

create table public.review_settings (
  id smallint primary key default 1 check (id = 1),
  admin_key_hash text not null,
  ip_salt text not null
);
alter table public.review_settings enable row level security;
revoke all on public.review_settings from anon, authenticated;
-- insert into public.review_settings (admin_key_hash, ip_salt) values (encode(extensions.digest('PASSWORD', 'sha256'), 'hex'), 'RANDOM HEX');
