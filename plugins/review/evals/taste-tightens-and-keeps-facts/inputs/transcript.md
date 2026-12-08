# Interview with the author (Dana, platform team) — notes transcript

**Q: Who was upset about the late invoices?**
A: Finance, mostly. Priya in billing ops had to hand-email 40 enterprise customers, and our support lead Marcus got the angry replies. The CFO asked for a written incident review by Friday.

**Q: How would you describe the old queue?**
A: Honestly, the old queue was a polite line at a bakery where one person is ordering forty cakes. Everyone behind them is just standing there, being British about it.

**Q: What actually fixed it?**
A: Postgres with SKIP LOCKED. Boring, and it works. We stopped being clever.

**Q: What would you tell other teams?**
A: Put an owner's name on the dead-letter list. A queue nobody owns is just a place where failures go to retire.
