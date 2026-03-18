import { describe, expect, it } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('birleştirir ve falsy atar', () => {
    expect(cn('a', false && 'b', 'c')).toBe('a c')
  })
})
