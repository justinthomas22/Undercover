create table if not exists public.custom_word_pairs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  white_word text not null check (char_length(btrim(white_word)) between 1 and 60),
  black_word text not null check (char_length(btrim(black_word)) between 1 and 60),
  category text not null default 'Mes mots' check (char_length(btrim(category)) between 1 and 32),
  note text not null default 'Paire personnalisée.' check (char_length(note) <= 180),
  created_at timestamptz not null default now(),
  constraint custom_word_pairs_distinct_words
    check (lower(btrim(white_word)) <> lower(btrim(black_word)))
);

create index if not exists custom_word_pairs_user_created_idx
  on public.custom_word_pairs (user_id, created_at desc);

alter table public.custom_word_pairs enable row level security;

drop policy if exists "Users can read their own word pairs" on public.custom_word_pairs;
create policy "Users can read their own word pairs"
  on public.custom_word_pairs for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can add their own word pairs" on public.custom_word_pairs;
create policy "Users can add their own word pairs"
  on public.custom_word_pairs for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own word pairs" on public.custom_word_pairs;
create policy "Users can update their own word pairs"
  on public.custom_word_pairs for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own word pairs" on public.custom_word_pairs;
create policy "Users can delete their own word pairs"
  on public.custom_word_pairs for delete to authenticated
  using ((select auth.uid()) = user_id);

revoke all on public.custom_word_pairs from public, anon;
grant select, insert, update, delete on public.custom_word_pairs to authenticated;
