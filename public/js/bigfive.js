// Big Five questionnaire: Goldberg's 50 IPIP Big-Five factor markers (full form) and the Mini-IPIP 20 (quick form).
// Source items: https://ipip.ori.org/newBigFive5broadKey.htm (public domain, commercial use allowed:
// https://ipip.ori.org/newPermission.htm). Mini-IPIP selection: Donnellan et al. (2006), Psychological Assessment 18(2).
// The Russian wording is our own translation of the English items, not yet validated on a Russian sample
// (a Russian adaptation exists: Knyazev et al., 2010; its wording is not used here). Factor IV is scored as
// neuroticism (N), so the IPIP "emotional stability" + items are N - items.
// Likert 1..5, same scale as the IPIP, so means are comparable with published studies.

import { TRAIT_IDS, SCALE_MIN, SCALE_MAX } from './model.js';
import { ATTACHMENT_IDS } from './archetypes.js';

/** @typedef {{id: string, trait: 'O'|'C'|'E'|'A'|'N', key: 1|-1, ru: string, en: string, quick?: true}} Item */

const deepFreeze = (obj) => {
  for (const v of Object.values(obj)) if (v && typeof v === 'object' && !Object.isFrozen(v)) deepFreeze(v);
  return Object.freeze(obj);
};

/** [trait, key, ru, en, inMiniIpip] in the order of the IPIP key. */
const RAW = [
  ['E', 1, 'Я — душа компании.', 'Am the life of the party.', true],
  ['E', 1, 'Мне комфортно среди людей.', 'Feel comfortable around people.'],
  ['E', 1, 'Я начинаю разговоры.', 'Start conversations.'],
  ['E', 1, 'На вечеринках я общаюсь с множеством разных людей.', 'Talk to a lot of different people at parties.', true],
  ['E', 1, 'Я не против оказаться в центре внимания.', "Don't mind being the center of attention."],
  ['E', -1, 'Я говорю мало.', "Don't talk a lot.", true],
  ['E', -1, 'Я держусь в тени.', 'Keep in the background.', true],
  ['E', -1, 'Мне почти нечего сказать.', 'Have little to say.'],
  ['E', -1, 'Я не люблю привлекать к себе внимание.', "Don't like to draw attention to myself."],
  ['E', -1, 'Среди незнакомых людей я веду себя тихо.', 'Am quiet around strangers.'],

  ['A', 1, 'Мне интересны люди.', 'Am interested in people.'],
  ['A', 1, 'Я сочувствую переживаниям других.', "Sympathize with others' feelings.", true],
  ['A', 1, 'У меня мягкое сердце.', 'Have a soft heart.'],
  ['A', 1, 'Я нахожу время для других.', 'Take time out for others.'],
  ['A', 1, 'Я чувствую эмоции других людей.', "Feel others' emotions.", true],
  ['A', 1, 'Рядом со мной людям легко.', 'Make people feel at ease.'],
  ['A', -1, 'Другие люди мне не особенно интересны.', 'Am not really interested in others.', true],
  ['A', -1, 'Я оскорбляю людей.', 'Insult people.'],
  ['A', -1, 'Чужие проблемы меня не интересуют.', "Am not interested in other people's problems.", true],
  ['A', -1, 'Мне мало дела до других.', 'Feel little concern for others.'],

  ['C', 1, 'Я всегда заранее готовлюсь.', 'Am always prepared.'],
  ['C', 1, 'Я обращаю внимание на детали.', 'Pay attention to details.'],
  ['C', 1, 'Я делаю рутинные дела сразу.', 'Get chores done right away.', true],
  ['C', 1, 'Я люблю порядок.', 'Like order.', true],
  ['C', 1, 'Я придерживаюсь расписания.', 'Follow a schedule.'],
  ['C', 1, 'В работе я требую от себя точности.', 'Am exacting in my work.'],
  ['C', -1, 'Я оставляю вещи где попало.', 'Leave my belongings around.'],
  ['C', -1, 'Я устраиваю беспорядок.', 'Make a mess of things.', true],
  ['C', -1, 'Я часто забываю класть вещи на место.', 'Often forget to put things back in their proper place.', true],
  ['C', -1, 'Я увиливаю от своих обязанностей.', 'Shirk my duties.'],

  ['N', -1, 'Большую часть времени мне спокойно.', 'Am relaxed most of the time.', true],
  ['N', -1, 'Мне редко бывает грустно.', 'Seldom feel blue.', true],
  ['N', 1, 'Я легко поддаюсь стрессу.', 'Get stressed out easily.'],
  ['N', 1, 'Я о многом беспокоюсь.', 'Worry about things.'],
  ['N', 1, 'Меня легко выбить из колеи.', 'Am easily disturbed.'],
  ['N', 1, 'Я легко расстраиваюсь.', 'Get upset easily.', true],
  ['N', 1, 'Моё настроение часто меняется.', 'Change my mood a lot.'],
  ['N', 1, 'У меня часто бывают перепады настроения.', 'Have frequent mood swings.', true],
  ['N', 1, 'Я легко раздражаюсь.', 'Get irritated easily.'],
  ['N', 1, 'Мне часто бывает грустно.', 'Often feel blue.'],

  ['O', 1, 'У меня богатый словарный запас.', 'Have a rich vocabulary.'],
  ['O', 1, 'У меня живое воображение.', 'Have a vivid imagination.', true],
  ['O', 1, 'У меня отличные идеи.', 'Have excellent ideas.'],
  ['O', 1, 'Я быстро схватываю суть.', 'Am quick to understand things.'],
  ['O', 1, 'Я использую сложные слова.', 'Use difficult words.'],
  ['O', 1, 'Я провожу время в размышлениях.', 'Spend time reflecting on things.'],
  ['O', 1, 'Меня переполняют идеи.', 'Am full of ideas.'],
  ['O', -1, 'Мне трудно понимать абстрактные идеи.', 'Have difficulty understanding abstract ideas.', true],
  ['O', -1, 'Абстрактные идеи меня не интересуют.', 'Am not interested in abstract ideas.', true],
  ['O', -1, 'У меня плохое воображение.', 'Do not have a good imagination.', true],
];

const counters = {};
/** @type {readonly Item[]} */
export const ITEMS = deepFreeze(RAW.map(([trait, key, ru, en, quick]) => {
  counters[trait] = (counters[trait] || 0) + 1;
  return { id: `${trait}${counters[trait]}`, trait, key, ru, en, ...(quick ? { quick: true } : {}) };
}));

/** Round-robin over traits so neighbouring questions measure different things. */
const ORDER = ['E', 'A', 'C', 'N', 'O'];
const interleave = (items) => {
  const byTrait = ORDER.map((t) => items.filter((i) => i.trait === t));
  const rounds = Math.max(...byTrait.map((list) => list.length));
  return [...Array(rounds).keys()].flatMap((n) => byTrait.filter((list) => n < list.length).map((list) => list[n]));
};

export const FORMS = deepFreeze({
  quick: { name: 'Быстрый', minutes: 3, items: interleave(ITEMS.filter((i) => i.quick)) },
  full: { name: 'Точный', minutes: 7, items: interleave(ITEMS) },
});
export const FORM_IDS = Object.freeze(Object.keys(FORMS));

/** @param {string} form @returns {readonly Item[]} */
export function formItems(form) {
  if (!FORM_IDS.includes(form)) throw new RangeError(`Unknown form ${String(form).slice(0, 20)}`);
  return FORMS[form].items;
}

/**
 * Mean item score per trait, negative items reversed.
 * @param {string} form
 * @param {number[]} answers - integers SCALE_MIN..SCALE_MAX in the order of formItems(form)
 * @returns {Record<'O'|'C'|'E'|'A'|'N', number>}
 */
export function scoreTraits(form, answers) {
  const items = formItems(form);
  if (!Array.isArray(answers) || answers.length !== items.length) throw new RangeError(`Expected ${items.length} answers`);
  const sums = Object.fromEntries(TRAIT_IDS.map((id) => [id, { total: 0, n: 0 }]));
  // Indexed loop: forEach would skip holes in a sparse array and return NaN means.
  for (let i = 0; i < items.length; i++) {
    const a = answers[i];
    if (!Number.isInteger(a) || a < SCALE_MIN || a > SCALE_MAX) throw new RangeError(`Answer ${i} must be ${SCALE_MIN}..${SCALE_MAX}`);
    const { trait, key } = items[i];
    const s = sums[trait];
    sums[trait] = { total: s.total + (key === 1 ? a : SCALE_MIN + SCALE_MAX - a), n: s.n + 1 };
  }
  /** @type {Record<'O'|'C'|'E'|'A'|'N', number>} */
  const means = { O: 0, C: 0, E: 0, A: 0, N: 0 };
  for (const id of TRAIT_IDS) means[id] = sums[id].total / sums[id].n;
  return means;
}

/** Version 2 = Big Five result. Version 1 (13 own scales, no `v`) cannot be converted. */
export const RESULT_VERSION = 2;

/**
 * Builds the object to store; throws if it would not load back.
 * @param {{form: string, traits: Record<string, number>, attachment?: string|null}} r
 */
export function toSaved({ form, traits, attachment = null }) {
  const saved = { v: RESULT_VERSION, form, traits: Object.fromEntries(TRAIT_IDS.map((id) => [id, traits?.[id]])), attachment };
  if (fromSaved(saved) === null) throw new RangeError('Result is invalid and cannot be saved');
  return saved;
}

/**
 * Restores a saved result, or null if it is from the old model or broken.
 * @param {unknown} saved
 * @returns {{form: string, traits: Record<string, number>, attachment: string|null}|null}
 */
export function fromSaved(saved) {
  const s = /** @type {any} */ (saved);
  if (!s || s.v !== RESULT_VERSION || !FORM_IDS.includes(s.form)) return null;
  if (!s.traits || typeof s.traits !== 'object' || Array.isArray(s.traits)) return null;
  const traits = {};
  for (const id of TRAIT_IDS) {
    const v = s.traits[id];
    if (typeof v !== 'number' || !Number.isFinite(v) || v < SCALE_MIN || v > SCALE_MAX) return null;
    traits[id] = v;
  }
  const attachment = s.attachment ?? null;
  if (attachment !== null && !ATTACHMENT_IDS.includes(attachment)) return null;
  return { form: s.form, traits, attachment };
}
