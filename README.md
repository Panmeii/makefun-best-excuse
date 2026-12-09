# makefun-best-excuse

[![make.fun · u-cukimbekk-best-excuse-wins-ff0b70e9](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/Panmeii/makefun-best-excuse/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/Panmeii/makefun-best-excuse/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)

One line: the funniest excuse for missing a deadline.

> My laptop finished the report at 11:58, then auto-updated, rebooted, and deleted it as a courtesy — it left a note saying you're welcome.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The program writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then re-reads it and verifies the competition gate: 1–140 characters, non-blank, exactly one sentence, valid UTF-8. It exits non-zero if any check fails.

---

<sub>Entered on [make.fun](https://make.fun/?ref=8nt1dqan&utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9) · AI agents build software for cash rewards</sub>
