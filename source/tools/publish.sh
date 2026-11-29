#!/bin/bash
# usage: publish.sh "commit subject"
set -e
cd /home/claude && python3 tools/build.py | grep lang
cd test; node langsearch.js >/dev/null || { echo "LANG SEARCH FAILED"; exit 1; }; node langhold.js >/dev/null || { echo "LANG HOLDOUT FAILED"; exit 1; }; node dgfit.js fr de >/dev/null || { echo "DIAGRAM FIT FAILED"; exit 1; }; node dgleft.js >/dev/null || { echo "DIAGRAM LABELS LEFT IN ENGLISH"; exit 1; }; node priortest.js >/dev/null || { echo "STATISTICS PRIOR LOWERED SEARCH QUALITY"; exit 1; }; node stats_ui.js >/dev/null 2>&1 || { echo "STATISTICS UI FAILED"; exit 1; }; node stats_online.js >/dev/null 2>&1 || { echo "STATISTICS ONLINE MODE FAILED"; exit 1; }; node nocrash.js >/dev/null 2>&1 || { echo "NON-CRASH TEST FAILED"; exit 1; }; node obdx.js >/dev/null 2>&1 || { echo "FAULT CODE EXPLANATIONS FAILED"; exit 1; }; node report.js >/dev/null 2>&1 || { echo "REPORT / PDF FAILED"; exit 1; }; node parts.js >/dev/null 2>&1 || { echo "PARTS LINKS FAILED"; exit 1; }; node fit.js >/dev/null 2>&1 || { echo "ENERGY/GEARBOX FILTER FAILED"; exit 1; }; node searchtest.js | sed -n 2p
cd /home/claude/mechmaster
find . -mindepth 1 -maxdepth 1 ! -name .git ! -name README.md -exec rm -r {} +
cp -r /home/claude/dist/. . && mkdir -p source tests && cp -r /home/claude/src /home/claude/tools source/ && rm -rf source/tools/__pycache__
(cd /home/claude/test && cp *.js *.json /home/claude/mechmaster/tests/); rm -f tests/package-lock.json
git add -A
git commit -q -m "$1" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Jfsn5uq4rmupebfR1XWNob"
git -c push.negotiate=true push -q origin main && git log --oneline -1
