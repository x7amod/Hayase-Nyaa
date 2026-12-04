import { describe, it } from 'node:test'
import assert from 'node:assert'
import { getExtension } from '../helpers/loader.mjs'

const Nyaa = getExtension()

const query = {
  media: { title: { romaji: 'Test Show' } },
  titles: ['Test Show'],
  episode: 1,
  resolution: '',
  exclusions: [],
  fetch: async () => ({ ok: true, text: async () => '<rss></rss>' }),
}

const withCapturedLogs = async (options) => {
  const original = console.log
  const logs = []
  console.log = (...args) => logs.push(args)
  try {
    await Nyaa.single(query, options)
  } finally {
    console.log = original
  }
  return logs
}

describe('logging option', () => {
  it('is disabled by default', async () => {
    assert.deepStrictEqual(await withCapturedLogs(), [])
  })

  it('logs when explicitly enabled', async () => {
    assert.ok((await withCapturedLogs({ logging: true })).length > 0)
  })
})
