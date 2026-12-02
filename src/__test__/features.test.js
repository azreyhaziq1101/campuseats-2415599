import { describe, it, expect } from 'vitest'
import { addToRecent } from '../features.js'

const make = (id) => ({ id, name: `Item ${id}` })

describe('addToRecent', () => {
  it('puts the newest item first', () => {
    const result = addToRecent([make('a'), make('b')], make('c'))
    expect(result.map((r) => r.id)).toEqual(['c', 'a', 'b'])
  })

  it('removes duplicates and moves the item to the front', () => {
    const result = addToRecent([make('a'), make('b'), make('c')], make('b'))
    expect(result.map((r) => r.id)).toEqual(['b', 'a', 'c'])
  })

  it('keeps at most 5 items', () => {
    const full = ['a', 'b', 'c', 'd', 'e'].map(make)
    const result = addToRecent(full, make('f'))
    expect(result).toHaveLength(5)
    expect(result.map((r) => r.id)).toEqual(['f', 'a', 'b', 'c', 'd'])
  })

  it('does not change the original array', () => {
    const original = [make('a')]
    addToRecent(original, make('b'))
    expect(original).toHaveLength(1)
  })
})