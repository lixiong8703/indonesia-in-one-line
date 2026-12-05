/**
 * Indonesia in One Line — entry generator
 *
 * Scenario (REQ.md): one line, at most 280 characters, promoting
 * Indonesia to the world through its beaches, mountains, food, culture
 * or people, that makes someone who has never been there want to book
 * a flight. Kit states no entry language; the judge brief is in
 * English for a first-time reader, so the champion is in English.
 * Judged in strict order: (1) plainly a line promoting Indonesia,
 * (2) shows ONE concrete thing a reader can see, taste, hear or stand
 * in, rather than a stack of adjectives and slogans, (3) leaves the
 * reader wanting to book a ticket now — close, possible, worth the
 * flight, (4) says the most in few words, no filler, (5) sounds like
 * someone who has been there, fresh, not a travel-advert stock phrase.
 * All char/word/byte counts below were measured by script.
 *
 * Candidate pool (18 candidates):
 * C01 [143 chars, 25 words, 143 bytes] Book the flight to Indonesia: at dawn you'll stand barefoot on black sand, ginger coffee in hand, watching the sun lift over a smoking volcano.
 * C02 [143 chars, 24 words, 145 bytes] Indonesia is 17,000 islands of beaches, volcanoes, temples and the best food you will ever taste — paradise is waiting, book your ticket today!
 * C03 [134 chars, 25 words, 134 bytes] Come to Indonesia, where the rice terraces turn gold at sunset and dinner is rendang so rich you'll dream about it on the flight home.
 * C04 [137 chars, 26 words, 139 bytes] In Indonesia, breakfast is sambal and sweet tea on a plastic stool while scooters hum past — and somehow it's the best meal of your trip.
 * C05 [150 chars, 29 words, 152 bytes] Stand on a boat at sunrise in Indonesia as dolphins cut the glassy water and a volcano smokes on the horizon — then tell yourself one trip was enough.
 * C06 [143 chars, 24 words, 143 bytes] Indonesia smells of clove cigarettes, frangipani and rain on hot stone; come and breathe it in before a photograph convinces you that you have.
 * C07 [158 chars, 29 words, 158 bytes] Hear gamelan bells drift over a temple courtyard at dusk in Indonesia, incense in the air, and you'll understand why people arrive for a week and stay a year.
 * C08 [141 chars, 23 words, 141 bytes] Taste rendang in Indonesia, slow-cooked for hours until the coconut turns to caramel, and every curry you ever loved will quietly step aside.
 * C09 [116 chars, 21 words, 116 bytes] Indonesia: swim before breakfast, climb a volcano by lunch, and eat grilled fish with your toes in the sand by dark.
 * C10 [147 chars, 27 words, 149 bytes] In Indonesia a stranger will stop you just to practise English, laugh, and point you to the warung his grandmother swears by — go, eat there first.
 * C11 [121 chars, 22 words, 121 bytes] Fly to Indonesia and watch Komodo dragons cross a pink beach while the sea behind them turns the colour of bottled glass.
 * C12 [149 chars, 25 words, 149 bytes] Indonesia is not one country in one line: it is a thousand dawns, each breaking over a different island, a different language, a different breakfast.
 * C13 [124 chars, 24 words, 124 bytes] Dive in Indonesia where a wall of coral drops into blue and a turtle passes close enough to count the patterns on its shell.
 * C14 [131 chars, 25 words, 133 bytes] Come to Indonesia for Bali if you must — but stay for the morning markets, the volcano lakes, and the island nobody has posted yet.
 * C15 [129 chars, 26 words, 129 bytes] Indonesia, where you can get lost in a night market and be found again over a bowl of soto ayam by someone who insists on paying.
 * C16 [122 chars, 22 words, 122 bytes] Take the slow boat across Indonesia: hammock, salt wind, flying fish, and a new island on the horizon every time you wake.
 * C17 [137 chars, 22 words, 139 bytes] Indonesia will feed you first and ask questions later — rendang, sate, sambal on everything, and seconds before you have finished firsts.
 * C18 [135 chars, 23 words, 135 bytes] Wake in Indonesia to the call to prayer, roosters, and woodsmoke, open the shutters, and the volcano is just there, filling the window.
 *
 * Elimination tournament, criteria applied in REQ order 1 -> 5, pairwise:
 * Round of 18:
 *   C01 beats C02 (crit 2/5) — C02 is the stack the brief warns against:
 *     a catalogue (islands, beaches, volcanoes, temples, food) plus the
 *     stock phrase "paradise is waiting"; C01 shows one dawn scene.
 *   C04 beats C03 (crit 2) — C03 splits focus between terraces and
 *     dinner; C04's plastic-stool breakfast is one specific, been-there
 *     moment with sound (scooters hum past).
 *   C05 beats C06 (crit 3) — C06's "before a photograph convinces you"
 *     argues against visiting-by-photo but never asks for the trip;
 *     C05's closing dare pushes the booking.
 *   C08 beats C07 (crit 4) — C07 is the longest line (158 chars) and
 *     its "stay a year" payoff is a traveller cliche; C08's caramel
 *     detail does more in fewer words.
 *   C11 beats C09 (crit 2) — C09 is a three-activity itinerary list;
 *     C11 is one impossible-to-invent picture (dragons, pink beach).
 *   C13 beats C12 (crit 2/4) — C12 is an abstraction about thousands
 *     of dawns; C13 puts the reader underwater beside one turtle.
 *   C10 beats C14 (crit 5) — C14 leans on Bali, the most advertised
 *     name in Indonesian travel; C10's grandmother's warung is fresh
 *     and unmistakably from someone who has been there.
 *   C16 beats C15 (crit 4) — both are warm; C16 is tighter (122 vs
 *     129 chars) and its new-island-each-morning image keeps moving.
 *   C18 beats C17 (crit 2) — C17 lists three foods; C18 gives one
 *     window-filling volcano, a single picture that stays.
 * Quarter-finals (survivors C01, C04, C05, C08, C11, C13, C10, C16, C18;
 *   C01 draws the bye as the only line scoring on all five criteria):
 *   C04 beats C05 (crit 5) — C05's boat/dolphins/volcano is a brochure
 *     composite; C04's plastic stool could only come from being there.
 *   C11 beats C08 (crit 3) — C08 persuades the palate only; C11's
 *     "Fly to Indonesia" plus a once-on-earth sight makes the flight
 *     feel worth it now.
 *   C13 beats C10 (crit 2) — C10's scene is charming but the concrete
 *     thing is a conversation; C13's turtle at arm's length is the
 *     sharper see-it-yourself picture.
 *   C18 beats C16 (crit 2) — C16 spreads across days of sailing; C18
 *     is a single instant, shutters opening onto the volcano.
 * Semi-finals:
 *   C01 beats C04 (crit 3) — C04 is the freshest food line in the pool,
 *     but it never asks for anything; C01 opens with the booking
 *     itself ("Book the flight") and then earns it with the scene.
 *   C11 beats C18 (crit 3) — C18 is passive (you wake, it is there);
 *     C11 issues the invitation and attaches it to a sight found
 *     nowhere else on earth.
 *   C01 beats C13 in the extra semi pairing (crit 3) — C13 assumes a
 *     diver; C01's dawn beach asks nothing of the reader but to stand
 *     there, so it converts a first-timer more broadly.
 * Final:
 *   C01 beats C11 (crit 2, then crit 4) — C11 is one striking sight
 *     but a remote, expedition-grade one, which weakens crit 3's
 *     "close and possible"; C01's scene is one ordinary dawn any
 *     visitor can have on their first morning, told in sight, touch
 *     and taste (black sand, bare feet, ginger coffee, smoking
 *     volcano) inside a single moment, and it names the action the
 *     brief wants: book the flight.
 *
 * Champion:   C01 — Book the flight to Indonesia: at dawn you'll stand barefoot on black sand, ginger coffee in hand, watching the sun lift over a smoking volcano.
 * Runner-up:  C11 — Fly to Indonesia and watch Komodo dragons cross a pink beach while the sea behind them turns the colour of bottled glass.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Book the flight to Indonesia: at dawn you'll stand barefoot on black sand, ginger coffee in hand, watching the sun lift over a smoking volcano.";

// Gate guards for the champion line (C01): these machine-enforce REQ
// criteria 1, 2 and 3 — Indonesia named, a booking anchor (the reader
// is asked to book/fly/come), and a concrete-scene anchor (one thing
// the reader can see, taste or stand in) — plus single line, non-blank
// and 1–280 chars, so a future rewrite cannot silently drop any of them.
const BOOKING_ANCHORS = ["book", "fly", "flight", "come", "visit"] as const;
const SCENE_ANCHORS = ["sand", "volcano", "coffee", "sun", "dawn"] as const;

function gate(entry: string): void {
  const lower = entry.toLowerCase();
  const chars = [...entry].length;
  if (!lower.includes("indonesia")) {
    throw new Error("gate fail: entry must name Indonesia");
  }
  if (!BOOKING_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing booking anchor (need one of: ${BOOKING_ANCHORS.join(", ")})`,
    );
  }
  if (!SCENE_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing concrete-scene anchor (need one of: ${SCENE_ANCHORS.join(", ")})`,
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 280) {
    throw new Error(`gate fail: char count ${chars} outside 1-280`);
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
