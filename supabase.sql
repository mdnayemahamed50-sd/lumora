-- Supabase > SQL Editor এ এটা Run করুন
create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  thumbnail text,
  created_at timestamptz default now()
);

alter table public.videos enable row level security;

-- সবাই ভিডিও দেখতে পারবে
create policy "public read" on public.videos
  for select using (true);

-- শুধু লগইন করা অ্যাডমিন যোগ/এডিট/ডিলিট করতে পারবে
create policy "admin insert" on public.videos
  for insert to authenticated with check (true);
create policy "admin update" on public.videos
  for update to authenticated using (true);
create policy "admin delete" on public.videos
  for delete to authenticated using (true);
