import { describe, expect, it } from 'vitest'
import { template } from './office-inquiry'

describe('Office inquiry recipient', () => {
  it('delivers only to the office address requested by the owner', () => {
    expect(template.to).toBe('office@tpi-illinois.com')
  })
})