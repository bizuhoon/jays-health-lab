-- Jay's Health Lab Phase 3 RLS policy draft
-- Target: Supabase Postgres. Apply after data/member-schema.sql.
-- Identity invariant: public.members.id must equal auth.users.id for signed-in accounts.

alter table members enable row level security;
alter table member_goals enable row level security;
alter table custom_foods enable row level security;
alter table nutrition_logs enable row level security;
alter table training_sessions enable row level security;
alter table training_sets enable row level security;
alter table saved_content enable row level security;
alter table profile_imports enable row level security;
alter table foods enable row level security;
alter table knowledge_categories enable row level security;
alter table knowledge_content enable row level security;

create policy "members can read own profile"
  on members for select
  using (id = auth.uid());

create policy "members can insert own profile"
  on members for insert
  with check (id = auth.uid());

create policy "members can update own profile"
  on members for update
  using (id = auth.uid())
  with check (id = auth.uid());

create policy "members can read own goals"
  on member_goals for select
  using (member_id = auth.uid());

create policy "members can upsert own goals"
  on member_goals for insert
  with check (member_id = auth.uid());

create policy "members can update own goals"
  on member_goals for update
  using (member_id = auth.uid())
  with check (member_id = auth.uid());

create policy "members can manage own custom foods"
  on custom_foods for all
  using (member_id = auth.uid())
  with check (member_id = auth.uid());

create policy "members can manage own nutrition logs"
  on nutrition_logs for all
  using (member_id = auth.uid())
  with check (member_id = auth.uid());

create policy "members can manage own training sessions"
  on training_sessions for all
  using (member_id = auth.uid())
  with check (member_id = auth.uid());

create policy "members can read own training sets"
  on training_sets for select
  using (
    exists (
      select 1
      from training_sessions
      where training_sessions.id = training_sets.session_id
        and training_sessions.member_id = auth.uid()
    )
  );

create policy "members can insert own training sets"
  on training_sets for insert
  with check (
    exists (
      select 1
      from training_sessions
      where training_sessions.id = training_sets.session_id
        and training_sessions.member_id = auth.uid()
    )
  );

create policy "members can update own training sets"
  on training_sets for update
  using (
    exists (
      select 1
      from training_sessions
      where training_sessions.id = training_sets.session_id
        and training_sessions.member_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from training_sessions
      where training_sessions.id = training_sets.session_id
        and training_sessions.member_id = auth.uid()
    )
  );

create policy "members can delete own training sets"
  on training_sets for delete
  using (
    exists (
      select 1
      from training_sessions
      where training_sessions.id = training_sets.session_id
        and training_sessions.member_id = auth.uid()
    )
  );

create policy "members can manage own saved content"
  on saved_content for all
  using (member_id = auth.uid())
  with check (member_id = auth.uid());

create policy "members can read own profile imports"
  on profile_imports for select
  using (member_id = auth.uid());

create policy "members can read seed foods"
  on foods for select
  to authenticated
  using (true);

create policy "members can read knowledge categories"
  on knowledge_categories for select
  to authenticated
  using (true);

create policy "members can read knowledge content"
  on knowledge_content for select
  to authenticated
  using (true);

-- Write access to foods, knowledge categories, knowledge content, and profile_imports
-- should stay server-only through Supabase service role or controlled migrations.
