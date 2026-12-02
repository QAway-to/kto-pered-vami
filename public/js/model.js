// Personality model core: Big Five scores -> temperament (E x N quadrant) + dominant quality (strongest pole of O, C, A;
// a close second makes a double dominant, a flat profile is "balanced").
// Pattern layer (narcissist, psychopath, schizoid...) lives in archetypes.js; the attachment style is validated here and
// passed through as a separate property of the portrait.
// Every pole and temperament carries strength / weakness / growth texts: they are reused in results, reels and products.
// Design and evidence: docs/dominant-concept.md. Shared by the browser and the server.

import { ATTACHMENT_IDS } from './archetypes.js';

/** @typedef {'O'|'C'|'E'|'A'|'N'} TraitId */
/** @typedef {Record<TraitId, number>} TraitScores */

/** @template T @param {T} obj @returns {Readonly<T>} */
const deepFreeze = (obj) => {
  for (const v of Object.values(obj)) if (v && typeof v === 'object' && !Object.isFrozen(v)) deepFreeze(v);
  return Object.freeze(obj);
};

export const TRAITS = deepFreeze({
  O: { name: 'Открытость опыту', high: 'curiosity', low: 'practicality' },
  C: { name: 'Добросовестность', high: 'organization', low: 'spontaneity' },
  E: { name: 'Экстраверсия', high: 'sociability', low: 'reserve' },
  A: { name: 'Доброжелательность', high: 'warmth', low: 'directness' },
  N: { name: 'Эмоциональная чувствительность', high: 'sensitivity', low: 'composure' },
});
export const TRAIT_IDS = Object.freeze(/** @type {TraitId[]} */ (Object.keys(TRAITS)));

/** Both poles of every trait are qualities, named without judgement. */
export const POLES = deepFreeze({
  curiosity: {
    trait: 'O', sign: 1, name: 'Любопытство',
    strength: 'Быстро схватывает новое, видит связи там, где другие видят хаос.',
    weakness: 'Бросает начатое, когда становится скучно.',
    growth: 'Доводить одну идею до результата за неделю, прежде чем брать следующую.',
  },
  practicality: {
    trait: 'O', sign: -1, name: 'Практичность',
    strength: 'Опирается на проверенное, делает то, что работает.',
    weakness: 'Пропускает новые возможности, пока они не стали нормой.',
    growth: 'Раз в неделю пробовать один новый инструмент на маленькой задаче.',
  },
  organization: {
    trait: 'C', sign: 1, name: 'Организованность',
    strength: 'Держит слово и сроки, на него можно опереться.',
    weakness: 'Перфекционизм и тревога, когда что-то идёт не по плану.',
    growth: 'Отпускать одну мелочь в день и смотреть, что ничего не рухнуло.',
  },
  spontaneity: {
    trait: 'C', sign: -1, name: 'Спонтанность',
    strength: 'Легко подстраивается и импровизирует, не боится начать.',
    weakness: 'Срывает сроки и теряет то, что не записано.',
    growth: 'Одно дело дня записать и закрыть до обеда.',
  },
  sociability: {
    trait: 'E', sign: 1, name: 'Общительность',
    strength: 'Заряжает людей, легко знакомится и ведёт за собой.',
    weakness: 'Говорит больше, чем слушает; устаёт от тишины.',
    growth: 'В каждом разговоре задать два вопроса, прежде чем рассказывать о себе.',
  },
  reserve: {
    trait: 'E', sign: -1, name: 'Сдержанность',
    strength: 'Глубоко думает и замечает то, что упускают в шуме.',
    weakness: 'Остаётся незамеченным, даже когда прав.',
    growth: 'Раз в день сказать своё мнение вслух первым.',
  },
  warmth: {
    trait: 'A', sign: 1, name: 'Тепло',
    strength: 'Рядом с ним спокойно, он сглаживает конфликты и поддерживает.',
    weakness: 'Трудно отказать, легко взять на себя чужое.',
    growth: 'Тренировать одно мягкое «нет» в неделю.',
  },
  directness: {
    trait: 'A', sign: -1, name: 'Прямота',
    strength: 'Говорит как есть, отстаивает своё, не боится спора.',
    weakness: 'Может ранить, не заметив этого.',
    growth: 'Перед резкой фразой спросить себя: что я хочу, чтобы человек почувствовал?',
  },
  sensitivity: {
    trait: 'N', sign: 1, name: 'Чувствительность',
    strength: 'Остро чувствует риски и настроение людей.',
    weakness: 'Тревога и усталость от переживаний.',
    growth: 'Короткая пауза и дыхание перед ответом, когда накрывает.',
  },
  composure: {
    trait: 'N', sign: -1, name: 'Невозмутимость',
    strength: 'Сохраняет голову холодной под давлением.',
    weakness: 'Может не заметить, что другим тяжело.',
    growth: 'Раз в день спросить близкого, как он на самом деле.',
  },
});

/** Extraversion and stability form the temperament, so the dominant is taken from the other three traits. */
export const DOMINANT_TRAITS = Object.freeze(/** @type {TraitId[]} */ (['O', 'C', 'A']));

/** Eysenck's quadrants of extraversion and neuroticism, matching the four classical temperaments. */
export const TEMPERAMENTS = deepFreeze({
  sanguine: {
    energetic: true, stable: true, name: 'Сангвиник',
    strength: 'Энергичен и устойчив: легко начинает, быстро восстанавливается.',
    weakness: 'Берёт много и не всё доводит до конца.',
    growth: 'Выбирать одно главное дело недели и отказываться от лишнего.',
  },
  choleric: {
    energetic: true, stable: false, name: 'Холерик',
    strength: 'Страстный и решительный, двигает дела и людей.',
    weakness: 'Вспыхивает и жалеет о сказанном.',
    growth: 'Правило десяти секунд перед ответом в споре.',
  },
  melancholic: {
    energetic: false, stable: false, name: 'Меланхолик',
    strength: 'Глубина, внимание к деталям, тонкое чувство людей и смысла.',
    weakness: 'Застревает в переживаниях и сомнениях.',
    growth: 'Записывать тревогу и рядом один маленький шаг, который можно сделать сегодня.',
  },
  phlegmatic: {
    energetic: false, stable: true, name: 'Флегматик',
    strength: 'Спокойный и надёжный, не поддаётся панике.',
    weakness: 'Медленно включается и откладывает перемены.',
    growth: 'Ставить себе срок на решение и говорить его вслух.',
  },
});
export const TEMPERAMENT_IDS = Object.freeze(Object.keys(TEMPERAMENTS));

/**
 * Placeholder norms: the 1..5 scale midpoint with a typical spread. Replace with published IPIP norms or our own data
 * (200+ results) before the result goes live, otherwise agreeable and conscientious poles win too often.
 * @type {Readonly<Record<TraitId, {mean: number, sd: number}>>}
 */
export const INTERIM_NORMS = Object.freeze(Object.fromEntries(TRAIT_IDS.map((id) => [id, Object.freeze({ mean: 3, sd: 0.75 })])));

export const SCALE_MIN = 1;
export const SCALE_MAX = 5;
/** A lead smaller than this (in SD) is reported as a double dominant: measurement error is about that large. */
export const DOUBLE_GAP = 0.5;
/** |z| from which a single dominant is called bright. */
export const BRIGHT_Z = 1;
/** Closer than this to an axis, the temperament is marked as near a border. */
export const BORDER_Z = 0.25;
/** If even the strongest of O, C, A is closer than this to the norm, the profile is balanced: no dominant. */
export const NEUTRAL_Z = 0.25;
/** Float noise allowance for the boundary comparisons above. */
const EPS = 1e-9;

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const describe = (v) => String(typeof v === 'symbol' ? v.description : v).slice(0, 40);
const plain = (n) => n || 0; // turns -0 into 0

/** @param {unknown} z @returns {asserts z is TraitScores} */
function assertZ(z) {
  for (const id of TRAIT_IDS) if (!isNum(z?.[id])) throw new RangeError(`z-score ${id} must be a finite number`);
}

/**
 * @param {Record<string, number>} raw - mean item scores SCALE_MIN..SCALE_MAX per trait; other keys are ignored
 * @param {Readonly<Record<TraitId, {mean: number, sd: number}>>} [norms]
 * @returns {TraitScores} z-scores
 */
export function zScores(raw, norms = INTERIM_NORMS) {
  return /** @type {TraitScores} */ (Object.fromEntries(TRAIT_IDS.map((id) => {
    const v = raw?.[id];
    if (!isNum(v) || v < SCALE_MIN || v > SCALE_MAX) {
      throw new RangeError(`Trait ${id} must be a number ${SCALE_MIN}..${SCALE_MAX}, got ${describe(v)}`);
    }
    const n = norms?.[id];
    if (!isNum(n?.mean) || !isNum(n?.sd) || n.sd <= 0) throw new RangeError(`Norms for ${id} need a finite mean and sd > 0`);
    return [id, plain((v - n.mean) / n.sd)];
  })));
}

/**
 * Quadrant of extraversion and emotional stability. Exactly 0 counts as energetic / stable.
 * @param {TraitScores} z
 * @returns {{id: 'sanguine'|'choleric'|'melancholic'|'phlegmatic', energy: number, stability: number, nearBorder: boolean}}
 */
export function temperament(z) {
  assertZ(z);
  const energy = plain(z.E);
  const stability = plain(-z.N);
  const energetic = energy >= 0;
  const stable = stability >= 0;
  const id = /** @type {any} */ (TEMPERAMENT_IDS.find((k) => TEMPERAMENTS[k].energetic === energetic && TEMPERAMENTS[k].stable === stable));
  return { id, energy, stability, nearBorder: Math.min(Math.abs(energy), Math.abs(stability)) < BORDER_Z - EPS };
}

/**
 * The strongest pole among O, C, A. A lead under DOUBLE_GAP gives a double dominant; a profile where nothing reaches
 * NEUTRAL_Z is balanced (no dominant). Ties keep the order of DOMINANT_TRAITS (O, C, A); exactly 0 maps to the high pole.
 * @param {TraitScores} z
 * @returns {{primary: keyof typeof POLES|null, secondary: keyof typeof POLES|null,
 *   strength: 'bright'|'moderate'|'double'|'balanced', gap: number}}
 */
export function dominant(z) {
  assertZ(z);
  /** @param {TraitId} id */
  const poleOf = (id) => /** @type {keyof typeof POLES} */ (z[id] >= 0 ? TRAITS[id].high : TRAITS[id].low);
  const [first, second] = [...DOMINANT_TRAITS].sort((a, b) => Math.abs(z[b]) - Math.abs(z[a]));
  const top = Math.abs(z[first]);
  const gap = top - Math.abs(z[second]);
  if (top < NEUTRAL_Z - EPS) return { primary: null, secondary: null, strength: 'balanced', gap };
  if (gap < DOUBLE_GAP - EPS) return { primary: poleOf(first), secondary: poleOf(second), strength: 'double', gap };
  return { primary: poleOf(first), secondary: null, strength: top >= BRIGHT_Z - EPS ? 'bright' : 'moderate', gap };
}

/**
 * Full portrait without the pattern layer.
 * @param {Record<string, number>} raw - mean item scores SCALE_MIN..SCALE_MAX per trait
 * @param {{attachment?: string|null, norms?: Readonly<Record<TraitId, {mean: number, sd: number}>>}|null} [opts]
 * @returns {{z: TraitScores, temperament: ReturnType<typeof temperament>, dominant: ReturnType<typeof dominant>, attachment: string|null}}
 */
export function portrait(raw, opts = {}) {
  const { attachment = null, norms = INTERIM_NORMS } = opts ?? {};
  if (attachment !== null && !ATTACHMENT_IDS.includes(attachment)) throw new RangeError(`Unknown attachment style ${describe(attachment)}`);
  const z = zScores(raw, norms);
  return { z, temperament: temperament(z), dominant: dominant(z), attachment };
}
