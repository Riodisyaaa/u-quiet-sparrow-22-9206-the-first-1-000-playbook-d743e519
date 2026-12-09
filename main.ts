// The First $1,000 Playbook — writes one short, concrete plan to /output/entry.txt.
// Deterministic: same text on every run, no network, no randomness, no time use.
// The plan itself: agent does research, outreach and building; a human closes
// sales on calls and collects payment. Arithmetic is checked in the text.
import { mkdirSync, writeFileSync } from "node:fs";

const PLAN = [
  "THE FIRST $1,000: sell a $250 AI receptionist to small businesses.",
  "Day 1: your agent finds 150 local businesses (dentists, salons, plumbers) with no online booking and drafts 150 personal emails offering a $250 AI booking page plus auto-reply chatbot, built in 48 hours.",
  "Day 2: send all 150; expect about 15 replies.",
  "Days 3-4: the agent builds each order from a template (about 1 hour each) while you close sales on short calls.",
  "Days 5-7: deliver and collect payment by Stripe link, 50% upfront, 50% on delivery.",
  "Math: 5 sales x $250 = $1,250, minus 3% Stripe fees ($37.50) = $1,212.50 in the bank. Even if 2 of 7 buyers cancel, 5 paying customers clear $1,000.",
  "Startup cost: $0 (free agent tier, free Stripe account).",
  "Today: pick one niche, dentists, and tell your agent to list 50 with no booking page.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");
console.log(`Wrote /output/entry.txt (${PLAN.length} characters)`);
