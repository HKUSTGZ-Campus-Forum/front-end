import { ref, shallowRef } from 'vue'
import type { AcademicMapSummary } from '~/types/academic-map'

const SUMMARY_TIMEOUT_MS = 15_000

export function useAcademicSummary(fetchSummary: (signal: AbortSignal) => Promise<AcademicMapSummary>) {
  const summary = shallowRef<AcademicMapSummary | null>(null)
  const isLoading = ref(false)
  const loadError = ref<'timeout' | 'load' | null>(null)
  let active: AbortController | undefined

  function resetSummary() {
    active?.abort()
    active = undefined
    summary.value = null
    isLoading.value = false
    loadError.value = null
  }

  async function loadSummary() {
    active?.abort()
    const request = new AbortController()
    active = request
    isLoading.value = true
    loadError.value = null
    const timer = setTimeout(() => request.abort(), SUMMARY_TIMEOUT_MS)
    try {
      // A shared token refresh may outlive the fetch signal. Bound the whole wait.
      const cancelled = new Promise<never>((_, reject) => {
        request.signal.onabort = () => reject(request.signal.reason)
      })
      const result = await Promise.race([fetchSummary(request.signal), cancelled])
      if (active === request) summary.value = result
    } catch {
      if (active === request) loadError.value = request.signal.aborted ? 'timeout' : 'load'
    } finally {
      clearTimeout(timer)
      request.signal.onabort = null
      if (active === request) {
        active = undefined
        isLoading.value = false
      }
    }
  }

  return { summary, isLoading, loadError, loadSummary, resetSummary }
}
