# NIGHT SHIFT AT THE ARCHIVE

A browser-based, creepypasta-inspired murder mystery for **two players on one screen**.

**Play it:** https://felipe-furtado.github.io/nightshift-archive/

## The premise

It's 2026. You and your partner are contract archivists pulling a remote overnight
shift, digitizing the tape library of **WNCB Channel 9** — a regional Ohio TV station
that went dark in 1997. The terminal is old. The tapes are older. And one of them
is filed where it shouldn't be.

In 1995, master control operator **Edie Carver** fell from the transmitter tower
catwalk. The sheriff called it an accident. The Historical Society would like you
to complete a *cold case addendum*. The tapes have other ideas.

## How to play (2 players, 1 screen)

- **One of you logs in as OPERATOR, the other plays AUDITOR** — each login opens a
  different drawer of the file cabinet (station paperwork vs. people & money).
  Switch users from the menu bar whenever you want; one drives, one takes notes.
- **Search the tape deck by keyword** (Her Story style). Words you read on one
  tape are search terms for the next.
- **Fill in the case file** (Golden Idol style): complete the statements, hit
  VERIFY, and the Society tells you *how many* blanks are right — never which.
- Turn the **ambience on** (♪, top right), lights low. ~45–90 minutes. No jump
  scares, no fail states, saves automatically.

## Tech

Pure static site — vanilla HTML/CSS/JS, no build, no dependencies, no backend.
CRT/glitch effects in CSS, ambience synthesized with the Web Audio API,
progress in `localStorage`. Hosted on GitHub Pages.

## Run locally

Open `index.html` in a browser. That's it.

---

*"what is recorded is not gone"* — Midwest Media Preservation Co-op
