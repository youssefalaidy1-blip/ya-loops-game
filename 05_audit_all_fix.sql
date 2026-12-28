-- حضوري — إصلاح شامل (05) — شغّله مرة واحدة في Supabase SQL Editor قبل نشر الـ zip.
-- Idempotent: آمن يتشغّل تاني.
--
-- التشخيص (ليه «حدث خطأ» في كل حاجة):
-- العميل المنشور بينادي RPCs بتوقيعات أحدث من اللي في قاعدة البيانات
-- (اللي اتبنت من 01_schema.sql): claim_student(p_student_code,p_name)،
-- bind_device(p_device_id,p_user_agent)، create_session(p_title,p_subject,...)،
-- rotate_code/end_session(p_session_id)، check_in(p_session_id,...)،
-- manual_mark/delete_attendance(p_session_id,p_roster_id)،
-- save_settings/save_schedule/update_roster/edit_attendance/update_staff/
-- delete_staff/write_audit — ودول مكانوش موجودين أصلًا (03 ما اتشغّلش كامل)،
-- فكل نداء كان بيقع PGRST202 وبيظهر «حدث خطأ» العامة. كمان جداول
-- sessions/attendance/audit/settings ناقصها أعمدة العميل بيقراها
-- (subject/status/starts_at/session_id/actor_id/details/code_window_seconds).
-- الملف ده بيضيف الأعمدة وبيعرّف كل التوقيعات اللي العميل بيناديها،
-- وبيقفل الكتابة المباشرة على الجداول (الكتابة RPC بس) وبيمنع قراءة
-- profiles.email من العميل. ما بيرقّيش حد لسوبر أدمن وما بيغيّرش التسلسل:
-- super_admin > dean/wakeel > doctor/ta > student، وموبايل واحد = حساب طالب واحد.
begin;

-- 0) أعمدة ناقصة العميل بيقراها/بيكتبها -----------------------------------
alter table public.profiles
  add column if not exists full_name text,
  add column if not exists is_active boolean not null default true,
  add column if not exists stage int;
alter table public.roster add column if not exists student_code text;
alter table public.devices add column if not exists user_agent text;
alter table public.sessions
  add column if not exists subject text default '',
  add column if not exists status text default 'open',
  add column if not exists starts_at timestamptz default now(),
  add column if not exists ends_at timestamptz,
  add column if not exists created_by uuid,
  add column if not exists radius_m int,
  add column if not exists code_window_seconds int default 30;
alter table public.session_secrets
  add column if not exists session_id text,
  add column if not exists code_window_seconds int;
alter table public.attendance
  add column if not exists session_id text,
  add column if not exists status text default 'present',
  add column if not exists note text default '';
alter table public.schedule add column if not exists updated_at timestamptz default now();
alter table public.audit
  add column if not exists actor_id uuid,
  add column if not exists entity text,
  add column if not exists entity_id text,
  add column if not exists details jsonb not null default '{}'::jsonb,
  add column if not exists created_at timestamptz default now();
alter table public.settings
  add column if not exists radius int,
  add column if not exists code_window_seconds int;

-- Backfill من الأعمدة القديمة
update public.sessions set
  subject = coalesce(nullif(subject,''), kind),
  status = case when active then 'open' else 'closed' end,
  starts_at = coalesce(starts_at, started_at, now()),
  ends_at = coalesce(ends_at, ended_at),
  created_by = coalesce(created_by, owner_uid),
  radius_m = coalesce(radius_m, radius),
  code_window_seconds = coalesce(code_window_seconds, 30);
update public.session_secrets set
  session_id = coalesce(session_id, sid),
  code_window_seconds = coalesce(code_window_seconds, period_sec, 30);
update public.attendance set session_id = coalesce(session_id, sid);
update public.audit set actor_id = coalesce(actor_id, by_uid),
  created_at = coalesce(created_at, at, now());
update public.settings set radius = coalesce(radius, default_radius, 50),
  code_window_seconds = coalesce(code_window_seconds, period, 30);
update public.roster set student_code = coalesce(student_code, code);
insert into public.settings(id) values (1) on conflict do nothing;
insert into public.stats(stage) values (1),(2),(3),(4) on conflict do nothing;

-- مزامنة sid/session_id في الحضور (العميل بيفلتر realtime بـ session_id)
create or replace function public.att_sync_sid() returns trigger
language plpgsql as $$
begin
  new.session_id := coalesce(new.session_id, new.sid);
  new.sid := coalesce(new.sid, new.session_id);
  return new;
end $$;
drop trigger if exists att_sync_sid_trg on public.attendance;
create trigger att_sync_sid_trg before insert or update on public.attendance
  for each row execute function public.att_sync_sid();
alter table public.attendance replica identity full;

-- 1) Helpers (نفس 01، مضمونة الوجود) ---------------------------------------
create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as
$$ select role from public.profiles where id = auth.uid() and active $$;
create or replace function public.is_super() returns boolean
language sql stable as $$ select public.my_role() in ('super_admin','admin') $$;
create or replace function public.is_mgr() returns boolean
language sql stable as $$ select public.my_role() in ('super_admin','admin','dean','wakeel') $$;
create or replace function public.is_staff() returns boolean
language sql stable as $$ select public.my_role() in ('super_admin','admin','dean','wakeel','doctor','ta') $$;
create or replace function public.can_stage(s int) returns boolean
language sql stable security definer set search_path = public as
$$ select public.is_mgr() or exists(
     select 1 from public.profiles where id = auth.uid() and active and s = any(stages)) $$;
create or replace function public.gen_code() returns text
language sql volatile as
$$ select lpad((floor(random()*900000)+100000)::int::text,6,'0') $$;

-- تطبيع الاسم العربي للمطابقة (أ/إ/آ→ا، ى→ي، ة→ه، ؤ→و، ئ→ي، عبد X→عبدX)
create or replace function public.norm_name(p text) returns text
language sql immutable as $$
  select regexp_replace(
           regexp_replace(
             translate(regexp_replace(coalesce(p,''),'[ً-ٰٟـ]','','g'),
                       'أإآٱىةؤئ','اااايهوي'),
             '\s+',' ','g'),
           '(^| )عبد (?=\S)','\1عبد','g')
$$;

-- 2) RLS + Grants: قراءة بس من العميل، كتابة RPC بس، الإيميل مقفول --------
alter table public.profiles enable row level security;
alter table public.roster enable row level security;
alter table public.devices enable row level security;
alter table public.sessions enable row level security;
alter table public.session_secrets enable row level security;
alter table public.attendance enable row level security;
alter table public.schedule enable row level security;
alter table public.audit enable row level security;
alter table public.settings enable row level security;
alter table public.stats enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='settings' and policyname='settings_read_all') then
    create policy settings_read_all on public.settings for select to anon, authenticated using (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='profiles' and policyname='profiles_read_self_mgr') then
    create policy profiles_read_self_mgr on public.profiles for select to authenticated
      using (id = auth.uid() or public.is_mgr() or public.is_staff());
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='roster' and policyname='roster_read_stage') then
    create policy roster_read_stage on public.roster for select to authenticated
      using (uid = auth.uid() or public.can_stage(stage)
        or exists(select 1 from public.profiles p join public.roster mine on mine.rid = p.roster_id
                  where p.id = auth.uid() and mine.stage = roster.stage));
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='sessions' and policyname='sessions_read_stage') then
    create policy sessions_read_stage on public.sessions for select to authenticated
      using (public.can_stage(stage)
        or exists(select 1 from public.profiles p join public.roster mine on mine.rid = p.roster_id
                  where p.id = auth.uid() and mine.stage = sessions.stage));
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='session_secrets' and policyname='secrets_read_owner') then
    create policy secrets_read_owner on public.session_secrets for select to authenticated
      using (owner_uid = auth.uid() or public.is_mgr());
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='attendance' and policyname='att_read_stage') then
    create policy att_read_stage on public.attendance for select to authenticated
      using (uid = auth.uid() or public.can_stage(stage));
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='schedule' and policyname='sched_read_stage') then
    create policy sched_read_stage on public.schedule for select to authenticated
      using (public.can_stage(stage)
        or exists(select 1 from public.profiles p join public.roster mine on mine.rid = p.roster_id
                  where p.id = auth.uid() and mine.stage = schedule.stage));
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='audit' and policyname='audit_read_mgr') then
    create policy audit_read_mgr on public.audit for select to authenticated using (public.is_mgr());
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='stats' and policyname='stats_read_all') then
    create policy stats_read_all on public.stats for select to authenticated using (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='devices' and policyname='devices_read_self_mgr') then
    create policy devices_read_self_mgr on public.devices for select to authenticated
      using (uid = auth.uid() or public.is_mgr());
  end if;
end $$;

revoke insert, update, delete on public.profiles, public.roster, public.devices,
  public.sessions, public.session_secrets, public.attendance, public.schedule,
  public.audit, public.settings, public.stats from anon, authenticated;
revoke all on public.profiles from anon;
revoke select on public.profiles from authenticated;
grant select (id, username, name, full_name, role, stages, subjects, active,
              is_active, roster_id, student_code, device_id, stage, created_at)
  on public.profiles to authenticated;
grant select on public.roster, public.devices, public.sessions,
  public.session_secrets, public.attendance, public.schedule, public.audit,
  public.stats to authenticated;
grant select on public.settings to anon, authenticated;

-- 3) RPCs بتوقيعات العميل بالظبط -------------------------------------------
create or replace function public.username_taken(p_username text) returns boolean
language sql stable security definer set search_path = public as
$$ select exists(select 1 from public.profiles
                  where lower(username) = lower(trim(p_username))) $$;

-- إنشاء/إكمال حساب الطالب: مطابقة الاسم مع الكشف بالتطبيع، مش حرفيًا
create or replace function public.claim_student(p_student_code text, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r public.roster; v_code text; v_email text; v_n int;
begin
  if auth.uid() is null then raise exception 'errNoAccess'; end if;
  if exists(select 1 from public.profiles where id = auth.uid()) then
    raise exception 'already_claimed';
  end if;
  select count(*) into v_n from public.roster
   where public.norm_name(name) = public.norm_name(p_name);
  if v_n = 0 then raise exception 'errNotInList'; end if;
  if v_n > 1 then
    -- نفس الاسم في أكتر من فرقة/كشف: خد اللي لسه ما اتسجلش لو واحد بس
    select count(*) into v_n from public.roster
     where public.norm_name(name) = public.norm_name(p_name) and uid is null;
    if v_n <> 1 then raise exception 'errNameTaken'; end if;
  end if;
  select * into r from public.roster
   where public.norm_name(name) = public.norm_name(p_name)
     and (v_n = 1 or true)
   order by (uid is not null), stage limit 1 for update;
  if r.uid is not null then raise exception 'errNameTaken'; end if;
  v_code := nullif(trim(coalesce(p_student_code,'')),'');
  if v_code is null or exists(select 1 from public.roster where code = v_code and rid <> r.rid) then
    loop
      v_code := public.gen_code();
      exit when not exists(select 1 from public.roster where code = v_code);
    end loop;
  end if;
  select email into v_email from auth.users where id = auth.uid();
  update public.roster set uid = auth.uid(), code = v_code,
         student_code = v_code, claimed_at = now()
   where rid = r.rid;
  insert into public.profiles(id, username, email, name, full_name, role,
                               roster_id, student_code, stage, active, is_active)
  values (auth.uid(), null, v_email, r.name, r.name, 'student',
          r.rid, v_code, r.stage, true, true);
  return jsonb_build_object('roster_id', r.rid, 'code', v_code,
                            'name', r.name, 'stage', r.stage);
end $$;

create or replace function public.set_my_student_identity(p_username text, p_stage int)
returns void language plpgsql security definer set search_path = public as $$
declare v_profile public.profiles; v_roster_stage int;
begin
  if auth.uid() is null then raise exception 'errNoAccess'; end if;
  if lower(trim(p_username)) !~ '^[a-z0-9._]{3,24}$' then raise exception 'errUserFmt'; end if;
  if p_stage is not null and (p_stage < 1 or p_stage > 4) then raise exception 'errNoAccess'; end if;
  select * into v_profile from public.profiles where id = auth.uid();
  if not found then raise exception 'errNoAccess'; end if;
  if exists(select 1 from public.profiles
             where lower(username) = lower(trim(p_username)) and id <> auth.uid()) then
    raise exception 'errUserTaken';
  end if;
  if v_profile.role in ('super_admin','admin','dean','wakeel','doctor','ta') then
    update public.profiles set username = lower(trim(p_username)) where id = auth.uid();
    return;
  end if;
  if v_profile.roster_id is not null then
    select stage into v_roster_stage from public.roster where rid = v_profile.roster_id;
  end if;
  update public.profiles
     set username = lower(trim(p_username)),
         stage = coalesce(v_roster_stage, p_stage, stage)
   where id = auth.uid();
  if v_profile.roster_id is not null then
    update public.roster set username = lower(trim(p_username)),
           uid = coalesce(uid, auth.uid())
     where rid = v_profile.roster_id and (uid is null or uid = auth.uid());
  end if;
end $$;

create or replace function public.bind_device(p_device_id text, p_user_agent text default null)
returns void language plpgsql security definer set search_path = public as $$
declare p public.profiles;
begin
  select * into p from public.profiles where id = auth.uid();
  if not found then raise exception 'errNoAccess'; end if;
  if p.role in ('super_admin','admin','dean','wakeel','doctor','ta') then return; end if;
  if p.roster_id is null then return; end if;
  if p.device_id is not null and p.device_id <> p_device_id then
    raise exception 'errOtherDevice';
  end if;
  if exists(select 1 from public.devices where device_id = p_device_id and uid <> auth.uid()) then
    raise exception 'errDeviceUsed';
  end if;
  insert into public.devices(device_id, uid, roster_id, name, stage, user_agent)
  values (p_device_id, auth.uid(), p.roster_id, p.name, p.stage, left(p_user_agent,300))
  on conflict (device_id) do update set user_agent = excluded.user_agent
    where public.devices.uid = auth.uid();
  update public.profiles set device_id = p_device_id where id = auth.uid();
end $$;

create or replace function public.unbind_device(p_uid uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_mgr() then raise exception 'errNoAccess'; end if;
  delete from public.devices where uid = p_uid;
  update public.profiles set device_id = null where id = p_uid;
end $$;

-- رفع الأسامي: dedupe جوه الـ payload، تحديث اللي موجود (مش حذف)، إدخال الجديد
create or replace function public.import_roster(p_rows jsonb) returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not public.is_mgr() then raise exception 'errNoAccess'; end if;
  insert into public.roster(rid, key, name, stage, section, seq, level, student_code)
  select distinct on (x.rid) x.rid, x.key, trim(x.name), x.stage,
         coalesce(x.section,0), coalesce(x.seq,0), coalesce(x.level,0),
         coalesce(nullif(x.student_code,''), x.rid)
  from jsonb_to_recordset(p_rows) as x(rid text, key text, name text, stage int,
                                       section int, seq int, level int, student_code text)
  where x.rid is not null and trim(coalesce(x.name,'')) <> '' and x.stage between 1 and 4
  order by x.rid
  on conflict (rid) do update set
    name = case when public.roster.uid is null then excluded.name else public.roster.name end,
    section = excluded.section, seq = excluded.seq, level = excluded.level,
    student_code = coalesce(public.roster.student_code, excluded.student_code);
  get diagnostics n = row_count; return n;
end $$;

create or replace function public.update_roster(p_rid text, p jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_mgr() then raise exception 'errNoAccess'; end if;
  update public.roster set
    name = coalesce(nullif(trim(p->>'name'),''), name),
    section = coalesce((p->>'section')::int, section)
  where rid = p_rid;
  if not found then raise exception 'errNotInList'; end if;
end $$;

create or replace function public.delete_roster(p_rid text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_mgr() then raise exception 'errNoAccess'; end if;
  if exists(select 1 from public.roster where rid = p_rid and uid is not null) then
    raise exception 'errNameTaken';
  end if;
  delete from public.roster where rid = p_rid;
end $$;

create or replace function public.save_settings(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_super() then raise exception 'errNoAccess'; end if;
  insert into public.settings(id) values (1) on conflict do nothing;
  update public.settings set
    app_name = coalesce(nullif(p->>'appName',''), app_name, 'حضوري'),
    default_radius = least(greatest(coalesce((p->>'defaultRadius')::int, default_radius, 50),10),1000),
    radius = least(greatest(coalesce((p->>'defaultRadius')::int, radius, 50),10),1000),
    period = least(greatest(coalesce((p->>'period')::int, period, 30),10),120),
    code_window_seconds = least(greatest(coalesce((p->>'period')::int, code_window_seconds, 30),10),120),
    name_parts = least(greatest(coalesce((p->>'nameParts')::int, name_parts, 4),2),6),
    faculty = coalesce(p->>'faculty', faculty, ''),
    university = coalesce(p->>'university', university, ''),
    logo_url = coalesce(p->>'logoUrl', logo_url, '')
  where id = 1;
end $$;

create or replace function public.save_schedule(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare v_stage int := (p->'data'->>'stage')::int;
begin
  if not public.is_staff() or not public.can_stage(v_stage) then
    raise exception 'errNoAccess';
  end if;
  insert into public.schedule(id, stage, owner_uid, owner_name, rows, updated_at)
  values (p->>'id', v_stage, auth.uid(), coalesce(p->'data'->>'ownerName',''),
          coalesce(p->'data'->'rows','[]'::jsonb), now())
  on conflict (id) do update set rows = excluded.rows, updated_at = now(),
    owner_name = excluded.owner_name
  where public.schedule.owner_uid = auth.uid() or public.is_mgr();
end $$;

create or replace function public.create_session(p_title text, p_subject text, p_stage int,
  p_lat double precision, p_lng double precision, p_radius_m int, p_code_window_seconds int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_sid text; v_code text; v_name text; v_kind text;
begin
  if not public.is_staff() or not public.can_stage(p_stage) then
    raise exception 'errNoAccess';
  end if;
  v_kind := case when p_subject = 'sec' then 'sec' else 'lec' end;
  select name into v_name from public.profiles where id = auth.uid();
  loop
    v_sid := (10000 + floor(random()*90000))::int::text;
    exit when not exists(select 1 from public.sessions where sid = v_sid);
  end loop;
  v_code := public.gen_code();
  insert into public.sessions(sid, title, stage, kind, subject, status, owner_uid,
    created_by, owner_name, active, radius, radius_m, started_at, starts_at,
    code_window_seconds)
  values (v_sid, p_title, p_stage, v_kind, v_kind, 'open', auth.uid(), auth.uid(),
    coalesce(v_name,''), true,
    least(greatest(coalesce(p_radius_m,50),10),1000),
    least(greatest(coalesce(p_radius_m,50),10),1000), now(), now(),
    least(greatest(coalesce(p_code_window_seconds,30),10),120));
  insert into public.session_secrets(sid, session_id, owner_uid, stage, kind, code,
    lat, lon, radius, period_sec, code_window_seconds, active)
  values (v_sid, v_sid, auth.uid(), p_stage, v_kind, v_code, p_lat, p_lng,
    least(greatest(coalesce(p_radius_m,50),10),1000),
    least(greatest(coalesce(p_code_window_seconds,30),10),120),
    least(greatest(coalesce(p_code_window_seconds,30),10),120), true);
  insert into public.stats(stage, lectures, sections)
  values (p_stage, (v_kind='lec')::int, (v_kind='sec')::int)
  on conflict (stage) do update set
    lectures = public.stats.lectures + (v_kind='lec')::int,
    sections = public.stats.sections + (v_kind='sec')::int;
  return jsonb_build_object('session_id', v_sid, 'sid', v_sid, 'code', v_code,
    'code_expires_at', now() + make_interval(secs =>
      least(greatest(coalesce(p_code_window_seconds,30),10),120)));
end $$;

create or replace function public.rotate_code(p_session_id text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_new text; v_period int;
begin
  if not exists(select 1 from public.session_secrets
                where sid = p_session_id and active
                  and (owner_uid = auth.uid() or public.is_mgr())) then
    raise exception 'errNoAccess';
  end if;
  v_new := public.gen_code();
  update public.session_secrets set prev = code, code = v_new, code_at = now()
   where sid = p_session_id
   returning coalesce(code_window_seconds, period_sec, 30) into v_period;
  return jsonb_build_object('code', v_new, 'new_code', v_new,
    'code_expires_at', now() + make_interval(secs => v_period));
end $$;

create or replace function public.end_session(p_session_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists(select 1 from public.sessions
                where sid = p_session_id
                  and (owner_uid = auth.uid() or public.is_mgr())) then
    raise exception 'errNoAccess';
  end if;
  update public.sessions set active = false, status = 'closed',
         ended_at = now(), ends_at = now() where sid = p_session_id;
  update public.session_secrets set active = false where sid = p_session_id;
end $$;

create or replace function public.update_secret(p_sid text, p jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists(select 1 from public.session_secrets
                where sid = p_sid and (owner_uid = auth.uid() or public.is_mgr())) then
    raise exception 'errNoAccess';
  end if;
  update public.session_secrets set
    lat = coalesce((p->>'lat')::double precision, lat),
    lon = coalesce((p->>'lon')::double precision, lon),
    radius = least(greatest(coalesce((p->>'radius')::int, radius),10),1000)
  where sid = p_sid;
  update public.sessions set
    radius = least(greatest(coalesce((p->>'radius')::int, radius),10),1000),
    radius_m = least(greatest(coalesce((p->>'radius')::int, radius_m),10),1000)
  where sid = p_sid;
end $$;

create or replace function public.check_in(p_session_id text, p_code text,
  p_device_id text, p_lat double precision, p_lng double precision)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.sessions; sec public.session_secrets; p public.profiles; d double precision;
begin
  select * into p from public.profiles
   where id = auth.uid() and role = 'student' and active;
  if not found then raise exception 'errNoAccess'; end if;
  if p.device_id is not null and p_device_id is not null and p.device_id <> p_device_id then
    raise exception 'errOtherDevice';
  end if;
  select * into s from public.sessions where sid = p_session_id and active;
  if not found then raise exception 'failEnded'; end if;
  select * into sec from public.session_secrets where sid = p_session_id and active;
  if not found then raise exception 'failEnded'; end if;
  if not ((p_code = sec.code) or (p_code = sec.prev and sec.prev <> ''
        and now() < sec.code_at + make_interval(secs => coalesce(sec.code_window_seconds, sec.period_sec, 30))))
     or now() > sec.code_at + make_interval(secs => coalesce(sec.code_window_seconds, sec.period_sec, 30)*2)
    then raise exception 'failCode'; end if;
  d := 6371000*2*asin(sqrt(
    sin(radians(p_lat-sec.lat)/2)^2 +
    cos(radians(sec.lat))*cos(radians(p_lat))*sin(radians(p_lng-sec.lon)/2)^2));
  if d > sec.radius then raise exception 'failFar'; end if;
  insert into public.attendance(sid, session_id, roster_id, uid, name, stage, code,
    lat, lon, device_id, method, status)
  values (p_session_id, p_session_id, p.roster_id, auth.uid(), p.name, s.stage,
    p_code, p_lat, p_lng, p_device_id, 'scan', 'present')
  on conflict (sid, roster_id) do nothing;
  if not found then raise exception 'already_present'; end if;
  update public.roster set last_sid = p_session_id,
    c_lec = c_lec + (s.kind='lec')::int, c_sec = c_sec + (s.kind='sec')::int
   where rid = p.roster_id;
  return jsonb_build_object('ok', true, 'sid', p_session_id, 'title', s.title);
end $$;

create or replace function public.manual_mark(p_session_id text, p_roster_id text)
returns void language plpgsql security definer set search_path = public as $$
declare s public.sessions; r public.roster; v_name text;
begin
  select * into s from public.sessions where sid = p_session_id;
  if not found or not public.can_stage(s.stage) then raise exception 'errNoAccess'; end if;
  select * into r from public.roster where rid = p_roster_id;
  if not found then raise exception 'errNotInList'; end if;
  select name into v_name from public.profiles where id = auth.uid();
  insert into public.attendance(sid, session_id, roster_id, uid, name, stage,
    method, status, by_uid, by_name)
  values (p_session_id, p_session_id, p_roster_id, r.uid, r.name, s.stage,
    'manual', 'present', auth.uid(), coalesce(v_name,''))
  on conflict (sid, roster_id) do nothing;
  if found then
    update public.roster set last_sid = p_session_id,
      c_lec = c_lec + (s.kind='lec')::int, c_sec = c_sec + (s.kind='sec')::int
     where rid = p_roster_id;
  end if;
end $$;

create or replace function public.delete_attendance(p_session_id text, p_roster_id text)
returns void language plpgsql security definer set search_path = public as $$
declare s public.sessions; v_method text;
begin
  if not public.is_mgr() then raise exception 'errNoAccess'; end if;
  select * into s from public.sessions where sid = p_session_id;
  select method into v_method from public.attendance
   where sid = p_session_id and roster_id = p_roster_id;
  delete from public.attendance where sid = p_session_id and roster_id = p_roster_id;
  if found and s.sid is not null then
    update public.roster set
      c_lec = greatest(c_lec - (s.kind='lec')::int, 0),
      c_sec = greatest(c_sec - (s.kind='sec')::int, 0)
     where rid = p_roster_id;
  end if;
end $$;

create or replace function public.edit_attendance(p_sid text, p_roster_id text, p jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_mgr() then raise exception 'errNoAccess'; end if;
  update public.attendance set
    note = left(coalesce(p->>'note', note), 500),
    created_at = coalesce((p->>'created_at')::timestamptz, created_at),
    method = coalesce(nullif(p->>'method',''), method),
    by_uid = coalesce((p->>'by_uid')::uuid, by_uid),
    by_name = coalesce(p->>'by_name', by_name)
  where sid = p_sid and roster_id = p_roster_id;
  if not found then raise exception 'errNotInList'; end if;
end $$;

create or replace function public.update_staff(p_uid uuid, p jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_super() then raise exception 'errNoAccess'; end if;
  if p_uid = auth.uid() then raise exception 'errNoAccess'; end if;
  if exists(select 1 from public.profiles
             where id = p_uid and role in ('super_admin','admin')) then
    raise exception 'errNoAccess';
  end if;
  update public.profiles set
    subjects = coalesce(p->>'subjects', subjects),
    active = coalesce((p->>'active')::boolean, active),
    is_active = coalesce((p->>'active')::boolean, is_active)
  where id = p_uid and role in ('dean','wakeel','doctor','ta');
  if not found then raise exception 'errNoAccess'; end if;
end $$;

create or replace function public.delete_staff(p_uid uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_super() or p_uid = auth.uid() then raise exception 'errNoAccess'; end if;
  delete from public.profiles
   where id = p_uid and role in ('dean','wakeel','doctor','ta');
end $$;

create or replace function public.write_audit(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare v_name text;
begin
  if not public.is_staff() then raise exception 'errNoAccess'; end if;
  select name into v_name from public.profiles where id = auth.uid();
  insert into public.audit(by_uid, actor_id, by_name, action, sid, student_id,
    name, entity, entity_id, details, at, created_at)
  values (auth.uid(), auth.uid(), coalesce(v_name,''),
    left(coalesce(p->>'action',''),100),
    nullif(p->'details'->>'sid',''), nullif(p->'details'->>'student_id',''),
    p->'details'->>'name',
    left(coalesce(p->>'entity','app'),50),
    left(coalesce(p->>'entity_id',''),100),
    coalesce(p->'details','{}'::jsonb) || jsonb_build_object('by_name', coalesce(v_name,'')),
    now(), now());
end $$;

-- Grants: anon للفحص بس، الباقي authenticated
revoke all on function public.username_taken(text) from public;
grant execute on function public.username_taken(text) to anon, authenticated;
revoke all on function
  public.claim_student(text,text),
  public.set_my_student_identity(text,int),
  public.bind_device(text,text),
  public.unbind_device(uuid),
  public.import_roster(jsonb),
  public.update_roster(text,jsonb),
  public.delete_roster(text),
  public.save_settings(jsonb),
  public.save_schedule(jsonb),
  public.create_session(text,text,int,double precision,double precision,int,int),
  public.rotate_code(text),
  public.end_session(text),
  public.update_secret(text,jsonb),
  public.check_in(text,text,text,double precision,double precision),
  public.manual_mark(text,text),
  public.delete_attendance(text,text),
  public.edit_attendance(text,text,jsonb),
  public.update_staff(uuid,jsonb),
  public.delete_staff(uuid),
  public.write_audit(jsonb)
from public, anon;
grant execute on function
  public.claim_student(text,text),
  public.set_my_student_identity(text,int),
  public.bind_device(text,text),
  public.unbind_device(uuid),
  public.import_roster(jsonb),
  public.update_roster(text,jsonb),
  public.delete_roster(text),
  public.save_settings(jsonb),
  public.save_schedule(jsonb),
  public.create_session(text,text,int,double precision,double precision,int,int),
  public.rotate_code(text),
  public.end_session(text),
  public.update_secret(text,jsonb),
  public.check_in(text,text,text,double precision,double precision),
  public.manual_mark(text,text),
  public.delete_attendance(text,text),
  public.edit_attendance(text,text,jsonb),
  public.update_staff(uuid,jsonb),
  public.delete_staff(uuid),
  public.write_audit(jsonb)
to authenticated;

commit;

-- تحقق (قراءة فقط): لازم يطلع كل الـ RPCs دي + عدد الأسامي لكل فرقة
select proname, pg_get_function_identity_arguments(oid) as args
  from pg_proc where pronamespace = 'public'::regnamespace
   and proname in ('claim_student','set_my_student_identity','bind_device',
     'unbind_device','import_roster','update_roster','delete_roster',
     'save_settings','save_schedule','create_session','rotate_code',
     'end_session','update_secret','check_in','manual_mark',
     'delete_attendance','edit_attendance','update_staff','delete_staff',
     'write_audit','username_taken')
 order by proname, args;
select stage, count(*) as roster_names from public.roster group by stage order by stage;
select role, count(*) as profiles from public.profiles group by role order by role;
