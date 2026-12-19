import { describe, expect, it } from 'vitest'
import type { MasteryEntry, QuizConfig } from '../../types'
import { buildQuiz, questionStem } from '../../data/questions'
import { seedAppState } from '../../data/seed'
import { strengthsAndFocus } from '../mastery'
import { buildParentSummary } from '../parent'
import { daysUntil, relativeDay } from '../utils'

const entry = (key: string, mastery: number): MasteryEntry => ({
  topicKey: key, topicName: key, subjectId: 's1', mastery, confidence: 1, evidenceCount: 5, lastPractised: null, trend: 0, source: 'quiz',
})
const masteryOf = (pairs: [string, number][]) => Object.fromEntries(pairs.map(([k, m]) => [k, entry(k, m)]))

describe('strengths and practice areas never overlap', () => {
  it('splits eight assessed topics into four strengths and four practice areas', () => {
    const m = masteryOf([['a', 90], ['b', 85], ['c', 80], ['d', 75], ['e', 70], ['f', 65], ['g', 60], ['h', 55]])
    const { strong, weak } = strengthsAndFocus(m, 5)
    expect(strong.map((t) => t.topicKey)).toEqual(['a', 'b', 'c', 'd'])
    expect(weak.map((t) => t.topicKey)).toEqual(['h', 'g', 'f', 'e'])
  })

  it('leaves a topic tied with a strength out of the practice areas', () => {
    const m = masteryOf([['geometry', 93], ['fractions', 89], ['cells', 81], ['grammar', 81], ['history', 81], ['ecosystems', 67], ['reading', 62], ['algebra', 60]])
    const { strong, weak } = strengthsAndFocus(m, 5)
    expect(strong.map((t) => t.topicKey)).toEqual(['geometry', 'fractions', 'cells', 'grammar'])
    expect(weak.map((t) => t.topicKey)).toEqual(['algebra', 'reading', 'ecosystems'])
  })

  it('keeps a single topic as a strength only', () => {
    const { strong, weak } = strengthsAndFocus(masteryOf([['cells', 72]]), 5)
    expect(strong).toHaveLength(1)
    expect(weak).toHaveLength(0)
  })

  it('ignores topics without enough evidence', () => {
    const m = { ...masteryOf([['a', 80], ['b', 40]]), c: { ...entry('c', 0), mastery: null } }
    const { strong, weak } = strengthsAndFocus(m, 5)
    expect([...strong, ...weak].map((t) => t.topicKey).sort()).toEqual(['a', 'b'])
  })

  it('never names the same topic as the parent summary’s strength and practice area', () => {
    const state = seedAppState()
    const child = state.profiles.find((p) => p.id === 'maya')!
    const data = structuredClone(state.students.maya)
    data.mastery = masteryOf([['cells', 72]])
    const summary = buildParentSummary(child, data, new Date('2026-12-11T10:00:00Z'))
    expect(summary.strength?.topicKey).toBe('cells')
    expect(summary.focus).toBeNull()
  })
})

describe('every countdown counts calendar days', () => {
  it('says 5 days for a test five calendar days away, even late in the day', () => {
    const now = new Date(2026, 11, 11, 9, 0)
    const due = new Date(2026, 11, 16, 23, 0).toISOString()
    expect(daysUntil(due, now)).toBe(5)
    expect(relativeDay(due, now)).toBe('In 5 days')
  })

  it('agrees with relativeDay for today, tomorrow and yesterday', () => {
    const now = new Date(2026, 11, 11, 22, 30)
    expect(daysUntil(new Date(2026, 11, 11, 23, 59).toISOString(), now)).toBe(0)
    expect(daysUntil(new Date(2026, 11, 12, 0, 5).toISOString(), now)).toBe(1)
    expect(daysUntil(new Date(2026, 11, 10, 8, 0).toISOString(), now)).toBe(-1)
  })
})

describe('a quiz never asks the same maths question twice', () => {
  it('treats the true/false form as the same question as its multiple-choice form', () => {
    expect(questionStem({ id: 'gen:algebra:1:tf', prompt: 'True or false: Solve for x: x + 3 = 15 The answer is 13.' }))
      .toBe(questionStem({ id: 'gen:algebra:2:mcq', prompt: 'Solve for x: x + 3 = 15' }))
  })

  it('has no repeated equation across many generated algebra quizzes', () => {
    const config: QuizConfig = {
      title: 'Algebra', subjectId: 'math', topicKeys: ['algebra'], difficulty: 'standard', questionCount: 10,
      types: ['mcq', 'truefalse', 'short'], mode: 'practice', ranked: false,
    }
    for (let seed = 1; seed <= 300; seed++) {
      const quiz = buildQuiz(config, { seed, grade: 8 })
      const stems = quiz.map(questionStem)
      expect(new Set(stems).size, `seed ${seed}`).toBe(stems.length)
    }
  })
})
