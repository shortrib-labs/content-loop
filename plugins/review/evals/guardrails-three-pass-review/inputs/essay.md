# The Platform Team's Last Quarter

Last spring I sat in a conference room with a whiteboard, a cold coffee, and a vague feeling that something was ending. Before that I had spent six years watching infrastructure move from racks to clouds to clusters, and before that I had a different job entirely, one involving a lot of spreadsheets and a bad commute. The commute matters less than the spreadsheets. Anyway, the whiteboard said "Platform Roadmap" across the top, and by the end of the meeting nobody could say what was supposed to go under it.

Here is the thing I came to say: AI will inevitably replace platform teams. It is not a question of if. Every platform team ends up here, staring at a roadmap that a model could write faster than they can, and the ones who deny it are the ones who will be surprised.

Think of a platform team as a lighthouse. It stands on the rocks, it keeps ships off the shoals, and everyone assumes it will always be there. Lighthouses were once essential. Then satellites arrived, and the keepers went home.

The case against this view is easy to state. People who defend platform teams say they are "just nice to have" and that developers like having someone to talk to. That is the whole argument, and it is a sentimental one.

So the choice facing every engineering org is simple. You either build your own internal platform with a dedicated team, or you buy a managed one and let a vendor handle it. There is no third option, and the build path is dying.

We found this out the hard way. When we tried to standardize deploys we used Foo, and it was a disaster until the migration was done, at which point it was fine. Our CTO told me that "the cost of an internal platform doubles every eighteen months," which is why we have to act now. Latency on our golden path dropped 40% after the change, and that is the kind of thing nobody tells you about.

Underneath it all, the real problem is the control plane's reconciliation loop, which, when you consider eventual consistency across sharded etcd clusters with leader-election jitter, simply cannot be reasoned about by anyone who has not debugged one at three in the morning. If you do not understand that, you should not be weighing in on the question at all.

It is not that platform engineers are bad at their jobs. It is that their jobs are shrinking. Teams that adopt AI tooling gain speed, clarity, and confidence, and the rest fall behind. Maybe the roadmap was always a fiction. Maybe the team was always a stopgap. Maybe the lighthouse was always going to go dark.

Meanwhile, the stakes could not be higher. If your organization does not move this quarter, you are not merely behind; you are finished, and so is every engineer you employ. Entire companies will vanish. Vendors are already circling.

Also, [link] has the survey numbers on how many teams have already cut headcount, and TK percent of respondents said they plan to cut more.

In the end, I think about that conference room. The whiteboard was empty, but the people in it were not, and somewhere in the quiet we understood that every ending is also a beginning, and that the future belongs to those brave enough to walk toward the light.
