import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ITEMS, FORMS, FORM_IDS, formItems, scoreTraits, RESULT_VERSION, toSaved, fromSaved } from '../public/js/bigfive.js';
import { TRAIT_IDS, portrait } from '../public/js/model.js';

test('the full form has the 50 IPIP Big-Five markers: 10 per trait, each with Russian text and the English source', () => {
  assert.equal(ITEMS.length, 50);
  for (const id of TRAIT_IDS) assert.equal(ITEMS.filter((i) => i.trait === id).length, 10, id);
  for (const item of ITEMS) {
    assert.ok([1, -1].includes(item.key));
    assert.ok(item.ru.trim().length > 3 && item.en.trim().length > 3);
  }
  assert.equal(new Set(ITEMS.map((i) => i.id)).size, 50);
  assert.equal(new Set(ITEMS.map((i) => i.en)).size, 50);
});

test('keying follows the IPIP key: positive and negative counts per trait', () => {
  const keyed = (t, k) => ITEMS.filter((i) => i.trait === t && i.key === k).length;
  assert.deepEqual([keyed('E', 1), keyed('E', -1)], [5, 5]);
  assert.deepEqual([keyed('A', 1), keyed('A', -1)], [6, 4]);
  assert.deepEqual([keyed('C', 1), keyed('C', -1)], [6, 4]);
  assert.deepEqual([keyed('N', 1), keyed('N', -1)], [8, 2]); // N scored as neuroticism: IPIP stability "-" items are N "+"
  assert.deepEqual([keyed('O', 1), keyed('O', -1)], [7, 3]);
});

test('the quick form is exactly the Mini-IPIP selection (Donnellan et al., 2006)', () => {
  const mini = [
    'Am the life of the party.', "Don't talk a lot.", 'Talk to a lot of different people at parties.', 'Keep in the background.',
    "Sympathize with others' feelings.", "Am not interested in other people's problems.", "Feel others' emotions.", 'Am not really interested in others.',
    'Get chores done right away.', 'Often forget to put things back in their proper place.', 'Like order.', 'Make a mess of things.',
    'Have frequent mood swings.', 'Am relaxed most of the time.', 'Get upset easily.', 'Seldom feel blue.',
    'Have a vivid imagination.', 'Am not interested in abstract ideas.', 'Have difficulty understanding abstract ideas.', 'Do not have a good imagination.',
  ];
  assert.deepEqual(formItems('quick').map((i) => i.en).sort(), [...mini].sort());
});

test('every Russian item is gender-neutral (no past tense or short adjectives with a gender ending)', () => {
  // \b is ASCII-only in JS, so word borders are spelled out with Unicode letter classes.
  const gendered = /(?<!\p{L})(был|была|сделал|сделала|готов|готова|рад|рада|уверен|уверена|подготовлен|подготовлена|\p{L}+лся|\p{L}+лась)(?!\p{L})/iu;
  assert.match('Я всегда готов.', gendered); // the guard itself works
  assert.match('Я подготовлена к делу.', gendered);
  for (const item of ITEMS) assert.doesNotMatch(item.ru, gendered, item.id);
  for (const item of ITEMS) assert.ok(TRAIT_IDS.includes(item.trait));
});

test('the quick form is the Mini-IPIP: 4 items per trait, all from the full form', () => {
  const quick = formItems('quick');
  assert.equal(quick.length, 20);
  for (const id of TRAIT_IDS) assert.equal(quick.filter((i) => i.trait === id).length, 4, id);
  for (const item of quick) assert.ok(ITEMS.includes(item));
  assert.deepEqual([...FORM_IDS].sort(), ['full', 'quick']);
  assert.equal(formItems('full').length, 50);
  assert.equal(FORMS.full.items.length, 50);
});

test('items are interleaved so neighbours measure different traits', () => {
  for (const form of FORM_IDS) {
    const items = formItems(form);
    for (let i = 1; i < items.length; i++) assert.notEqual(items[i].trait, items[i - 1].trait, `${form} #${i}`);
  }
});

test('scoreTraits: all "agree" answers give the midpoint only where keying is balanced', () => {
  const items = formItems('full');
  const traits = scoreTraits('full', items.map(() => 5));
  assert.equal(traits.E, 3); // 5 + and 5 - items
  assert.ok(traits.N > 3); // 8 + vs 2 -
});

test('scoreTraits reverses negative items and returns means 1..5', () => {
  const items = formItems('quick');
  const answers = items.map((i) => (i.key === 1 ? 5 : 1));
  const traits = scoreTraits('quick', answers);
  for (const id of TRAIT_IDS) assert.equal(traits[id], 5, id);
  const low = scoreTraits('quick', items.map((i) => (i.key === 1 ? 1 : 5)));
  for (const id of TRAIT_IDS) assert.equal(low[id], 1, id);
});

test('scoreTraits computes the exact mean for mixed answers', () => {
  const items = formItems('quick');
  // E items in the quick form: two + and two -; answers 4, 2 on + and 2, 4 on - -> 4, 2, 4, 2 -> mean 3
  const answers = items.map(() => 3);
  const e = items.map((it, i) => ({ it, i })).filter(({ it }) => it.trait === 'E');
  const plus = e.filter(({ it }) => it.key === 1);
  const minus = e.filter(({ it }) => it.key === -1);
  answers[plus[0].i] = 5; answers[plus[1].i] = 4; answers[minus[0].i] = 1; answers[minus[1].i] = 3;
  assert.equal(scoreTraits('quick', answers).E, (5 + 4 + 5 + 3) / 4);
});

test('scoreTraits rejects sparse arrays, strings, NaN and Infinity', () => {
  const n = formItems('quick').length;
  assert.throws(() => scoreTraits('quick', new Array(n)), RangeError);
  for (const bad of ['3', Number.NaN, Number.POSITIVE_INFINITY, undefined]) {
    assert.throws(() => scoreTraits('quick', [...Array(n - 1).fill(3), bad]), RangeError, String(bad));
  }
});

test('toSaved copies only the five traits and refuses results that would not load', () => {
  const traits = { O: 4, C: 3, E: 2, A: 4, N: 3, junk: 1 };
  const saved = toSaved({ form: 'full', traits });
  assert.deepEqual(Object.keys(saved.traits).sort(), ['A', 'C', 'E', 'N', 'O']);
  assert.equal(saved.attachment, null);
  traits.O = 1;
  assert.equal(saved.traits.O, 4);
  assert.throws(() => toSaved({ form: 'quick', traits: {} }), RangeError);
  assert.throws(() => toSaved({ form: 'quick', traits: { O: 3, C: 3, E: 3, A: 3, N: 3 }, attachment: 'chaotic' }), RangeError);
});

test('fromSaved rejects non-object traits, string versions and bad values, and drops extra keys', () => {
  const traits = { O: 4, C: 3, E: 2, A: 4, N: 3 };
  assert.equal(fromSaved({ v: '2', form: 'full', traits }), null);
  assert.equal(fromSaved({ v: RESULT_VERSION, form: 'full', traits: [4, 3, 2, 4, 3] }), null);
  for (const bad of [Number.NaN, Number.POSITIVE_INFINITY, '4', undefined]) {
    assert.equal(fromSaved({ v: RESULT_VERSION, form: 'full', traits: { ...traits, O: bad } }), null, String(bad));
  }
  assert.deepEqual(Object.keys(fromSaved({ v: RESULT_VERSION, form: 'full', traits: { ...traits, x: 1 } }).traits).sort(), ['A', 'C', 'E', 'N', 'O']);
});

test('items and forms are frozen', () => {
  assert.ok(Object.isFrozen(ITEMS) && Object.isFrozen(ITEMS[0]) && Object.isFrozen(FORMS.quick.items));
});

test('scoreTraits output feeds the model portrait', () => {
  const items = formItems('full');
  const answers = items.map((i) => (i.trait === 'O' ? (i.key === 1 ? 5 : 1) : 3));
  const p = portrait(scoreTraits('full', answers));
  assert.equal(p.dominant.primary, 'curiosity');
});

test('scoreTraits validates the form and every answer', () => {
  const n = formItems('quick').length;
  assert.throws(() => scoreTraits('long', Array(n).fill(3)), RangeError);
  assert.throws(() => scoreTraits('quick', Array(n - 1).fill(3)), RangeError);
  assert.throws(() => scoreTraits('quick', [...Array(n - 1).fill(3), 6]), RangeError);
  assert.throws(() => scoreTraits('quick', [...Array(n - 1).fill(3), 2.5]), RangeError);
  assert.throws(() => scoreTraits('quick', null), RangeError);
});

test('saved results are versioned and round-trip; old or broken ones are rejected', () => {
  const traits = { O: 4, C: 3.5, E: 2, A: 4.25, N: 3 };
  const saved = toSaved({ form: 'quick', traits, attachment: 'secure' });
  assert.equal(saved.v, RESULT_VERSION);
  assert.deepEqual(fromSaved(JSON.parse(JSON.stringify(saved))), { form: 'quick', traits, attachment: 'secure' });
  assert.equal(fromSaved({ dims: { MACH: 0.5 } }), null); // version-1 result (13 scales)
  assert.equal(fromSaved({ v: RESULT_VERSION, form: 'quick', traits: { ...traits, O: 9 } }), null);
  assert.equal(fromSaved({ v: RESULT_VERSION, form: 'nope', traits }), null);
  assert.equal(fromSaved(null), null);
  assert.equal(fromSaved({ v: RESULT_VERSION, form: 'full', traits, attachment: 'chaotic' }), null);
});
