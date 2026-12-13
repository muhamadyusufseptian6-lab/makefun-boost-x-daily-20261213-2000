# Boost make.fun's newest posts on X — 13 Dec 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261213-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261213-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)

Four posts of my own on X (@budipetirr), each a quote of a different one of
make.fun's newest posts on [@makefunai](https://x.com/makefunai), for the
make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261213-2000)
($100, top 50 share it). Every quote is written for the pool post it answers,
in words of its own, carrying make.fun and my play code — and each
@makefunai post answered is liked from the same account, before submit, and
kept liked until the results are out.

## The pool

@makefunai's posts from the floor post on:
https://x.com/makefunai/status/2130763312912814529
— every post of that account with an id at or above the floor post's, its
plain reposts and its replies to other accounts left out (its own posts
under its own posts — a thread — are in). A post make.fun makes while
entries are open joins the pool the moment it is made.

## The posts

Listed in [POSTS.json](POSTS.json), up to 4, each a quote (X's Repost button,
then Quote) of a different pool post, made at or after the bounty opened
(14 Dec 2026 03:00 WIB / 13 Dec 2026 20:00 UTC) and before it closes
(15 Dec 2026 03:00 WIB / 14 Dec 2026 20:00 UTC), each carrying make.fun and
the play code `makefun-circle-cruiser-lunar`.

## The program

`main.ts` (Node 22, standard library only) validates `POSTS.json` (a list of
1 to 4 distinct X status URLs) and copies it to the output directory. The
entry is the posts themselves: the house reads `POSTS.json` from this
repository and each post's reposts, quotes and likes from X. Score: 2 points
per repost, 2 per quote, 1 per like, summed over all four posts; replies move
nothing, views break exact ties.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

Join make.fun with my referral code: `515temp1`
