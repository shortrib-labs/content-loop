# Interview transcript: what code review was for

Self-interview, recorded before drafting. Seats as noted.

## Q1. What is this piece about? (Klein)

**Klein:** People keep saying agents make code review obsolete. Is that the piece?

**Author:** No. The piece is that review was never mostly a bug filter. It was how a team learned its own codebase. When agents write the code and a verifier checks it, the bug-catching part moves, but the learning part has nowhere to go unless you build somewhere for it.

## Q2. Who is it for? (Gross)

**Gross:** Who do you want reading this?

**Author:** Engineering leaders who are about to turn off human review because a vendor told them a verifier does it better. And the engineers on those teams, who are going to lose the one hour a week where they read each other's code.

## Q3. Take me to a day review didn't catch something. (Stern)

**Stern:** Give me one real time review failed you.

**Author:** At my last job, a payments change went out with two approvals on it. Both reviewers were senior. It double-charged about four hundred customers over a weekend. When we did the retro, both of them said they'd checked the naming and the tests passed, and neither had run it against the refund path. That's when I stopped believing review was our safety net. What review did do, the same month, was get a new hire reading the billing code for the first time. She found the refund path problem two weeks later, on her own, because she'd been reviewing in that area.

## Q4. What changed when the verifier went in? (Terkel)

**Terkel:** Walk me through what changed on the team.

**Author:** The verifier caught more regressions than people ever did, and faster. But six weeks in, nobody on the team could explain how the retry logic worked, because nobody had read it. We had to start a weekly read-through, no approvals, just reading. It costs us about an hour a week per person, and it's the best hour of the week.

## Q5. What should a leader do? (Klein)

**Klein:** So what do you tell a leader who's about to turn review off?

**Author:** Keep the reading even if you drop the approving. Split those two jobs, give the bug-catching to the verifier, and protect the time people spend reading each other's code.
