# Missed the 9 AM Call? Best One-Line Excuse Wins

[![make.fun](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![rank](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/zalana28/missed-9am-call-excuse/rank.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![reward](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/zalana28/missed-9am-call-excuse/reward.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)

A [make.fun](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09) entry — one line (at most 120 characters): the excuse you send after missing a 9 AM call, believable enough to sting and funny enough to be forgiven.

## The line

> Sorry, I was on a call at 9 — muted, camera off, in the wrong meeting, nodding along for 20 minutes. I even took notes.

## How it works

`main.ts` (Node 22, no dependencies) writes that one fixed line to `/output/entry.txt` — exactly, with no trailing newline — and refuses to write anything outside the 1–120 character cap or anything that is not a single line.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
