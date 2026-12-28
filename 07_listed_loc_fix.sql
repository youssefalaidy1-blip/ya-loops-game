-- حضوري — إصلاح 07: Listed names · 0 + جلسة من غير موقع (اختياري).
-- شغّله مرة واحدة في Supabase SQL Editor بعد 06، قبل نشر الـ zip الجديد.
-- Idempotent: آمن يتشغّل تاني. ما بيرقّيش حد وما بيغيّرش التسلسل.
--
-- ليه Listed · 0 رغم Added 526: سياسة roster_read_stage في 06 كانت
-- بتستعلم عن public.roster نفسه (join roster mine) فبوستجرس بيوقفها
-- بخطأ infinite recursion، والعميل كان بيبلع الخطأ ويرجع [].
-- الحل: helper security definer بيجيب فرقة الطالب من غير ما يعدي على
-- RLS، والسياسات بتستخدمه بدل الـ self-join. وكمان list_roster RPC
-- (security definer) كطريق قراءة مضمون للعميل.
-- الموقع: create_session بقى يقبل lat/lng = null (جلسة من غير موقع،
-- باختيار صريح من الدكتور في العميل)، وcheck_in بيتخطى اختبار المسافة
-- بس لو الجلسة نفسها من غير موقع؛ لو الجلسة ليها موقع والطالب بعت
-- null بيترفض locBad زي ما هو.
begin;

create or replace function public.my_roster_stage() returns int
language sql stable security definer set search_path = public as
$$ select r.stage from public.profiles p
     join public.roster r on r.rid = p.roster_id
    where p.id = auth.uid() limit 1 $$;
revoke all on function public.my_roster_stage() from public, anon;
grant execute on function public.my_roster_stage() to authenticated;

drop policy if exists roster_read_stage on public.roster;
create policy roster_read_stage on public.roster for select to authenticated
  using (uid = auth.uid() or public.can_stage(stage)
         or stage = public.my_roster_stage());
drop policy if exists sessions_read_stage on public.sessions;
create policy sessions_read_stage on public.sessions for select to authenticated
  using (public.can_stage(stage) or stage = public.my_roster_stage());
drop policy if exists sched_read_stage on public.schedule;
create policy sched_read_stage on public.schedule for select to authenticated
  using (public.can_stage(stage) or stage = public.my_roster_stage());

-- قراءة الأسامي من غير ما تعدي على RLS أصلًا (نفس حدود الصلاحية)
create or replace function public.list_roster(p_stage int) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not (public.can_stage(p_stage) or p_stage = public.my_roster_stage()) then
    raise exception 'errNoAccess';
  end if;
  return coalesce((
    select jsonb_agg(to_jsonb(r) order by r.name)
      from public.roster r where r.stage = p_stage), '[]'::jsonb);
end $$;
revoke all on function public.list_roster(int) from public, anon;
grant execute on function public.list_roster(int) to authenticated;

-- جلسة من غير موقع: p_lat/p_lng null (اختيار صريح في العميل بس)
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
  select * into sec from public.session_secrets where (sid = p_session_id or session_id = p_session_id) and active;
  if not found then raise exception 'failEnded'; end if;
  if not ((p_code = sec.code) or (p_code = sec.prev and sec.prev <> ''
        and now() < sec.code_at + make_interval(secs => coalesce(sec.code_window_seconds, sec.period_sec, 30))))
     or now() > sec.code_at + make_interval(secs => coalesce(sec.code_window_seconds, sec.period_sec, 30)*2)
    then raise exception 'failCode'; end if;
  if sec.lat is not null then
    if p_lat is null or p_lng is null then raise exception 'locBad'; end if;
    d := 6371000*2*asin(sqrt(
      sin(radians(p_lat-sec.lat)/2)^2 +
      cos(radians(sec.lat))*cos(radians(p_lat))*sin(radians(p_lng-coalesce(sec.lon,sec.lng))/2)^2));
    if d > sec.radius then raise exception 'failFar'; end if;
  end if;
  if exists(select 1 from public.attendance
            where (sid = p_session_id or session_id = p_session_id)
              and roster_id = p.roster_id) then
    raise exception 'already_present';
  end if;
  insert into public.attendance(sid, session_id, roster_id, student_id, uid, name, stage, code,
    lat, lon, device_id, method, status)
  values (p_session_id, p_session_id, p.roster_id, p.roster_id, auth.uid(), p.name, s.stage,
    p_code, p_lat, p_lng, p_device_id, 'scan', 'present');
  update public.roster set last_sid = p_session_id,
    c_lec = c_lec + (s.kind='lec')::int, c_sec = c_sec + (s.kind='sec')::int
   where rid = p.roster_id;
  return jsonb_build_object('ok', true, 'sid', p_session_id, 'title', s.title);
end $$;

commit;

-- تحقق (احتفظ بالنتيجة): أسامي كل فرقة + السياسات من غير self-join
select stage, count(*) as names from public.roster group by stage order by stage;
select tablename, policyname, qual from pg_policies
 where schemaname='public' and tablename in ('roster','sessions','schedule')
 order by tablename;
