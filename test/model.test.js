import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  TRAITS, TRAIT_IDS, POLES, DOMINANT_TRAITS, TEMPERAMENTS, TEMPERAMENT_IDS, INTERIM_NORMS, DOUBLE_GAP,
  BRIGHT_Z, BORDER_Z, NEUTRAL_Z, SCALE_MIN, SCALE_MAX,
  zScores, temperament, dominant, portrait,
} from '../public/js/model.js';
import { ATTACHMENT_IDS } from '../public/js/archetypes.js';

const z = (O, C, E, A, N) => ({ O, C, E, A, N });

test('five Big Five traits, each with a high and a low pole that exist in POLES', () => {
  assert.deepEqual([...TRAIT_IDS].sort(), ['A', 'C', 'E', 'N', 'O']);
  for (const id of TRAIT_IDS) {
    const t = TRAITS[id];
    assert.ok(POLES[t.high] && POLES[t.low], `poles of ${id}`);
    assert.equal(POLES[t.high].trait, id);
    assert.equal(POLES[t.high].sign, 1);
    assert.equal(POLES[t.low].sign, -1);
  }
});

test('every pole and temperament has strength, weakness and growth text (used in reels and products)', () => {
  for (const item of [...Object.values(POLES), ...Object.values(TEMPERAMENTS)]) {
    for (const field of ['name', 'strength', 'weakness', 'growth']) {
      assert.equal(typeof item[field], 'string', field);
      assert.ok(item[field].trim().length > 0, `${item.name}.${field}`);
    }
  }
});

test('the dominant is chosen from openness, conscientiousness and agreeableness only', () => {
  assert.deepEqual([...DOMINANT_TRAITS].sort(), ['A', 'C', 'O']);
});

test('zScores normalises raw 1..5 means with the norms', () => {
  const raw = { O: 3, C: 3, E: 3, A: 3, N: 3 };
  const norms = Object.fromEntries(TRAIT_IDS.map((id) => [id, { mean: 3, sd: 0.5 }]));
  assert.deepEqual(zScores(raw, norms), { O: 0, C: 0, E: 0, A: 0, N: 0 });
  assert.equal(zScores({ ...raw, E: 4 }, norms).E, 2);
});

test('zScores uses the interim norms by default and rejects bad input', () => {
  const raw = Object.fromEntries(TRAIT_IDS.map((id) => [id, INTERIM_NORMS[id].mean]));
  for (const v of Object.values(zScores(raw))) assert.equal(v, 0);
  assert.throws(() => zScores({ O: 3, C: 3, E: 3, A: 3 }), RangeError);
  assert.throws(() => zScores({ O: 3, C: 3, E: 3, A: 3, N: Number.NaN }), RangeError);
  assert.throws(() => zScores({ O: 3, C: 3, E: 3, A: 3, N: 6 }), RangeError);
});

test('temperament is the quadrant of extraversion and emotional stability (Eysenck)', () => {
  assert.equal(temperament(z(0, 0, 1, 0, -1)).id, 'sanguine');
  assert.equal(temperament(z(0, 0, 1, 0, 1)).id, 'choleric');
  assert.equal(temperament(z(0, 0, -1, 0, 1)).id, 'melancholic');
  assert.equal(temperament(z(0, 0, -1, 0, -1)).id, 'phlegmatic');
  assert.deepEqual([...TEMPERAMENT_IDS].sort(), ['choleric', 'melancholic', 'phlegmatic', 'sanguine']);
});

test('temperament reports energy, stability and whether the person sits near a border', () => {
  const t = temperament(z(0, 0, 0.8, 0, -0.1));
  assert.equal(t.energy, 0.8);
  assert.equal(t.stability, 0.1);
  assert.equal(t.nearBorder, true);
  assert.equal(temperament(z(0, 0, 1, 0, -1)).nearBorder, false);
});

test('a clear lead gives one dominant pole, bright when strong', () => {
  const d = dominant(z(1.5, 0.2, 3, 0.1, 3));
  assert.equal(d.primary, TRAITS.O.high);
  assert.equal(d.secondary, null);
  assert.equal(d.strength, 'bright');
});

test('a low pole can dominate, moderate when not far from the norm', () => {
  const d = dominant(z(0.1, -0.8, 0, 0.1, 0));
  assert.equal(d.primary, TRAITS.C.low);
  assert.equal(d.strength, 'moderate');
});

test('a lead smaller than DOUBLE_GAP gives a double dominant', () => {
  const d = dominant(z(1.2, 0, 0, -1.2 + DOUBLE_GAP / 2, 0));
  assert.equal(d.strength, 'double');
  assert.equal(d.primary, TRAITS.O.high);
  assert.equal(d.secondary, TRAITS.A.low);
});

test('extraversion and stability never become the dominant (they are the temperament)', () => {
  const d = dominant(z(0.6, 0.3, 3, 0, -3));
  for (const pole of [d.primary, d.secondary]) assert.ok(['O', 'C', 'A'].includes(POLES[pole].trait));
});

test('a flat profile is balanced: no dominant at all', () => {
  for (const zs of [z(0, 0, 0, 0, 0), z(0.1, -0.2, 2, 0.05, 1), z(NEUTRAL_Z - 0.01, 0, 0, 0, 0)]) {
    const d = dominant(zs);
    assert.equal(d.strength, 'balanced');
    assert.equal(d.primary, null);
    assert.equal(d.secondary, null);
  }
  assert.equal(portrait({ O: 3, C: 3, E: 3, A: 3, N: 3 }).dominant.strength, 'balanced');
});

test('boundaries: exactly NEUTRAL_Z, DOUBLE_GAP and BRIGHT_Z count as reached', () => {
  assert.notEqual(dominant(z(NEUTRAL_Z, 0, 0, 0, 0)).strength, 'balanced');
  assert.equal(dominant(z(0.8, 0.3, 0, 0, 0)).strength, 'moderate'); // gap 0.5 with float noise
  assert.equal(dominant(z(BRIGHT_Z, 0, 0, 0, 0)).strength, 'bright');
  assert.equal(dominant(z(BRIGHT_Z - 0.01, 0, 0, 0, 0)).strength, 'moderate');
});

test('ties keep the O, C, A order', () => {
  const d = dominant(z(-1, 1, 0, 1, 0));
  assert.equal(d.strength, 'double');
  assert.equal(d.primary, TRAITS.O.low);
  assert.equal(d.secondary, TRAITS.C.high);
});

test('temperament: zero counts as energetic and stable, no -0, border at BORDER_Z', () => {
  const t = temperament(z(0, 0, -0, 0, 0));
  assert.equal(t.id, 'sanguine');
  assert.ok(Object.is(t.energy, 0) && Object.is(t.stability, 0));
  assert.equal(temperament(z(0, 0, BORDER_Z, 0, -1)).nearBorder, false);
  assert.equal(temperament(z(0, 0, BORDER_Z - 0.01, 0, -1)).nearBorder, true);
});

test('temperament and dominant reject missing or non-finite z-scores', () => {
  for (const fn of [temperament, dominant]) {
    assert.throws(() => fn({}), RangeError);
    assert.throws(() => fn(z(0, 0, 1, 0, Number.NaN)), RangeError);
    assert.throws(() => fn(null), RangeError);
  }
});

test('zScores: scale bounds are inclusive, other keys ignored, any missing trait rejected', () => {
  const raw = { O: SCALE_MIN, C: SCALE_MAX, E: 3, A: 3, N: 3, extra: 99 };
  assert.deepEqual(Object.keys(zScores(raw)).sort(), ['A', 'C', 'E', 'N', 'O']);
  assert.throws(() => zScores({ ...raw, O: 0.99 }), RangeError);
  assert.throws(() => zScores({ ...raw, C: 5.01 }), RangeError);
  for (const id of TRAIT_IDS) {
    const { [id]: _drop, ...rest } = raw;
    assert.throws(() => zScores(rest), RangeError, id);
  }
  assert.throws(() => zScores(null), RangeError);
});

test('zScores rejects broken norms', () => {
  const raw = { O: 3, C: 3, E: 3, A: 3, N: 3 };
  const good = Object.fromEntries(TRAIT_IDS.map((id) => [id, { mean: 3, sd: 1 }]));
  assert.throws(() => zScores(raw, { ...good, N: undefined }), RangeError);
  assert.throws(() => zScores(raw, { ...good, N: { mean: 3, sd: 0 } }), RangeError);
  assert.throws(() => zScores(raw, { ...good, N: { mean: Number.NaN, sd: 1 } }), RangeError);
});

test('model tables are deeply frozen', () => {
  for (const item of [TRAITS.O, POLES.warmth, TEMPERAMENTS.sanguine, INTERIM_NORMS.O]) assert.ok(Object.isFrozen(item));
});

test('portrait combines temperament, dominant and attachment without mutating input', () => {
  const raw = { O: 4.5, C: 3, E: 4, A: 3, N: 2 };
  const frozen = Object.freeze({ ...raw });
  const p = portrait(frozen, { attachment: 'secure' });
  assert.equal(p.temperament.id, 'sanguine');
  assert.equal(p.dominant.primary, TRAITS.O.high);
  assert.equal(p.attachment, 'secure');
  assert.deepEqual(Object.keys(p.z).sort(), ['A', 'C', 'E', 'N', 'O']);
});

test('portrait accepts every attachment style and rejects unknown ones', () => {
  const raw = { O: 3, C: 3, E: 3, A: 3, N: 3 };
  for (const id of ATTACHMENT_IDS) assert.equal(portrait(raw, { attachment: id }).attachment, id);
  assert.throws(() => portrait(raw, { attachment: 'chaotic' }), RangeError);
  assert.throws(() => portrait(raw, { attachment: Symbol('x') }), RangeError);
  assert.equal(portrait(raw).attachment, null);
  assert.equal(portrait(raw, null).attachment, null);
});

test('portrait uses custom norms and returns fresh objects', () => {
  const raw = { O: 4, C: 3, E: 3, A: 3, N: 3 };
  const norms = Object.fromEntries(TRAIT_IDS.map((id) => [id, { mean: 4, sd: 1 }]));
  assert.equal(portrait(raw, { norms }).z.O, 0);
  assert.notEqual(portrait(raw).z, portrait(raw).z);
});
