import { parseHash, routeHash } from './useHashRoute'

describe('hash router', () => {
  it('parses every canonical experience state', () => {
    expect(parseHash('')).toEqual({ name: 'attract' })
    expect(parseHash('#/explore')).toEqual({ name: 'explore' })
    expect(parseHash('#/category/architettura')).toEqual({ name: 'category', slug: 'architettura' })
    expect(parseHash('#/question/costruisce-luoghi')).toEqual({ name: 'question', id: 'costruisce-luoghi' })
    expect(parseHash('#/story/officine-ico')).toEqual({ name: 'story', id: 'officine-ico' })
  })

  it('normalizes unsupported paths to not-found', () => {
    expect(parseHash('#/unexpected/path/value')).toEqual({ name: 'not-found' })
  })

  it('serializes route parameters safely', () => {
    expect(routeHash({ name: 'story', id: 'un id' })).toBe('#/story/un%20id')
  })
})
