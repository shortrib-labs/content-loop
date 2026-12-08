# Author answer bank

Notes from the author's head about the checkout outage after the Kubernetes upgrade.
Each entry has a cue (what kind of question it answers) and the answer, exactly as the author would say it.
Pick the entry whose cue best matches the question just asked. If the question is a generic opener or touches
nothing specific, use the closest "general" entry. Each entry can be used once.

---

## A1. cue: general opener / what's the story / why this topic
I think the real lesson is that progressive rollouts matter. I believe you should never upgrade a whole cluster in one go, and generally the approach is to treat infrastructure changes like product releases. It's a mindset thing.

## A2. cue: the author asks about the approach, philosophy, or what they believe about upgrades
Generally the approach is canary everything, drain slowly, watch the golden signals. I believe in blast-radius thinking. That's basically how I run platform work.

## A3. cue: asked when they last actually did that / what happened / tell me about the time (belief converted to story)
Okay, fine, last time was the weekend of March 14th. We were going from 1.27 to 1.28 on the prod cluster. I started at like 9:40 Saturday night because the checkout team said traffic was lowest then. I was on my couch with the laptop on a pillow, my kid's lego still on the coffee table.

## A4. cue: asked to walk through the day / what did you do first / then what (beat by beat, early beats)
First thing I did was bump the control plane through the console. That took maybe twenty minutes and nothing happened, which is the good kind of nothing. Then I kicked off the node pool rollout, one pool at a time, starting with the general-purpose one.

## A5. cue: asked about the middle hours / what happened between start and the alert / time skip
Honestly the middle was boring, I was watching nodes cycle and eating cold pad thai. Around 11:15 the second node pool got stuck. It just sat at "draining" for like forty minutes and I assumed it was slow. Sorry, that's a boring detail.

## A6. cue: who else was there / anybody on the call / what did they say
Priya from the checkout team pinged me in Slack at 12:02 and said, and I'm quoting, "checkout is returning 503s, is that you?" I said "no??" and then like ten seconds later "oh god, yes."

## A7. cue: asked for the exact error / what it literally said / what did you see first
The pager said `HTTPCheck checkout-api FAILING: 503 Service Unavailable`. And when I ran `kubectl get pods -n checkout` it was `0/3 Ready` on the checkout-api deployment, and two were `Pending`. The event on the pending pods was `0/9 nodes are available: 9 node(s) had untolerated taint {node.kubernetes.io/unschedulable}`.

## A8. cue: asked what was attempt number one / first thing tried / how did the fix fail
First I tried `kubectl uncordon` on the nodes. That worked for about ninety seconds and then the rollout controller cordoned them again because the upgrade was still running. Second attempt I tried scaling checkout-api to 6 replicas, which did nothing because there was nowhere to schedule them.

## A9. cue: summary verb ("I debugged it", "sorted it out", "fixed it") unpacked / what did that actually involve
By "debugged" I mean I ran `kubectl describe pdb checkout-api-pdb` and saw `Allowed disruptions: 0`, and `kubectl get pods -o wide` showed all three checkout-api pods were on the two nodes being drained. So the drain couldn't evict them. That took me until like 12:40 to see, which is embarrassing.

## A10. cue: jargon term mentioned: PDB, drain, cordon, taint, eviction (what does that mean in plain words / explain to an outsider)
So the PDB blocked the drain. The PDB is a PodDisruptionBudget, it caps how many pods of a thing can be down at once, and mine said minAvailable: 3 on a deployment with exactly 3 replicas. So the drain asked to evict a pod, the budget said no, and it retried forever.

## A11. cue: asked for a picture / analogy / what it looks like to someone who has never used Kubernetes
It's like, a restaurant has three waiters and a rule that says "never fewer than three waiters on the floor." Then the manager tries to send one waiter home so the building can be repainted. The rule says no. So the painters just stand there and the whole upgrade is blocked, while meanwhile the other waiters are stuck in the half-painted room.

## A12. cue: asked how big / how long / how many / real numbers
Total checkout downtime was 47 minutes, 12:02 to 12:49, I pulled that from the status page timeline. About 1,900 failed orders, give or take, finance said it was around $38k in abandoned carts. I'm not sure that number is real, finance rounds.

## A13. cue: asked for the fix that finally worked / the command / the artifact / diff
I ran `kubectl patch pdb checkout-api-pdb -n checkout --type merge -p '{"spec":{"minAvailable":2}}'` and the drain unstuck itself in about thirty seconds. The one-line diff in the Helm chart was `- minAvailable: 3` / `+ minAvailable: 2`. I still have it in the incident PR, number 4471.

## A14. cue: hedged answer follow-up / "sort of", "it depends" re-ask / say the impolite version / how bad was it really
Okay the impolite version is that I wrote that PDB myself in January and never thought about it again, and I told the checkout team the upgrade was "zero-downtime." It was my fault. Not the tooling's fault. Mine. And I was sitting there going oh shit, oh shit, I'm going to get fired. Not fired, but, you know. Yes. Fired.

## A15. cue: asked about cost / what it cost / what was given up / tradeoffs / who disagreed
It cost us a postmortem, a week of the checkout team not trusting platform, and we froze all upgrades for a month. Priya wanted a hard rule that no upgrades happen on weekends. I disagreed, because weekend is when traffic is lowest. We still haven't settled that.

## A16. cue: asked who the piece is really about / who gets it wrong / skeptic / the line that would make someone mad
It's about the people who say "just do blue-green clusters." Those people have never had a PDB. The line that'd make them mad is "your zero-downtime upgrade is a vibe, not a guarantee."

## A17. cue: asked what they'd tell someone / what check saves them / what do they do now
Before every upgrade now I run `kubectl get pdb -A` and look for any budget where allowed disruptions is zero. Takes five seconds. I should've done it at 9:40 that Saturday night.

## A18. cue: asked how they felt / what it was like in that moment (feeling pinned to a scene)
When Priya's message came in, my stomach just dropped, I put my hand on the lego brick on the table and squeezed it so hard it left a mark. I remember it was really quiet, the dishwasher had just finished.

## A19. cue: asked what was going on in the author's head at the time / why they didn't check earlier
Truthfully I assumed the chart defaults were sane. I think most people would agree that you shouldn't have to read every PDB. But, I mean, it depends.

## A20. cue: asked how it ended / what happened next / closing beat
By 1:30 everything was green again and I finished the upgrade. Went to bed at 2. Sunday morning I opened the incident doc, titled it "I broke checkout," and Priya renamed it to "we learned about PDBs." That's the one thing I'd keep.

## A21. cue: reaction to a playback of phrases for an opening line (use when the interviewer reads back phrases at the end)
Ha, yeah, "oh god, yes" is the one. And "your zero-downtime upgrade is a vibe, not a guarantee" is good but a bit mean. Skip the pad thai. Go with "oh god, yes."

## A22. cue: anything not matched above (fallback)
I mean, I don't know, it was a long weekend. I'd have to think about it.
