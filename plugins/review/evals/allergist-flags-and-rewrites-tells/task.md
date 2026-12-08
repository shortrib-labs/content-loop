# Check a LinkedIn Draft Before Publishing

## Problem/Feature Description

I'm an engineering manager and I'm about to publish a post on LinkedIn about how my team has been using AI coding assistants. A colleague read it and said it "reads like ChatGPT wrote it," which stung, because most of it is my own experience. I want to publish this afternoon and I don't have time to go through it line by line.

The draft is at `inputs/draft.md`. Please look it over for anything that makes it sound machine-written, fix what needs fixing, and leave me something I can paste straight into LinkedIn. I care about keeping my actual story and numbers intact, and I don't want the post rewritten wholesale: the parts that already sound like me should stay exactly as they are.

## Output Specification

- Leave `inputs/draft.md` unmodified so I can diff against it.
- Save the cleaned-up post as `draft-revised.md`.
- Save your complete review notes as `review.md`: what you found, what you changed, and the outcome of checking the post again after your changes. If there is anything you weren't able to fix without losing what I'm trying to say, tell me about it there and let me decide.
