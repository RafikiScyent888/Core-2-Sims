#!/bin/bash
# verify/all.sh: every check on every page, run from the repository root (needs Playwright and Chromium; not needed to run the site).
#   AAA on painted pixels as each page opens, desk and phone (aaa-detail), then after pressing every tab, button and card (aaa-click),
#   the program footer (footcheck; the dashboard's own footer is a centred block, and Malware Incident Response's report is closed first),
#   nothing under the Easier reading button, the Back bar or a page's own pinned header (covers), nothing wider than a phone or off the
#   left edge (wide), no words hidden by the page's own layout (overlap), nothing fetched from outside the site and no missing file (outside), and the two controls that sat under Easier
#   reading (drive2), Neighboring Routers' Save and Submit (nrdrive). Exits non-zero if any page fails. Pages are listed in verify/pages.txt.
cd "$(dirname "$0")/.." || exit 2
mapfile -t PS < verify/pages.txt; fail=0
for P in index.html "${PS[@]}"; do
  out=$(node verify/aaa-detail.mjs . "$P" both 2>&1); echo "$out" | grep "^== \| x "; echo "$out" | grep -q "^== .*: [1-9][0-9]* of" && fail=1
done
for P in index.html "${PS[@]}"; do
  out=$(node verify/aaa-click.mjs . "$P" 2>&1); echo "$out" | grep "^== \| x "; echo "$out" | grep -q "; [1-9][0-9]* failing" && fail=1
done
OTHER=(); for P in "${PS[@]}"; do [ "$P" = "Malware Incident Response.html" ] || OTHER+=("$P"); done
out=$(node verify/footcheck.mjs . "${OTHER[@]}"; node verify/footcheck.mjs . index.html --any-width; node verify/footcheck.mjs . "Malware Incident Response.html" "--before=.modal-footer .btn-sub")
echo "$out" | grep -v "^ok"; [ "$(echo "$out" | grep -c 'FOOTER FAILURES 0')" = 3 ] || fail=1
out=$(node verify/covers.mjs . index.html "${PS[@]}"); echo "$out" | grep -v ": clear"; echo "$out" | grep -q "COVERED 0" || fail=1
out=$(node verify/overlap.mjs . index.html "${PS[@]}"); echo "$out" | grep -v ": clear"; echo "$out" | grep -q "HIDDEN BY LAYOUT 0" || fail=1
out=$(node verify/wide.mjs . index.html "${PS[@]}"); echo "$out" | grep -v "+0px"; echo "$out" | grep -q "+[1-9]\|LEFT OF THE WINDOW" && fail=1
out=$(node verify/outside.mjs . index.html "${PS[@]}"); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "OUTSIDE FAILURES 0" || fail=1
out=$(node verify/drive2.mjs .); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "DRIVE2 FAILURES 0" || fail=1
out=$(node verify/nrdrive.mjs .); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "NR DRIVE FAILURES 0" || fail=1
echo "ALL CHECKS: $([ $fail = 0 ] && echo PASS || echo FAIL)"; exit $fail
