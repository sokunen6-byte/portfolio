-- ============================================================================
-- Sokun En Portfolio — Supabase Schema, Storage Bucket & Row-Level Security
-- Target project: https://fibaiwoqmpcqieuoexvw.supabase.co
-- Run this entire script once in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Guestbook Comments Table
create table if not exists public.guestbook_comments (
  id bigint generated always as identity primary key,
  author_name text not null,
  body text not null,
  avatar_url text,
  is_pinned boolean not null default false,
  created_at timestamptz not null default now()
);

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'guestbook_comments_author_name_len_chk'
      and conrelid = 'public.guestbook_comments'::regclass
  ) then
    alter table public.guestbook_comments
      add constraint guestbook_comments_author_name_len_chk
      check (char_length(btrim(author_name)) between 1 and 40);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'guestbook_comments_body_len_chk'
      and conrelid = 'public.guestbook_comments'::regclass
  ) then
    alter table public.guestbook_comments
      add constraint guestbook_comments_body_len_chk
      check (char_length(btrim(body)) between 1 and 320);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'guestbook_comments_avatar_url_chk'
      and conrelid = 'public.guestbook_comments'::regclass
  ) then
    alter table public.guestbook_comments
      add constraint guestbook_comments_avatar_url_chk
      check (
        avatar_url is null
        or (char_length(avatar_url) <= 512 and avatar_url like 'https://%')
      );
  end if;
end $$;

create index if not exists guestbook_comments_pinned_created_idx
  on public.guestbook_comments (is_pinned desc, created_at desc);

-- 2. Contact Messages Table (write-only from public frontend; private to owner)
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  sender_name text not null,
  sender_email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'contact_messages_sender_name_len_chk'
      and conrelid = 'public.contact_messages'::regclass
  ) then
    alter table public.contact_messages
      add constraint contact_messages_sender_name_len_chk
      check (char_length(btrim(sender_name)) between 1 and 60);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'contact_messages_sender_email_chk'
      and conrelid = 'public.contact_messages'::regclass
  ) then
    alter table public.contact_messages
      add constraint contact_messages_sender_email_chk
      check (
        char_length(btrim(sender_email)) between 3 and 254
        and position('@' in sender_email) > 1
      );
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'contact_messages_message_len_chk'
      and conrelid = 'public.contact_messages'::regclass
  ) then
    alter table public.contact_messages
      add constraint contact_messages_message_len_chk
      check (char_length(btrim(message)) between 1 and 1000);
  end if;
end $$;

-- 3. Explicit Least-Privilege Data API Grants
grant usage on schema public to anon, authenticated;

grant select, insert on public.guestbook_comments to anon, authenticated;
grant usage, select on sequence public.guestbook_comments_id_seq to anon, authenticated;

grant insert on public.contact_messages to anon, authenticated;
grant usage, select on sequence public.contact_messages_id_seq to anon, authenticated;

-- 4. Row-Level Security (RLS)
alter table public.guestbook_comments enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "guestbook_comments_public_read" on public.guestbook_comments;
create policy "guestbook_comments_public_read"
  on public.guestbook_comments
  for select
  to anon, authenticated
  using (true);

drop policy if exists "guestbook_comments_public_insert" on public.guestbook_comments;
create policy "guestbook_comments_public_insert"
  on public.guestbook_comments
  for insert
  to anon, authenticated
  with check (
    is_pinned = false
    and char_length(btrim(author_name)) between 1 and 40
    and char_length(btrim(body)) between 1 and 320
  );

drop policy if exists "contact_messages_public_insert" on public.contact_messages;
create policy "contact_messages_public_insert"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    char_length(btrim(sender_name)) between 1 and 60
    and char_length(btrim(sender_email)) between 3 and 254
    and char_length(btrim(message)) between 1 and 1000
  );

-- 5. Storage Bucket for Optional Guestbook Avatars (<= 5 MB)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'comment-avatars',
  'comment-avatars',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "comment_avatars_public_read" on storage.objects;
create policy "comment_avatars_public_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'comment-avatars');

drop policy if exists "comment_avatars_public_upload" on storage.objects;
create policy "comment_avatars_public_upload"
  on storage.objects
  for insert
  to anon, authenticated
  with check (
    bucket_id = 'comment-avatars'
    and (storage.foldername(name))[1] = 'public'
  );

-- 6. Seed Pinned Author Welcome Comment (Idempotent)
insert into public.guestbook_comments (author_name, body, is_pinned)
select
  'Sokun En',
  'Welcome to my redesigned portfolio! Feel free to leave a comment or connect with me via Telegram.',
  true
where not exists (
  select 1 from public.guestbook_comments where is_pinned = true
);
``