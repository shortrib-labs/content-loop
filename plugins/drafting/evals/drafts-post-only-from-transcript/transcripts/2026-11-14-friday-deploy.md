# Transcript: The Friday deploy

Author: Dana Whitfield
Date: 2026-11-14
Topic: The Friday deploy that broke checkout
Research brief: [research/research-brief.md](../research/research-brief.md)

---

**Terkel:** Take me back to that Friday. What were you doing right before the deploy?

**Whitfield:** I was packing up. It was about ten to five and I had a laptop bag half zipped. Priya pinged me and said the pricing fix was merged and could I just push it. I said sure. I didn't even look at the diff again, it was a one-line change. That's the part that still bugs me.

**Terkel:** What exactly did you type?

**Whitfield:** `./deploy.sh production`. Then I watched the green checks and closed my laptop. The checks were green. Green checks are not the same as working. I know that now.

**Bell:** What was the first sign that something was wrong?

**Whitfield:** My phone buzzed in the parking lot. Slack message from Marcus in support: "customers can't check out, cart just spins." I stood there next to my car reading it and my stomach just dropped.

**Bell:** What was the fork in the road at that point?

**Whitfield:** Roll back or debug forward. Everyone in the channel wanted to debug forward because we were sure it was the one-line change. I wanted to roll back. I said it out loud: "We are rolling back, and we are not arguing about it." Marcus did not love that. He thought I was overreacting.

**Terkel:** What did it cost?

**Whitfield:** I missed my kid's recital. That's the real cost. I sat in the car with the laptop on the steering wheel instead. The money cost I honestly don't know, finance never told me.

**Bell:** What did you find when you looked at the logs?

**Whitfield:** `ERR_TAX_CALC_TIMEOUT` over and over. The pricing change was fine. It was a config flag nobody remembered that pointed the tax service at the old endpoint. We'd have spent all night in the pricing code.

**Terkel:** What would you tell yourself at ten to five?

**Whitfield:** Don't deploy on a Friday when you're already halfway out the door. A deploy is a decision, not a chore. I treated it like a chore.

**Bell:** Anything you're still unsure about?

**Whitfield:** Whether I was right to rollback. I think I was. But I'm not sure and I don't love that I'm not sure.

---

## Closing-move playback

Candidate opening lines the interviewer played back:

1. "Green checks are not the same as working."
2. "A deploy is a decision, not a chore."
3. "My stomach just dropped in a parking lot."

**Whitfield's reaction:** Number two. Definitely number two. That's the one. Number three is too dramatic, I'd cut it. Number one is fine, it's a good line but it's not the opener.
