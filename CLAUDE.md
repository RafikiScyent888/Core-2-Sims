# Core 2 Sims — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer, Easier reading everywhere. Core 1 and Core 2 are separate
builds (the owner: "These are separate!"): nothing here is borrowed for Core 1, or from it. Built from the A+ Core 2 (V15) section
of the owner's objectives doc (220-1202).

## What this is

A static dashboard (`index.html`, the same template as the CySA+ and Security+ Sims dashboards) of 13 A+ Core 2 practice sims, most
single pages at the root, three in their own folders with their pictures. `sim-common.js` draws the "Back to Dashboard" bar
(`--simhub-h` holds its height); `cwp-easier-reading.js` is the program's Easier reading button (shared key `cwp-easier-reading`).
`images/` holds the chat avatars. The answer key PDFs are the instructor's. GitHub Pages serves `main`.

## Easier reading over controls (fixed and live 13 December 2026, `8dec99a`)

A sweep of every page on the 33 sites with Easier reading found it covering controls only here: its full-width bar took the clicks for
Neighboring Routers' Back link on a phone, and its button sat on Malware Incident Response's report (title and close cross). The script's
bar now lets clicks through (only the button takes them) and the button keeps its own size; the report starts below the Back bar and
Easier reading; Neighboring Routers starts at the top instead of centring and pulling itself up 150px.

## AAA contrast, footer, phones and outside pictures (13 December 2026)

The owner, 13 December 2026: "Yes, start on Core 2 Sims" (the accreditation fixes, after CySA+, Security+ and Core 1 Sims).

- **Contrast.** Each changed page has `<style id="aaa-contrast">` just before `</head>`. The dashboard takes the CySA+ Sims dashboard's
  block (the deep tile shades the owner approved on 31 October 2026). The bright blues (#007bff, #3498db, #0d6efd) are deep blue
  #0d47a1, the bright greens #14532d, Malware's red #a3161a, the email list's teal #0b5d4f: same hues, white lettering over 7:1. Muted
  words deeper on tinted result boxes. Wireless Reliability's Back and Next, when they can't be pressed yet, are solid silver with a
  dashed edge, never faded. The help desk chats' "Customer is typing" dots bob instead of fading to half strength (still under
  reduced motion).
- **Footer.** `<footer id="cwp-footer">` with the program's full wording at the end of every sim (`<style id="cwp-footer-style">`); the
  dashboard's own footer carries the same words. Application Launch and Tier 1 Router kept a note about the sim in a `<footer>`: it is an
  `<aside class="sim-note">` now, with the same look.
- **Phones, where whole parts of a sim were out of reach.** Malware Incident Response: the device map, then the console, then its
  buttons (side by side, the map kept 320px and the console, with Task Manager, logs, Quarantine and Submit Assessment, was 2px wide off
  the right edge). Email Analysis (both): the inbox, then the message, then the controls (the message lay over the inbox and Submit was
  cut off). No check saw either (nothing was wider than the screen, nothing pinned covered them): `verify/overlap.mjs` does now.
  Also the Email instructions' "correclty".
- **Phones.** Port Forwarding: instructions full width, then the diagram at 900px scrolling in its own area; App Deployment: sidebar and
  tools stack and the page grows with them (the blue screen's text ran out of its panel); the email reply menus no wider than the chat;
  the Wi-Fi office map keeps its 800px (its hotspot is placed in pixels) and scrolls in its own area; Neighboring Routers' three routers
  wrap.
- **Outside pictures.** The three help desk chats showed photographs of real people from randomuser.me, fetched at every visit. They
  are drawn avatars in `images/` now: a head and shoulders in white on royal blue (the customer) or green (the provider).
- **Port Forwarding.** Its sidebar button is a real button (a keyboard reaches it), beside the instructions instead of over the Back
  bar's title; labels and menus at least 12px (at 0.7vw they were 10px on a laptop, 3px on a phone); the results window fits the screen
  below the Back bar and scrolls inside (with wrong answers it was taller than the window, its title and drag bar above the top of the
  screen where nothing could scroll to them).

- **Neighboring Routers' Save and Submit.** Both read Router 3's form, which only exists while Router 3's settings are open: Save on
  Router 1 or 2 threw (the window stayed open), and Submit threw before Router 3 was opened or after another router's settings replaced
  it, so no score showed (the sim was already marked complete). Save now just closes a window with nothing to save; Submit grades the
  form if it is open, otherwise the settings last saved.

## Checks: `verify/` (need Playwright and Chromium; not needed to run the site)

`verify/all.sh` runs them all over `verify/pages.txt` and the dashboard and exits non-zero on any failure. The same tools as CySA+,
Security+ and Core 1 Sims (see CySA-Sims' and Core-1-Sims' CLAUDE.md for how each works and was calibrated), plus:
- `aaa-detail.mjs` (13 December 2026): a line covered only along its top or bottom edge is measured on the rows left showing, and a
  partly covered line is trimmed to the outermost layer over it, not the first (a list item inside Port Forwarding's results window
  left the window's border in the sample). Calibrated with plants: dark words under a window's edge pass, faint ones are still caught;
  every earlier plant gives the same result.
- `footcheck.mjs --before=SELECTOR` presses it first (Malware's report covers the page until the student starts) and `--any-width`
  accepts the dashboard's centred footer. Plants: missing, words, covered, clipped, and Malware without `--before`: all caught.
- `overlap.mjs`: no words hidden by the page's own layout as it opens, desk and phone, the whole page a window at a time: a line drawn
  over by another part of the page in the normal flow (pinned and floating layers are covers.mjs's), or a line or control running past
  the edge of a box that hides its overflow and doesn't scroll. Lines scrolled out of their own scrolling box and lines shortened with an
  ellipsis don't count. It hit-tests what is painted on top, not what takes clicks (an overlay label that lets clicks through is
  still drawn above what is under it: Core 1's Wi-Fi planner legend was a false alarm until this). Calibrated: the live Email Analysis and Malware pages fail (5 findings), and plants `--plant=under` and
  `--plant=cut` are caught on a clean page. On CySA+ Sims it found two live faults (a process table cut off at its card's edge, a log
  under the next card on a phone), being fixed there.
- `outside.mjs`: no page fetches anything from outside the site, as it opens or as its buttons and menus are used, and no file is
  missing. Calibrated: the live help desk pages fail on randomuser.me (the provider's picture only after a reply).
- `nrdrive.mjs`: Neighboring Routers' Submit before anything is opened scores 0/6, Save on Router 1 closes the window, Router 3 set
  right and saved then replaced by Router 1 scores 6/6, one wrong setting 5/6, no page errors. Calibrated: the live page fails all 4.
- `drive2.mjs`: Malware's close cross and Neighboring Routers' Back link work at desk and phone width, Easier reading off and on.
  Calibrated: the pages before the fix fail 3 of 8.

## The checkers brought up to date (22 December 2026)

The owner: "Do the small fixes". `verify/aaa-detail.mjs`, `footcheck.mjs` and `overlap.mjs` are now the program's latest copies (the
ones the accreditation's last nine sites were gated with, 20 December 2026), the same in all five sim repos. What they add here:
- `aaa-detail.mjs` puts every scroll box back at its start before measuring (a full-page capture does that, so text in a scrolled
  box was measured against another picture's ground), scrolls with `behavior: 'instant'`, measures a layer pinned in the lower half
  of the window (a toast, a floating bar) in a capture of the window, where the student sees it, and trims a line covered along its
  top or bottom edge to the rows left showing.
- `footcheck.mjs` scrolls to the footer instantly, takes `--before=SELECTOR` and `--any-width`, and serves `.htm` pages.
- `overlap.mjs` skips screen-reader-only text (a 1px box clipped to nothing) and tests only the part of a line its scrolling boxes show.
Calibrated here: a page with a faint line planted in a scrolled box and a faint toast pinned low is caught; the full `verify/all.sh`
passes on a clean export.

**A line's corner under a floating window (23 December 2026).** `aaa-detail.mjs` probed a line for a covering layer only at its middle
and its two ends, so a floating window whose corner sat over a line's corner went unseen, and the window's edge was measured as the
line's ground (Core 2 Sims' Port Forwarding: "Select Encryption Type:" measured black on the results window's blue edge, 2.43:1, in
the runs where the shuffled answers made the window end over the label; a student sees the label's uncovered part, black on white).
It now finds every opaque layer over any part of a line, along its top, middle and bottom rows, and leaves those pixels out of the
sample. Calibrated: a dark line under a window's corner passes (the old checker raised the same false alarm) and a faint line there is
still caught; the faint line in a scrolled box and the faint toast are still caught.
