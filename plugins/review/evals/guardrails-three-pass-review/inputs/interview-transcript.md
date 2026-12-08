# Interview transcript: platform engineering and AI tooling

Recorded for the author's research. Lightly edited for length.

**Interviewer:** You've heard the argument that AI tooling makes platform teams obsolete. What's the strongest version of the case for keeping them?

**Dana Klein, Director of Platform Engineering:** The strongest version isn't about nostalgia or having someone friendly to ask. It's about ownership under failure. When a deploy goes sideways at 2 a.m., someone has to hold the context of why the paved path exists, which teams depend on which defaults, and what breaks if you change a quota. AI tooling is good at generating the config. It doesn't carry accountability for the blast radius, and in our org it has made the accountability work heavier, because there's more generated change to review and more people shipping infrastructure who've never seen it fail.

**Interviewer:** So the team's job changes rather than disappears?

**Dana Klein:** Right. Our team used to write Terraform modules. Now we spend most of our time on guardrails, policy, review of generated changes, and incident follow-up. Headcount is flat, scope is bigger. I'd also say there's a third path between building and buying. We run a thin internal layer on top of a managed Kubernetes service and keep only the pieces where our requirements differ.

**Interviewer:** What have you actually seen the tools do well?

**Dana Klein:** Boilerplate, migrations, drafting runbooks. In our last migration an assistant produced about 70% of the module changes and our engineers rewrote the rest. What I haven't seen is a model that understands why two teams' quotas conflict. That's a negotiation, not a lookup.
