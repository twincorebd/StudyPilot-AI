import { describe, expect, it } from 'vitest'
import type { Note } from '../../types'
import { seedAppState } from '../../data/seed'
import { computeMastery } from '../mastery'
import { offlineAssistantReply, type AssistantContext } from '../ai'

const now = new Date('2026-12-11T10:00:00Z')

/** Maya's seed data with her notes replaced, so each test controls exactly what the notes say. */
function context(notes: Partial<Note>[] = []): AssistantContext {
  const state = seedAppState()
  const profile = structuredClone(state.profiles.find((p) => p.id === 'maya')!)
  const student = structuredClone(state.students.maya)
  const template = student.notes[0] ?? ({} as Note)
  student.notes = notes.map((n, i) => ({ ...template, id: `test_note_${i}`, title: '', content: '', ...n }) as Note)
  return { profile, student, mastery: computeMastery(student, student.subjects, now), now }
}

// The same note Maya has in the seed data.
const nucleusNote = {
  title: 'Cells: organelles and jobs',
  content: 'Nucleus — DNA control centre.\nMitochondria — respiration and energy.\nRibosomes — protein synthesis.\nCell membrane — selective barrier.',
}

describe('offline assistant: where answers come from', () => {
  it('answers from the student’s own note and names the note', () => {
    const reply = offlineAssistantReply('What does the nucleus do?', context([nucleusNote]))
    expect(reply.text).toContain('From your note “Cells: organelles and jobs”')
    expect(reply.text).toContain('Nucleus — DNA control centre.')
  })

  it('uses the checked question bank when no note matches', () => {
    const reply = offlineAssistantReply('What is the unit of force?', context([{ title: 'Poems', content: 'Rhyme and rhythm in poetry.' }]))
    expect(reply.text).toContain('checked StudyPilot question bank')
    expect(reply.text).toContain('Force is measured in newtons (N).')
  })

  it('falls back to the labelled starter library for "Explain algebra"', () => {
    const reply = offlineAssistantReply('Explain algebra', context())
    expect(reply.text).toContain('StudyPilot starter library')
    expect(reply.text).toContain('Algebra uses letters (variables)')
  })

  it('says plainly when it cannot find an answer, instead of making one up', () => {
    const reply = offlineAssistantReply('Why is the sky blue?', context([nucleusNote]))
    expect(reply.text).toContain('couldn’t find this in your notes or in the checked question bank')
    expect(reply.text).not.toMatch(/scatter|wavelength|Rayleigh/i)
  })

  it('still builds the plan for "What should I study today?"', () => {
    const reply = offlineAssistantReply('What should I study today?', context([nucleusNote]))
    expect(reply.actions?.map((a) => a.path)).toContain('/focus')
    expect(reply.text).not.toContain('From your note')
  })

  it('still analyses mistakes for "Analyse my quiz mistakes"', () => {
    const reply = offlineAssistantReply('Analyse my quiz mistakes', context())
    expect(reply.quizConfig).toBeUndefined()
    expect(reply.text).toContain('error patterns')
  })
})
