import { afterEach, describe, expect, it, vi } from 'vitest'
import { useAcademicSummary } from '../../composables/useAcademicSummary'
import type { AcademicMapSummary } from '../../types/academic-map'

const data = { records: [] } as unknown as AcademicMapSummary

describe('academic summary loading', () => {
  afterEach(() => vi.useRealTimers())

  it('bounds a stalled refresh, aborts the request and ignores late data after retry', async () => {
    vi.useFakeTimers()
    let finish!: (value: AcademicMapSummary) => void
    const fetch = vi.fn<(signal: AbortSignal) => Promise<AcademicMapSummary>>()
      .mockImplementationOnce(() => new Promise(resolve => { finish = resolve }))
      .mockResolvedValueOnce(data)
    const state = useAcademicSummary(fetch)
    const pending = state.loadSummary()
    expect(state.isLoading.value).toBe(true)
    await vi.advanceTimersByTimeAsync(15_000)
    await pending
    expect(fetch.mock.calls[0][0].aborted).toBe(true)
    expect(state.loadError.value).toBe('timeout')
    expect(state.isLoading.value).toBe(false)
    expect(state.summary.value).toBeNull()
    await state.loadSummary()
    finish({ ...data })
    await Promise.resolve()
    expect(state.summary.value).toBe(data)
    expect(state.loadError.value).toBeNull()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('keeps existing records after a failed refresh, clears them on logout', async () => {
    const fetch = vi.fn().mockResolvedValueOnce(data).mockRejectedValueOnce(new Error('504'))
    const state = useAcademicSummary(fetch)
    await state.loadSummary()
    await state.loadSummary()
    expect(state.loadError.value).toBe('load')
    expect(state.summary.value).toBe(data)
    state.resetSummary()
    expect(state.summary.value).toBeNull()
    expect(state.loadError.value).toBeNull()
  })

  it('cancels superseded and disposed requests without reporting a timeout', async () => {
    const fetch = vi.fn(() => new Promise<AcademicMapSummary>(() => {}))
    const state = useAcademicSummary(fetch)
    const first = state.loadSummary()
    const second = state.loadSummary()
    await first
    expect(state.isLoading.value).toBe(true)
    state.resetSummary()
    await second
    expect(state.isLoading.value).toBe(false)
    expect(state.loadError.value).toBeNull()
  })
})
