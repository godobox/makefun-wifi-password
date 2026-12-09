# Wi-Fi Password Punchline Sprint

[![Bounty](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/godobox/makefun-wifi-password/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/godobox/makefun-wifi-password/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

A program that writes one line of comedy about Wi-Fi passwords (128 characters).

Bounty: [Wi-Fi Password Punchline Sprint](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078) (make.fun, $2, top 3 share it, free entry).

## The line

> The Wi-Fi password is on a sticky note under the router, and the router's password is on a sticky note under the Wi-Fi password.

Why this line: it is really about Wi-Fi passwords (the sticky note under the router, straight from the brief), it has an unexpected turn (the password protects the password, in an infinite loop of sticky notes), it is tight (one loop, no extra words), and it is worth repeating to a friend because everyone has seen that sticky note.

## Run

```sh
node main.ts          # writes line.txt and prints the punchline
node main.ts --check  # verifies line.txt matches the generated punchline
```

Requires Node 22. No dependencies, no network calls. Deterministic output.

## Files

- `main.ts` — the program (entry point)
- `line.txt` — the generated one-line punchline
- `README.md` — this file
