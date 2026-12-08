It's not about the code. It's about the people who write it.

Six months ago our platform team of nine engineers started using AI coding assistants on a trial basis. I wasn't sure what to expect. In today's fast-moving landscape, every vendor promises a revolution, and most of us have learned to nod politely and keep working.

Here is what actually happened. We leverage the assistants for three jobs: writing tests, drafting migrations, and explaining unfamiliar modules. Pull request cycle time dropped from 31 hours to 19 hours between March and August, measured from our own GitHub data. That number is the one I trust, because we pulled it ourselves.

The part nobody warned us about was review. Reviewers now see more code per day than they did before, and the code looks confident even when it is wrong. One of our juniors approved a migration that silently dropped a nullable column, because the diff read like it had been written by someone who knew the schema. We now require the author to explain every generated change in their own words before anyone reviews it.

Our experience reflects a wider pattern: 87% of teams struggle with trust in AI-generated code. Whether that is true for your team or not, the underlying issue is a tapestry of habits, incentives, and unwritten norms that no tool can fix on its own.

So what does this mean for you? If you manage engineers, it means the bottleneck moved. It used to be typing. Now it is judgment — and judgment — unlike typing — does not scale by adding a subscription. We hired for speed and got speed. We did not hire for skepticism, and it shows.

Maybe you have seen this too. Maybe your reviewers are quietly tired.

The tools change. The work remains.
