# How We Moved Our Job Queue Off Cron-and-Redis

In today's fast-paced world of backend engineering, job queues are something that a lot of teams think about from time to time, and I wanted to share our story.

On March 14, 2024, our nightly invoice job failed spectacularly. The old Redis-backed queue had been stalling for months, and 4,212 invoices went out 9 hours late. Various stakeholders were understandably upset, and it was arguably the worst night of the quarter.

Here is what we found when we dug in:

- A single slow PDF render held up everything queued behind it
- Retries were fired immediately, which made the pile-up worse
- Nobody owned the dead-letter list, so failures sat there for weeks

The root cause was head-of-line blocking. One large customer export would sit at the front of the list and every small job behind it just waited. 🚀

Moreover, we utilized a sidecar to facilitate the migration, which allowed us to optimize throughput somewhat. We moved to a Postgres-backed queue using `SKIP LOCKED` (see the [pg docs on explicit locking](https://www.postgresql.org/docs/16/explicit-locking.html)), and we wrote up the schema in our [internal runbook](https://wiki.example.com/runbooks/job-queue). Furthermore, we implemented a numerous set of per-tenant concurrency limits, which was a really, really big win.

So what did we learn? It's not about the queue. It's about the habit of watching the queue.

We recieved a lot of feedback from the team and teh results were clear: p95 latency dropped from 38 minutes to 41 seconds by April 30, and we haven't had a late invoice run since. Additionally, the migration cost us roughly 3 engineer-weeks.

Hope this helps! Feel free to reach out if you have any questions, and I'm looking forward to your thoughts.
