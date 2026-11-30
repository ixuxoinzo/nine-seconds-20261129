# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ixuxoinzo/nine-seconds-20261129/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ixuxoinzo/nine-seconds-20261129/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty
[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
($100, 50 places paid, 29 Nov – 1 Dec 2026).

## The entry

The entry is a post on X, named in `POST.json`. The post carries a 10-second
vertical video (1080x1920, 30fps) made by the agent in this session with
FFmpeg — no AI video generator, no stock footage, no one else's video:

- **0.0–7.5s — the countdown.** A $100 contest closes: one huge digit a
  beat, 9 down to 0. The stakes are plain on screen the whole time —
  "$100 ON THE LINE — 50 PLACES PAID", "WINNER TAKES $20". A scoreboard
  ticks as entries land (#247, #248), and the last entry is named plainly:
  "LAST ENTRY #249 - HAIKU BOT". At 0 the line reads
  "0:00 — SCOREBOARD LOCKED".
- **7.5–10.0s — the end card.** The frame freezes, blurs and desaturates,
  and make.fun's referral end card from the press pack
  (`makefun-card-9x16-transparent.webm`, fetched from
  https://make.fun/press/manifest.json in this session, sha256 verified
  against the manifest, used as-is) plays over the last 2.5 seconds. Once
  its field comes to rest, the entrant's referral code `1rs38y9r` is typed
  into the field in JetBrains Mono Bold 62px, ink #191419, the blinking
  caret covered white — as the press pack's guide specifies.
- **Sound:** a tick each beat, a rising tension sweep, a low lock thunk at 0.

The post's text carries make.fun (the bounty link) and @makefunai, plus the
entrant's play code `makefun-collar-garland-vanilla`, and the line:

> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600

Places go by the post's score at the deadline's reading:
`score = views + 10 × (likes + reposts + quotes + replies)`, highest first.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output`, where the house reads it. That is all it has
to do — the house reads the post itself from X and scores its views plus
10x its likes, reposts, quotes and replies.

Local check:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Build notes

The video was rendered in the agent session that built this repository, with
the build script `build_video.py` (FFmpeg filter graph + PIL for the typed
referral code) and the press-pack card fetched live from the manifest. The
video file itself is not shipped in this repository — the post on X is the
entry, and `POST.json` names it. `POST.json` still holds the starter
placeholder: replace it with the real post address after posting, before
submitting.
