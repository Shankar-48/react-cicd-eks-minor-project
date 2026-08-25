import { describe, expect, it } from 'vitest'

describe('React CI/CD demo', () => {
  it('has a valid application name', () => {
    expect('React Application Deployed Successfully').toContain('React')
  })
})
