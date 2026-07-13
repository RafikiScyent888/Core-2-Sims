# A+ Core 2 Simulation Lab

A tile-based dashboard for original, performance-based practice simulations (PBQs) covering
CompTIA A+ Core 2 (220-1202) scenarios: application/deployment troubleshooting, help desk
chat exercises, malware incident response, and home/office network configuration labs.

**Educational use only.** This is a self-study practice tool built from original simulation
exercises. It is not affiliated with, endorsed by, or sponsored by CompTIA®. CompTIA and A+
are trademarks of CompTIA, Inc. Always confirm current exam content on comptia.org.

## What's here

Open `index.html` to see the dashboard. Each tile launches one interactive simulation:

| Simulation | What it covers |
|---|---|
| Application Deployment Troubleshooting | Diagnosing a failed software rollout |
| Application Launch Troubleshooting | Fixing an app that won't start |
| Email Threat Classification | Spotting phishing vs. legitimate email |
| Help Desk Chat: Email Issue | Live chat-style support scenario |
| Help Desk Chat: Router Setup | Walking a customer through router setup |
| Malware Incident Response | Full incident-response PBQ |
| Tier 1 Router Support Scenario | Frontline router troubleshooting |
| Wireless Reliability Decision Lab | Diagnosing flaky Wi-Fi coverage |
| WiFi Access Point Configuration | Configuring SSID, security type & channel |
| Port Forwarding Configuration | Setting up a home network correctly |
| Neighboring Routers Configuration | Avoiding channel conflicts between houses |

Several simulations include a PDF answer key (kept alongside the simulation's HTML file) for
instructor review.

## Pause / resume

Every simulation page has a **"← Back to Dashboard"** bar pinned to the top, so a student can
leave at any point and return to the dashboard without losing their place in the overall set.
The dashboard tracks, per device, which simulations are **Not Started**, **In Progress**, or
**Completed** (marked automatically when a simulation's built-in scoring/submit action runs),
shown as a badge on each tile and a progress bar at the top of the page. Progress is stored
in the browser's local storage — it's per-device/per-browser, not a login-based account
system, and can be cleared any time with the "Reset progress" button.

Note: progress tracking remembers *which* simulations have been finished, not mid-simulation
state — each simulation is its own independent exercise, so reopening one after leaving it
mid-way starts that specific simulation over rather than resuming a partially-answered step.

## Structure

```
index.html                                   ← dashboard (start here)
sim-common.js                                ← shared "back to dashboard" bar + progress tracking
Application Deployment Troubleshooting.html
Application Launch Troubleshooting Simulation.html
Email Analysis.html
Help Desk - Email.html
Help Desk - Router.html
Malware Incident Response.html
Tier 1 Router Support Scenario.html
Wireless Reliability Decision Lab.html
Wifi Configuration/
  WifiConfig.html
  (office map image + answer key PDF)
Home Network Configuration/
  Port Forwarding Configuration.html
  (network diagram image + answer key PDF)
Router Configuration/
  Neighoring Routers.html
  (images + answer key PDF)
*_PBQ_Answer_Key*.pdf                        ← instructor answer keys
```

## Hosting on GitHub Pages

1. Push this repo to GitHub (or use the existing repo it was built from).
2. In the repo settings, enable **GitHub Pages** for the branch containing these files (root folder).
3. The dashboard will be live at `https://<username>.github.io/<repo>/`.

No build step, server, or external dependencies are required — everything runs client-side.

## Mobile friendly

The dashboard and simulation pages use responsive layouts and are usable on phones and
tablets, though a few of the network-diagram-based simulations (with hotspot click targets
on an image) are easiest to use on a larger screen.
