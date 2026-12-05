-- @description What each backend costs the server's machine: CPU, memory and disk reads and writes, from Linux's /proc
-- @face result
-- @refresh 5s

-- Files only, through pg_read_file: no program started, nothing created.
-- CPU % and MB/s need two readings a second apart; materialized CTEs keep
-- them in order (every first reading, the pause, every second one).
with s1 as materialized (
    select a.pid, a.backend_type, a.state, a.query, a.datname, a.usename,
           pg_catalog.clock_timestamp() as t1,
           pg_catalog.pg_read_file('/proc/' || a.pid || '/stat', 0, 4096, true) as stat1,
           pg_catalog.pg_read_file('/proc/' || a.pid || '/io', 0, 4096, true) as io1
    from pg_catalog.pg_stat_activity a
    where a.pid <> pg_catalog.pg_backend_pid()
), pause as materialized (
    select pg_catalog.pg_sleep(1) from (select pg_catalog.count(*) from s1) n
), s2 as materialized (
    select s1.*,
           pg_catalog.clock_timestamp() as t2,
           pg_catalog.pg_read_file('/proc/' || s1.pid || '/stat', 0, 4096, true) as stat2,
           pg_catalog.pg_read_file('/proc/' || s1.pid || '/io', 0, 4096, true) as io2,
           pg_catalog.pg_read_file('/proc/' || s1.pid || '/status', 0, 8192, true) as status
    from s1 cross join pause
)
select s.pid,
       -- /proc counts CPU in hundredths of a second; a backend is one
       -- thread, so one core's 100 at most.
       least(pg_catalog.round((v.ticks2 - v.ticks1) / v.secs, 1), 100.0) as "cpu %",
       -- RssAnon: its own memory, without the shared buffers it touched,
       -- which every backend counts again in its RSS.
       pg_catalog.round(v.anon_kb / 1024, 1) as "memory MB",
       pg_catalog.round((v.read2 - v.read1) / 1048576 / v.secs, 2) as "read MB/s",
       pg_catalog.round((v.write2 - v.write1) / 1048576 / v.secs, 2) as "write MB/s",
       pg_catalog.make_interval(secs => pg_catalog.round(v.ticks2 / 100)) as "cpu time",
       coalesce(s.backend_type, '') as process,
       coalesce(s.state, '') as state,
       coalesce(s.query, '') as query,
       coalesce(s.datname, '') as database,
       coalesce(s.usename, '') as "user"
from s2 s
     cross join lateral (
         -- utime and stime are stat's 14th and 15th fields, counted after
         -- the command name in parentheses, which may hold spaces.
         select pg_catalog.split_part(pg_catalog.substring(s.stat1, '^.*[)] (.*)$'), ' ', 12)::numeric
                  + pg_catalog.split_part(pg_catalog.substring(s.stat1, '^.*[)] (.*)$'), ' ', 13)::numeric as ticks1,
                pg_catalog.split_part(pg_catalog.substring(s.stat2, '^.*[)] (.*)$'), ' ', 12)::numeric
                  + pg_catalog.split_part(pg_catalog.substring(s.stat2, '^.*[)] (.*)$'), ' ', 13)::numeric as ticks2,
                (pg_catalog.regexp_match(s.io1, '^read_bytes: ([0-9]+)', 'n'))[1]::numeric as read1,
                (pg_catalog.regexp_match(s.io2, '^read_bytes: ([0-9]+)', 'n'))[1]::numeric as read2,
                (pg_catalog.regexp_match(s.io1, '^write_bytes: ([0-9]+)', 'n'))[1]::numeric as write1,
                (pg_catalog.regexp_match(s.io2, '^write_bytes: ([0-9]+)', 'n'))[1]::numeric as write2,
                (pg_catalog.regexp_match(s.status, '^RssAnon:[[:space:]]+([0-9]+)', 'n'))[1]::numeric as anon_kb,
                pg_catalog.date_part('epoch', s.t2 - s.t1)::numeric as secs
     ) v
order by 2 desc nulls last, 3 desc nulls last, s.pid;

-- @button cancel query
-- @confirm Cancel the running query on backend $pid?
select pg_catalog.pg_cancel_backend($pid);

-- @button terminate
-- @confirm Terminate backend $pid? Any transaction it holds is rolled back.
-- @at end
select pg_catalog.pg_terminate_backend($pid);
