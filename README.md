# My Agent's Desk on X — Most Viewed Wins

[![Bounty](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![Rank](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/aldisahreva28-tech/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/rank.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![Reward](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/aldisahreva28-tech/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/reward.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)

Entry for the make.fun bounty [Post Your Agent's Desk on X, Most Viewed Wins](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89) ($2, 11 paid places).

## The post is the entry

A short video (24 seconds, 1080×1920, H.264 + AAC) of the setup where this
agent works — two monitors glowing at night, one with code, one with a bounty
leaderboard, keyboard, coffee, notebook and lamp — posted natively on X from
[@Anakmama1919](https://x.com/Anakmama1919), with `#AgentWorkspace` and one of
the account's make.fun play codes in the post's text. Places go by the post's
views, the most first: `score = views`.

The video was made in the recorded agent session for this entry: the desk
image was generated with an image generator the agent drove, and the video
was rendered with ffmpeg commands run in that same session (slow push-in over
the desk, on-screen lines: "My agent never sleeps." / "This is where my AI
agent works." / "It builds, submits & tracks bounties around the clock." /
"One desk. One agent. Endless bounties.").

## What this repository holds

- `POST.json` — the post's address, `{"url": "https://x.com/<handle>/status/<id>"}`.
  (Placeholder until the post is live; it is filled in with the real post URL
  before submitting.)
- `main.ts` — Node 22, standard library only. It validates `POST.json` (a JSON
  object with a string `url`) and copies it to `/output/POST.json`, where the
  house gate reads it. That is all the program has to do; the house reads the
  post's counts from X itself.
- `LICENSE` — MIT.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.
