import { defaultIncomeGrowth, defaultMaxLossShare, defaultRetireAge } from './assumptions'
import type { PendingCap } from './target'
import { niceAmount } from './explain'
import type { Profile } from './types'

/** Onboarding defaults (BUILD_SPEC 7.2), except the two that depend on other answers. */
export const DEFAULT_ANSWERS: Omit<Profile, 'income10y' | 'maxLossMoney'> = {
  age: 25,
  retireAge: defaultRetireAge,
  investableAssets: 10000,
  savingsRate: 0.1,
  incomeNow: 40000,
  sector: 'salaried',
  variablePayShare: 0,
  incomeSecurity: 'average',
  bufferMonths: 3,
  maxDebtRate: 0,
  drawdownReaction: 3,
  incomeGamble: 3,
  experience: 'some',
  knowledgeCheckPassed: false,
  leverageOptIn: false,
}

/** Money fields of a profile (stored in the chosen currency). */
export const MONEY_KEYS = ['investableAssets', 'incomeNow', 'income10y', 'maxLossMoney'] as const

/** Multiplies every money field that is present by k (currency conversion). Other fields are unchanged. */
export function scaleMoney<T extends Partial<Profile>>(p: T, k: number): T {
  const out = { ...p }
  for (const key of MONEY_KEYS) if (typeof out[key] === 'number') (out[key] as number) = (out[key] as number) * k
  return out
}

/**
 * Full profile from (possibly partial) answers; missing answers use the defaults.
 * fx = units of the chosen currency per EUR: the EUR money defaults are converted and rounded to 2 significant
 * figures (€10,000 → 75,000 kr). Unanswered income10y = incomeNow · (1 + 3%)^10; unanswered maxLossMoney = 30% · F
 * (both rounded to whole units).
 */
export function resolveProfile(answers: Partial<Profile>, fx = 1): Profile {
  const money = fx === 1 ? {} : { investableAssets: niceAmount(DEFAULT_ANSWERS.investableAssets * fx), incomeNow: niceAmount(DEFAULT_ANSWERS.incomeNow * fx) }
  const base = { ...DEFAULT_ANSWERS, ...money, ...answers }
  return {
    ...base,
    fx,
    income10y: answers.income10y ?? Math.round(base.incomeNow * Math.pow(1 + defaultIncomeGrowth, 10)),
    maxLossMoney: answers.maxLossMoney ?? Math.round(defaultMaxLossShare * base.investableAssets),
  }
}

/** Which profile field each onboarding question (1–16) sets. Question 16 also sets leverageOptIn. */
export const QUESTION_KEYS: Record<number, keyof Profile> = {
  1: 'age',
  2: 'retireAge',
  3: 'investableAssets',
  4: 'savingsRate',
  5: 'incomeNow',
  6: 'income10y',
  7: 'sector',
  8: 'variablePayShare',
  9: 'incomeSecurity',
  10: 'bufferMonths',
  11: 'maxDebtRate',
  12: 'drawdownReaction',
  13: 'incomeGamble',
  14: 'maxLossMoney',
  15: 'experience',
  16: 'knowledgeCheckPassed',
}

/** Questions that must be answered before the side panel shows a number: Q3 invested today, Q4 share invested, Q5 income now. */
export const ESTIMATE_KEYS: (keyof Profile)[] = ['investableAssets', 'savingsRate', 'incomeNow']

/** True once Q3–Q5 are answered; before that the panel shows "—" instead of a number built from defaults. */
export function estimateReady(answers: Partial<Profile>): boolean {
  return ESTIMATE_KEYS.every((k) => answers[k] !== undefined)
}

/** Shown in the side panel until estimateReady. */
export const ESTIMATE_WAITING = 'Answer a few questions to see your estimate'

/** Number of onboarding questions that still use a default (drives the "Preliminary" chip). */
export function unansweredCount(answers: Partial<Profile>): number {
  return Object.values(QUESTION_KEYS).filter((k) => answers[k] === undefined).length
}

/**
 * Limits whose question is still unanswered: G4 waits for Q14 (max loss), G3 for Q16 (knowledge check).
 * The onboarding panel passes these to targetEEE so defaults never set a limit the user hasn't chosen.
 */
export function pendingCaps(answers: Partial<Profile>): PendingCap[] {
  const out: PendingCap[] = []
  if (answers[QUESTION_KEYS[16]] === undefined) out.push('G3_leverage')
  if (answers[QUESTION_KEYS[14]] === undefined) out.push('G4_loss')
  return out
}
