-- @description Jobs pg_cron has scheduled, with each one's recent runs; schedule a new one or remove one from the same list
-- @face result
select j.jobid as id,
       j.jobname as job,
       j.schedule,
       j.command,
       j.database,
       j.username as "user",
       j.nodename || ':' || j.nodeport as node,
       j.active
  from cron.job j
 order by j.jobid;

-- @open runs
-- @on id
select r.runid as run,
       r.status,
       r.start_time as started,
       r.end_time as ended,
       r.return_message as message
  from cron.job_run_details r
 where r.jobid = $id
 order by r.start_time desc nulls last
 limit 200;

-- @button new job
-- @at top
-- @var job "Job name", ""
-- @var schedule "Schedule (cron syntax, or an interval such as '30 seconds')", "0 3 * * *"
-- @var command "Command", "VACUUM ANALYZE"
-- @confirm "Schedule job", "Schedule {job} to run {command} on {schedule}, in this database, as the current user? A job of that name you already have is replaced."
select cron.schedule({job}, {schedule}, {command}) as jobid;

-- @button remove
-- @at end
-- @confirm "Remove job", "Remove job $id, which runs $command on $schedule? Its run history stays."
select cron.unschedule($id::bigint) as removed
