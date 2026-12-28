-- حضوري — 08: تصليب أمان + سعة (طلبة كتير) — بعد 06 و07.
-- ترتيب النشر مهم: انشر عميل scale-fix.js الأول (متوافق مع القديم)،
-- وبعدين شغّل الملف ده، وبعدين اختبر. لو شغّلته قبل العميل الجديد،
-- العميل القديم اللي بيقرا select('*') من roster/attendance هيتكسر
-- لأن أعمدة حساسة (code/lat/lon/device_id) هتتقفل.
-- Idempotent قدر الإمكان. ما بيرقّيش حد وما بيغيّرش التسلسل:
-- super_admin > dean/wakeel > doctor/ta > student، موبايل واحد = طالب واحد.
--
-- اللي بيتصلّح هنا (ثغرات حقيقية في 06/07):
-- 1) list_roster كان بيرجع الصف كامل (uid + code) لأي طالب في نفس الفرقة.
--    دلوقتي حقول آمنة بس + نسخة بصفحات list_roster_page (حد 500).
-- 2) قراءة roster/attendance مباشرة كانت بتسرّب code وlat/lon/device_id.
--    دلوقتي grant على أعمدة آمنة بس.
-- 3) أي staff كان بيقرا كل profiles (بما فيها device_id/student_code).
--    دلوقتي: نفسه، أو مدير، أو staff بيقرا staff بس.
-- 4) check_in من غير حد لمحاولات تخمين الكود الـ6 أرقام. دلوقتي
--    10 محاولات فاشلة / 10 دقايق لكل طالب+جلسة وبعدها قفل مؤقت،
--    والفشل بيرجع json (مش exception) عشان تسجيل المحاولة ما يتلغيش
--    مع rollback المعاملة. العميل الجديد بيحوّله لخطأ زي ما هو.
-- 5) مفيش unique على الحضور: ضغطتين/طلبين متوازيين = صفين وعدّاد مضاعف.
--    دلوقتي تنضيف مكرر + unique index + إعادة حساب العدّادات.
-- 6) manual_mark كان بيكتفي بـ can_stage (من غير is_staff) وبيقبل طالب
--    من فرقة تانية في جلسة فرقة غيرها. الاتنين اتقفلوا.
-- 7) دوال قديمة بتوقيعات uuid لسه موجودة وقابلة للنداء: سحب execute
--    من أي دالة مش في القائمة البيضاء.
-- 8) حدود حجم/معدل على import_roster/create_session/write_audit/rotate.
-- 9) فهارس للاستعلامات الفعلية + سياسات بـ (select ...) عشان الدالة
--    تتحسب مرة واحدة مش لكل صف (مهم مع آلاف الصفوف).
begin;

-- 0) جدول محاولات خاص (مفيش وصول عميل له خالص) --------------------------
create table if not exists public.rate_events(
  id bigint generated always as identity primary key,
  bucket text not null,
  rkey text not null,
  at timestamptz not null default now());
alter table public.rate_events enable row level security;
revoke all on public.rate_events from public, anon, authenticated;
create index if not exists rate_events_bucket_key_at_idx
  on public.rate_events(bucket, rkey, at desc);

create or replace function public.rate_count(p_bucket text, p_key text, p_secs int)
returns int language sql stable security definer set search_path = public as
$$ select count(*)::int from public.rate_events
    where bucket = p_bucket and rkey = p_key
      and at > now() - make_interval(secs => p_secs) $$;
revoke all on function public.rate_count(text,text,int) from public, anon, authenticated;

-- كود الحضور من عشوائية تشفيرية (gen_random_uuid) مش random()
create or replace function public.gen_code() returns text
language sql volatile as
$$ select lpad(((abs(hashtextextended(gen_random_uuid()::text,42)) % 900000) + 100000)::text,6,'0') $$;
revoke all on function public.gen_code() from public, anon, authenticated;

-- 1) تنضيف مكرر الحضور + unique + إعادة حساب العدّادات -------------------
delete from public.attendance a using public.attendance b
 where coalesce(a.sid,a.session_id) = coalesce(b.sid,b.session_id)
   and a.roster_id = b.roster_id and a.ctid > b.ctid;
update public.roster r set
  c_lec = coalesce((select count(*) from public.attendance a
                     join public.sessions s on s.sid = coalesce(a.sid,a.session_id)
                    where a.roster_id = r.rid and s.kind = 'lec'),0),
  c_sec = coalesce((select count(*) from public.attendance a
                     join public.sessions s on s.sid = coalesce(a.sid,a.session_id)
                    where a.roster_id = r.rid and s.kind = 'sec'),0)
 where exists(select 1 from public.attendance a where a.roster_id = r.rid);

-- 2) فهارس السعة ----------------------------------------------------------
create unique index if not exists attendance_sid_roster_uidx
  on public.attendance((coalesce(sid,session_id)), roster_id);
create index if not exists attendance_session_idx
  on public.attendance(session_id, roster_id);
create index if not exists attendance_uid_idx on public.attendance(uid);
create index if not exists roster_stage_name_idx on public.roster(stage, name);
create index if not exists roster_uid_idx on public.roster(uid) where uid is not null;
create index if not exists roster_norm_name_idx
  on public.roster(public.norm_name(name));
create index if not exists profiles_username_lower_idx
  on public.profiles(lower(username)) where username is not null;
create index if not exists profiles_role_idx on public.profiles(role);
create index if not exists sessions_stage_status_idx
  on public.sessions(stage, status, starts_at desc);
create index if not exists sessions_owner_idx on public.sessions(owner_uid);
create index if not exists sessions_sid_idx on public.sessions(sid);
create index if not exists secrets_sid_idx on public.session_secrets(sid);
create index if not exists audit_created_idx on public.audit(created_at desc);
create index if not exists audit_actor_idx on public.audit(actor_id, created_at desc);
create index if not exists devices_uid_idx on public.devices(uid);
create index if not exists schedule_stage_idx on public.schedule(stage);
-- unique إضافية لو البيانات نضيفة (لو في مكرر، بتتخطى وبتظهر في التحقق)
do $$ begin
  begin
    create unique index if not exists roster_rid_uidx on public.roster(rid);
  exception when others then raise notice 'roster_rid_uidx skipped: %', sqlerrm; end;
  begin
    create unique index if not exists roster_uid_uidx
      on public.roster(uid) where uid is not null;
  exception when others then raise notice 'roster_uid_uidx skipped: %', sqlerrm; end;
  begin
    create unique index if not exists profiles_username_uidx
      on public.profiles(lower(username)) where username is not null;
  exception when others then raise notice 'profiles_username_uidx skipped: %', sqlerrm; end;
  begin
    create unique index if not exists devices_device_uidx
      on public.devices(device_id) where device_id is not null;
  exception when others then raise notice 'devices_device_uidx skipped: %', sqlerrm; end;
  begin
    create unique index if not exists sessions_sid_uidx on public.sessions(sid);
  exception when others then raise notice 'sessions_sid_uidx skipped: %', sqlerrm; end;
end $$;

-- 3) سياسات أضيق + initplan (تتحسب مرة مش لكل صف) ------------------------
drop policy if exists profiles_read_self_mgr on public.profiles;
create policy profiles_read_self_mgr on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_mgr())
         or ((select public.is_staff())
             and role in ('super_admin','admin','dean','wakeel','doctor','ta')));
drop policy if exists roster_read_stage on public.roster;
create policy roster_read_stage on public.roster for select to authenticated
  using (uid = (select auth.uid()) or (select public.can_stage(stage))
         or stage = (select public.my_roster_stage()));
drop policy if exists sessions_read_stage on public.sessions;
create policy sessions_read_stage on public.sessions for select to authenticated
  using ((select public.can_stage(stage))
         or stage = (select public.my_roster_stage()));
drop policy if exists sched_read_stage on public.schedule;
create policy sched_read_stage on public.schedule for select to authenticated
  using ((select public.can_stage(stage))
         or stage = (select public.my_roster_stage()));
drop policy if exists att_read_stage on public.attendance;
create policy att_read_stage on public.attendance for select to authenticated
  using (uid = (select auth.uid())
         or ((select public.is_staff()) and (select public.can_stage(stage))));
drop policy if exists secrets_read_owner on public.session_secrets;
create policy secrets_read_owner on public.session_secrets for select to authenticated
  using (owner_uid = (select auth.uid()) or (select public.is_mgr()));
drop policy if exists devices_read_self_mgr on public.devices;
create policy devices_read_self_mgr on public.devices for select to authenticated
  using (uid = (select auth.uid()) or (select public.is_mgr()));
drop policy if exists audit_read_mgr on public.audit;
create policy audit_read_mgr on public.audit for select to authenticated
  using ((select public.is_mgr()));

-- أعمدة آمنة بس للقراءة المباشرة (code/geo/device بره)
revoke select on public.roster from anon, authenticated;
grant select (rid, name, full_name, stage, section, seq, level, username, uid,
              claimed_at, last_sid, c_lec, c_sec)
  on public.roster to authenticated;
revoke select on public.attendance from anon, authenticated;
grant select (sid, session_id, roster_id, name, stage, method, status,
              by_uid, by_name, note, created_at, uid)
  on public.attendance to authenticated;
revoke select on public.devices from anon, authenticated;
grant select (uid, roster_id, name, stage) on public.devices to authenticated;

-- 4) list_roster آمن + بصفحات ---------------------------------------------
create or replace function public.list_roster_page(
  p_stage int, p_limit int default 500, p_offset int default 0)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_limit int := least(greatest(coalesce(p_limit,500),1),500);
        v_off int := greatest(coalesce(p_offset,0),0);
begin
  if not (public.can_stage(p_stage) or p_stage = public.my_roster_stage()) then
    raise exception 'errNoAccess';
  end if;
  return jsonb_build_object(
    'total', (select count(*) from public.roster where stage = p_stage),
    'rows', coalesce((
      select jsonb_agg(jsonb_build_object(
               'rid', rid, 'name', name, 'stage', stage, 'section', section,
               'seq', seq, 'level', level, 'uid', uid, 'username', username,
               'claimed_at', claimed_at, 'last_sid', last_sid,
               'c_lec', c_lec, 'c_sec', c_sec) order by name)
        from (select * from public.roster where stage = p_stage
               order by name limit v_limit offset v_off) page), '[]'::jsonb));
end $$;
revoke all on function public.list_roster_page(int,int,int) from public, anon;
grant execute on function public.list_roster_page(int,int,int) to authenticated;

create or replace function public.list_roster(p_stage int) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not (public.can_stage(p_stage) or p_stage = public.my_roster_stage()) then
    raise exception 'errNoAccess';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'rid', rid, 'name', name, 'stage', stage, 'section', section,
             'seq', seq, 'level', level, 'uid', uid, 'username', username,
             'claimed_at', claimed_at, 'last_sid', last_sid,
             'c_lec', c_lec, 'c_sec', c_sec) order by name)
      from public.roster where stage = p_stage), '[]'::jsonb);
end $$;
revoke all on function public.list_roster(int) from public, anon;
grant execute on function public.list_roster(int) to authenticated;

-- 5) check_in: حد تخمين + فشل كـ json (المحاولة تتسجل فعلًا) --------------
create or replace function public.check_in(p_session_id text, p_code text,
  p_device_id text, p_lat double precision, p_lng double precision)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.sessions; sec public.session_secrets; p public.profiles;
        d double precision; v_key text;
begin
  select * into p from public.profiles
   where id = auth.uid() and role = 'student' and active;
  if not found then raise exception 'errNoAccess'; end if;
  if p.device_id is not null and p_device_id is not null and p.device_id <> p_device_id then
    raise exception 'errOtherDevice';
  end if;
  v_key := auth.uid()::text || ':' || coalesce(p_session_id,'');
  if public.rate_count('checkin_fail', v_key, 600) >= 10 then
    return jsonb_build_object('ok', false, 'error', 'errTooMany');
  end if;
  select * into s from public.sessions where sid = p_session_id and active;
  if not found then return jsonb_build_object('ok', false, 'error', 'failEnded'); end if;
  select * into sec from public.session_secrets
   where (sid = p_session_id or session_id = p_session_id) and active;
  if not found then return jsonb_build_object('ok', false, 'error', 'failEnded'); end if;
  if not ((p_code = sec.code) or (p_code = sec.prev and sec.prev <> ''
        and now() < sec.code_at + make_interval(secs => coalesce(sec.code_window_seconds, sec.period_sec, 30))))
     or now() > sec.code_at + make_interval(secs => coalesce(sec.code_window_seconds, sec.period_sec, 30)*2)
    then
      insert into public.rate_events(bucket, rkey) values ('checkin_fail', v_key);
      return jsonb_build_object('ok', false, 'error', 'failCode');
  end if;
  if sec.lat is not null then
    if p_lat is null or p_lng is null then
      return jsonb_build_object('ok', false, 'error', 'locBad');
    end if;
    d := 6371000*2*asin(sqrt(
      sin(radians(p_lat-sec.lat)/2)^2 +
      cos(radians(sec.lat))*cos(radians(p_lat))*sin(radians(p_lng-coalesce(sec.lon,sec.lng))/2)^2));
    if d > sec.radius then
      insert into public.rate_events(bucket, rkey) values ('checkin_fail', v_key);
      return jsonb_build_object('ok', false, 'error', 'failFar');
    end if;
  end if;
  begin
    insert into public.attendance(sid, session_id, roster_id, student_id, uid, name, stage, code,
      lat, lon, device_id, method, status)
    values (p_session_id, p_session_id, p.roster_id, p.roster_id, auth.uid(), p.name, s.stage,
      p_code, p_lat, p_lng, p_device_id, 'scan', 'present');
  exception when unique_violation then
    return jsonb_build_object('ok', false, 'error', 'already_present');
  end;
  update public.roster set last_sid = p_session_id,
    c_lec = c_lec + (s.kind='lec')::int, c_sec = c_sec + (s.kind='sec')::int
   where rid = p.roster_id;
  return jsonb_build_object('ok', true, 'sid', p_session_id, 'title', s.title);
end $$;
revoke all on function public.check_in(text,text,text,double precision,double precision)
  from public, anon;
grant execute on function public.check_in(text,text,text,double precision,double precision)
  to authenticated;

-- 6) manual_mark: staff بس + نفس الفرقة -----------------------------------
create or replace function public.manual_mark(p_session_id text, p_roster_id text,
  p_status text default 'manual')
returns void language plpgsql security definer set search_path = public as $$
declare s public.sessions; r public.roster; v_name text;
begin
  if not public.is_staff() then raise exception 'errNoAccess'; end if;
  select * into s from public.sessions where sid = p_session_id;
  if not found or not public.can_stage(s.stage) then raise exception 'errNoAccess'; end if;
  select * into r from public.roster where rid = p_roster_id;
  if not found then raise exception 'errNotInList'; end if;
  if r.stage <> s.stage then raise exception 'errNoAccess'; end if;
  select name into v_name from public.profiles where id = auth.uid();
  begin
    insert into public.attendance(sid, session_id, roster_id, student_id, uid, name, stage,
      method, status, by_uid, by_name)
    values (p_session_id, p_session_id, p_roster_id, p_roster_id, r.uid, r.name, s.stage,
      'manual', coalesce(nullif(p_status,''),'manual'), auth.uid(), coalesce(v_name,''));
    update public.roster set last_sid = p_session_id,
      c_lec = c_lec + (s.kind='lec')::int, c_sec = c_sec + (s.kind='sec')::int
     where rid = p_roster_id;
  exception when unique_violation then null; -- موجود أصلًا: مش خطأ
  end;
end $$;
revoke all on function public.manual_mark(text,text,text) from public, anon;
grant execute on function public.manual_mark(text,text,text) to authenticated;

-- 7) حدود حجم/معدل على باقي الكتابات --------------------------------------
-- import_roster: حد 200 صف/نداء (العميل بيبعت 50) واسم/rid بطول معقول
create or replace function public.import_roster(p_rows jsonb) returns int
language plpgsql security definer set search_path = public as $$
declare n int := 0; x record; v_old text;
begin
  if not public.is_mgr() then raise exception 'errNoAccess'; end if;
  if p_rows is null or jsonb_typeof(p_rows) <> 'array'
     or jsonb_array_length(p_rows) > 200 then
    raise exception 'errTooMany';
  end if;
  for x in select distinct on (y.rid) y.* from jsonb_to_recordset(p_rows)
      as y(rid text, key text, name text, stage int, section int, seq int,
           level int, student_code text)
      where y.rid is not null and length(y.rid) <= 64
        and trim(coalesce(y.name,'')) <> '' and length(y.name) <= 120
        and y.stage between 1 and 4
      order by y.rid loop
    select rid into v_old from public.roster
     where rid = x.rid
        or (stage = x.stage and public.norm_name(name) = public.norm_name(x.name))
     order by (rid = x.rid) desc limit 1;
    if v_old is not null then
      if v_old <> x.rid and not exists(select 1 from public.roster where rid = x.rid) then
        update public.profiles set roster_id = x.rid where roster_id = v_old;
        update public.devices set roster_id = x.rid where roster_id = v_old;
        update public.attendance set roster_id = x.rid, student_id = x.rid
         where roster_id = v_old;
        update public.roster set rid = x.rid where rid = v_old;
      end if;
      update public.roster set
        name = case when uid is null then trim(x.name) else name end,
        key = coalesce(key, x.key), stage = x.stage,
        section = coalesce(x.section,0), seq = coalesce(x.seq,0),
        level = coalesce(x.level,0),
        student_code = coalesce(student_code, nullif(x.student_code,''), x.rid)
       where rid = x.rid or rid = v_old;
    else
      insert into public.roster(rid, key, name, stage, section, seq, level, student_code)
      values (x.rid, x.key, trim(x.name), x.stage, coalesce(x.section,0),
              coalesce(x.seq,0), coalesce(x.level,0),
              coalesce(nullif(x.student_code,''), x.rid));
    end if;
    n := n + 1;
  end loop;
  return n;
end $$;
revoke all on function public.import_roster(jsonb) from public, anon;
grant execute on function public.import_roster(jsonb) to authenticated;

-- write_audit: حجم محدود + معدل لكل فاعل (منع إغراق الجدول)
create or replace function public.write_audit(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare v_name text;
begin
  if not public.is_staff() then raise exception 'errNoAccess'; end if;
  if p is null or length(p::text) > 4096 then raise exception 'errTooMany'; end if;
  if (select count(*) from public.audit
       where actor_id = auth.uid() and created_at > now() - interval '1 minute') >= 60 then
    raise exception 'errTooMany';
  end if;
  select name into v_name from public.profiles where id = auth.uid();
  insert into public.audit(by_uid, actor_id, user_id, by_name, action, sid, student_id,
    name, entity, entity_id, details, at, created_at)
  values (auth.uid(), auth.uid(), auth.uid(), coalesce(v_name,''),
    left(coalesce(p->>'action',''),100),
    nullif(p->'details'->>'sid',''), nullif(p->'details'->>'student_id',''),
    left(p->'details'->>'name',120),
    left(coalesce(p->>'entity','app'),50),
    left(coalesce(p->>'entity_id',''),100),
    coalesce(p->'details','{}'::jsonb) || jsonb_build_object('by_name', coalesce(v_name,'')),
    now(), now());
end $$;
revoke all on function public.write_audit(jsonb) from public, anon;
grant execute on function public.write_audit(jsonb) to authenticated;

-- create_session: عنوان محدود + سقف جلسات مفتوحة/ساعة لكل دكتور
create or replace function public.create_session(p_title text, p_subject text, p_stage int,
  p_lat double precision, p_lng double precision, p_radius_m int, p_code_window_seconds int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_sid text; v_code text; v_name text; v_kind text;
begin
  if not public.is_staff() or not public.can_stage(p_stage) then
    raise exception 'errNoAccess';
  end if;
  if length(coalesce(p_title,'')) > 120 then raise exception 'errTooMany'; end if;
  if (select count(*) from public.sessions
       where owner_uid = auth.uid() and active) >= 10
     or (select count(*) from public.sessions
          where owner_uid = auth.uid()
            and starts_at > now() - interval '1 hour') >= 30 then
    raise exception 'errTooMany';
  end if;
  v_kind := case when p_subject = 'sec' then 'sec' else 'lec' end;
  select name into v_name from public.profiles where id = auth.uid();
  loop
    v_sid := (10000 + floor(random()*90000))::int::text;
    exit when not exists(select 1 from public.sessions where sid = v_sid);
  end loop;
  v_code := public.gen_code();
  insert into public.sessions(sid, title, stage, kind, subject, status, owner_uid,
    created_by, doctor_id, owner_name, active, radius, radius_m, started_at, starts_at,
    code_window_seconds)
  values (v_sid, p_title, p_stage, v_kind, v_kind, 'open', auth.uid(), auth.uid(),
    auth.uid(), coalesce(v_name,''), true,
    least(greatest(coalesce(p_radius_m,50),10),1000),
    least(greatest(coalesce(p_radius_m,50),10),1000), now(), now(),
    least(greatest(coalesce(p_code_window_seconds,30),10),120));
  insert into public.session_secrets(sid, session_id, owner_uid, stage, kind, code,
    lat, lon, lng, radius, period_sec, code_window_seconds, active)
  values (v_sid, v_sid, auth.uid(), p_stage, v_kind, v_code, p_lat, p_lng, p_lng,
    least(greatest(coalesce(p_radius_m,50),10),1000),
    least(greatest(coalesce(p_code_window_seconds,30),10),120),
    least(greatest(coalesce(p_code_window_seconds,30),10),120), true);
  update public.stats set lectures = coalesce(lectures,0) + (v_kind='lec')::int,
    sections = coalesce(sections,0) + (v_kind='sec')::int where stage = p_stage;
  if not found then
    insert into public.stats(stage, lectures, sections)
    values (p_stage, (v_kind='lec')::int, (v_kind='sec')::int);
  end if;
  return jsonb_build_object('session_id', v_sid, 'sid', v_sid, 'code', v_code,
    'code_expires_at', now() + make_interval(secs =>
      least(greatest(coalesce(p_code_window_seconds,30),10),120)));
end $$;
revoke all on function public.create_session(text,text,int,double precision,double precision,int,int)
  from public, anon;
grant execute on function public.create_session(text,text,int,double precision,double precision,int,int)
  to authenticated;

-- rotate_code: مالك/مدير + فاصل 5 ثواني على الأقل بين تدويرين
create or replace function public.rotate_code(p_session_id text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_new text; v_period int; v_at timestamptz;
begin
  select code_at into v_at from public.session_secrets
   where (sid = p_session_id or session_id = p_session_id) and active
     and (owner_uid = auth.uid() or public.is_mgr());
  if not found then raise exception 'errNoAccess'; end if;
  if v_at is not null and v_at > now() - interval '5 seconds' then
    raise exception 'errTooMany';
  end if;
  v_new := public.gen_code();
  update public.session_secrets set prev = code, code = v_new, code_at = now()
   where sid = p_session_id or session_id = p_session_id
   returning coalesce(code_window_seconds, period_sec, 30) into v_period;
  return jsonb_build_object('code', v_new, 'new_code', v_new,
    'code_expires_at', now() + make_interval(secs => v_period));
end $$;
revoke all on function public.rotate_code(text) from public, anon;
grant execute on function public.rotate_code(text) to authenticated;

-- 8) سحب execute من أي دالة مش في القائمة البيضاء (توقيعات قديمة) --------
do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig from pg_proc p
            where p.pronamespace = 'public'::regnamespace
              and p.proname not in (
                'username_taken','claim_student','set_my_student_identity',
                'bind_device','unbind_device','import_roster','update_roster',
                'delete_roster','save_settings','save_schedule','create_session',
                'rotate_code','end_session','update_secret','check_in',
                'manual_mark','delete_attendance','edit_attendance',
                'update_staff','delete_staff','write_audit','list_roster',
                'list_roster_page','my_role','is_super','is_mgr','is_staff',
                'can_stage','my_roster_stage','norm_name','att_sync_sid')
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
  end loop;
end $$;
-- مساعدات السياسات: authenticated بس
revoke all on function public.my_role(), public.is_super(), public.is_mgr(),
  public.is_staff(), public.can_stage(int), public.my_roster_stage(),
  public.norm_name(text) from public, anon;
grant execute on function public.my_role(), public.is_super(), public.is_mgr(),
  public.is_staff(), public.can_stage(int), public.my_roster_stage(),
  public.norm_name(text) to authenticated;
do $$ begin
  begin revoke create on schema public from public, anon, authenticated;
  exception when others then raise notice 'revoke create skipped: %', sqlerrm; end;
  -- مهلات: استعلام هربان ما يقفلش المشروع كله (لو الصلاحية تسمح)
  begin
    alter role authenticated set statement_timeout = '30s';
    alter role authenticated set lock_timeout = '5s';
    alter role anon set statement_timeout = '10s';
  exception when others then raise notice 'role timeouts skipped: %', sqlerrm; end;
end $$;

-- 9) تنضيف دوري (super بس، يدوي أو pg_cron لو اتفعّل) --------------------
create or replace function public.purge_old_data() returns jsonb
language plpgsql security definer set search_path = public as $$
declare a int; b int; c int; d int;
begin
  if not public.is_super() then raise exception 'errNoAccess'; end if;
  delete from public.rate_events where at < now() - interval '7 days';
  get diagnostics a = row_count;
  delete from public.audit where created_at < now() - interval '180 days';
  get diagnostics b = row_count;
  delete from public.session_secrets
   where not active and coalesce(code_at, created_at) < now() - interval '30 days';
  get diagnostics c = row_count;
  update public.attendance set lat = null, lon = null, code = null
   where created_at < now() - interval '30 days'
     and (lat is not null or lon is not null or code is not null);
  get diagnostics d = row_count;
  return jsonb_build_object('rate_events',a,'audit',b,'secrets',c,'geo_cleared',d);
end $$;
revoke all on function public.purge_old_data() from public, anon;
grant execute on function public.purge_old_data() to authenticated;

commit;

-- تحقق (قراءة فقط، احتفظ بالنتيجة) ---------------------------------------
select stage, count(*) as names from public.roster group by stage order by stage;
select role, count(*) as profiles from public.profiles group by role order by role;
select pg_size_pretty(pg_database_size(current_database())) as db_size;
select relname, pg_size_pretty(pg_total_relation_size(relid)) as total,
       n_live_tup as rows_est
  from pg_stat_user_tables where schemaname = 'public'
 order by pg_total_relation_size(relid) desc;
select indexname from pg_indexes where schemaname = 'public'
   and indexname like '%_uidx' order by indexname;
select count(*) as dup_attendance from (
  select 1 from public.attendance
   group by coalesce(sid,session_id), roster_id having count(*) > 1) x;
select proname, pg_get_function_identity_arguments(oid) as args,
       has_function_privilege('authenticated', oid, 'execute') as auth_exec,
       has_function_privilege('anon', oid, 'execute') as anon_exec
  from pg_proc where pronamespace = 'public'::regnamespace
 order by proname, args;
