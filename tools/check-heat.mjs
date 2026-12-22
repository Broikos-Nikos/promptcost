/**
 * The colour means something.
 *
 *   npm run check:heat
 *
 * `check:page` reads every cell's computed colour out of the browser and holds
 * it to `heat()` and `tint()`, the same functions the page paints with. That is
 * the right check for the question it asks, which is whether the page paints
 * what the library says. It cannot ask whether the library says anything: make
 * `heat` return a constant and the page goes one flat colour, the legend stays
 * correct because it is painted from the same stops, and that gate still passes
 * because both sides of its comparison moved together.
 *
 * A mutation campaign on 2026-12-22 showed it: 121 single edits to
 * `src/lib/density.mjs`, 50 caught. Every edit to the money arithmetic died,
 * which is the half of this page that makes a claim in currency. The ones that
 * lived were in `heat`, `tint` and `TINT_STOPS`, for that reason.
 *
 * So this file asserts what the colour is for, rather than what it currently is:
 *
 *   monotone    denser text is hotter, over the whole scale, strictly
 *   ends        the scale's dense end is 1 and its sparse end is 0
 *   clamped     outside the scale it stops rather than running past
 *   distinct    the committed documents actually paint a range of colours
 *
 * `distinct` is the one `check:page` cannot have and the reason this file
 * exists. The page's argument is that you can see where the tokens are; a map
 * of one colour makes that argument without evidence, and nothing before this
 * would have noticed.
 *
 * Note what is not asserted: which colours. `TINT_STOPS` is a design decision
 * and there is no correct answer to hold it to. The claim a reader relies on is
 * that the legend describes the map, and that one is structural, because both
 * are painted from the same array. Mutating a stop changes what you see and
 * makes nothing false, so those survivors are not gaps and are not treated as
 * any.
 *
 * Method borrowed, not installed: Trail of Bits' `mutation-testing` and
 * `property-based-testing` skills, downloaded to a temporary folder on
 * 2026-12-22, audited, read and applied.
 */
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { heat, rateByLine } from '../src/lib/density.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const data = JSON.parse(readFileSync(resolve(root, 'src/generated/density.json'), 'utf8'))

let failed = 0
const fail = (what, detail) => {
  failed++
  console.error(`FAIL  ${what}`)
  if (detail) console.error(`      ${detail}`)
}

const scale = data.scale

/* monotone: walk the scale and require it to fall the whole way, with no flat step. */
const STEPS = 200
const walk = []
for (let i = 0; i <= STEPS; i++) {
  const charsPerToken = scale.low + ((scale.high - scale.low) * i) / STEPS
  walk.push([charsPerToken, heat(charsPerToken, scale)])
}
const flat = walk.filter(([, h], i) => i > 0 && h >= walk[i - 1][1])
if (flat.length > 0) {
  fail(
    `heat does not fall across its own scale: ${flat.length} of ${STEPS} steps are level or rising`,
    `from ${scale.low} to ${scale.high} characters a token it goes ${walk[0][1]} to ${walk[STEPS][1]}, and denser text has to be hotter at every step or the colour is not a reading of the rate`,
  )
}

/* ends: the scale's own ends are the ends of the ramp. */
if (heat(scale.low, scale) !== 1) {
  fail(`the dense end of the scale is ${heat(scale.low, scale)} and not 1`, `${scale.low} characters a token is the hottest the legend offers`)
}
if (heat(scale.high, scale) !== 0) {
  fail(`the sparse end of the scale is ${heat(scale.high, scale)} and not 0`, `${scale.high} characters a token is the coolest the legend offers`)
}

/*
 * nothing: a region with no tokens is not the densest text in the document.
 *
 * `heat` guards `charsPerToken <= 0` and returns 0. Flipping that to 1 passed
 * the first version of this file, because 1 is inside the ramp and every other
 * check here walks the scale rather than the guard. It paints every empty line
 * the hottest colour on the page, which is the opposite of what it means, and
 * `check:page` cannot see it either because it compares against this same
 * function. A guard is a decision and gets a line of its own.
 */
for (const empty of [0, -1, -12.5]) {
  const h = heat(empty, scale)
  if (h !== 0) {
    fail(`heat(${empty}) is ${h} and not 0`, 'a region with no tokens in it is not the densest text in the document, and this paints it the hottest colour on the page')
  }
}

/* clamped: past either end it stops. A value outside [0, 1] paints a colour the legend does not contain. */
for (const outside of [scale.low / 2, scale.low - 0.01, scale.high + 0.01, scale.high * 2, 0, -1]) {
  const h = heat(outside, scale)
  if (!Number.isFinite(h) || h < 0 || h > 1) {
    fail(`heat(${outside}) is ${h}, outside the ramp`, 'the legend only describes 0 to 1, so anything else is a colour with no key')
  }
}

/*
 * distinct: the committed documents paint a range, not a wash.
 *
 * A fifth of the ramp is the floor. The committed documents span 0.6 and more
 * at the line grain, so this is far below what a working map produces and far
 * above what a constant one does, which is zero.
 */
const SPREAD_AT_LEAST = 0.2
for (const doc of data.documents) {
  const grains = doc.grains ?? {}
  for (const [grain, body] of Object.entries(grains)) {
    const rates = (body.regions ?? []).map((r) => r.charsPerToken).filter((r) => r > 0)
    if (rates.length < 2) continue
    const heats = rates.map((r) => heat(r, scale))
    const spread = Math.max(...heats) - Math.min(...heats)
    if (spread < SPREAD_AT_LEAST) {
      fail(
        `${doc.id} at the ${grain} grain paints ${spread.toFixed(3)} of the ramp across ${rates.length} regions`,
        `the page's argument is that you can see where the tokens are, and a map inside ${SPREAD_AT_LEAST} of one colour does not show it`,
      )
    }
  }
}

/* And the line rates the map is actually drawn from, which is a different path through the same library. */
for (const doc of data.documents) {
  const body = doc.grains?.line
  if (!body) continue
  const perLine = rateByLine(body.regions ?? [], doc.lines ?? 0)
  const live = perLine.filter((r) => r > 0)
  if (live.length < 2) continue
  const heats = live.map((r) => heat(r, scale))
  const spread = Math.max(...heats) - Math.min(...heats)
  if (spread < SPREAD_AT_LEAST) {
    fail(`${doc.id} paints ${spread.toFixed(3)} of the ramp down its ${live.length} live lines`, 'this is the array the map is drawn from, cell by cell')
  }
}

if (failed > 0) {
  console.error('\nA colour nobody can read a rate from is a decoration. The page says you can see where the tokens are.')
  process.exit(1)
}

const first = data.documents[0]
const lineRates = rateByLine(first.grains?.line?.regions ?? [], first.lines ?? 0).filter((r) => r > 0)
const lineHeats = lineRates.map((r) => heat(r, scale))
console.log(
  `  ok      heat falls from 1 to 0 across ${scale.low} to ${scale.high} characters a token, clamps outside it, ` +
    `and paints ${(Math.max(...lineHeats) - Math.min(...lineHeats)).toFixed(2)} of the ramp down ${first.id}`,
)
console.log('heat: the colour is a reading of the rate, not a decoration')
