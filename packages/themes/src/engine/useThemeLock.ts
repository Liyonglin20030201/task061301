import { ref } from 'vue'
import type { ThemePreset } from '../presets/types'

export interface ThemeLockState {
  lockedBy: string | null
  version: number
  updatedAt: number
}

const lockState = ref<ThemeLockState>({
  lockedBy: null,
  version: 0,
  updatedAt: 0,
})

const pending = ref(false)

export class ThemeLockConflictError extends Error {
  constructor(
    public localVersion: number,
    public remoteVersion: number,
    public localTheme: ThemePreset,
    public remoteTheme: ThemePreset,
  ) {
    super(`Theme resource conflict: local v${localVersion} vs remote v${remoteVersion}`)
    this.name = 'ThemeLockConflictError'
  }
}

export function useThemeLock(apiBase = '/api') {
  async function acquireLock(userId: string): Promise<boolean> {
    pending.value = true
    try {
      const res = await fetch(`${apiBase}/themes/lock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      })
      if (!res.ok) return false
      const data = await res.json()
      lockState.value = { lockedBy: userId, version: data.version, updatedAt: Date.now() }
      return true
    } finally {
      pending.value = false
    }
  }

  async function releaseLock(userId: string): Promise<void> {
    await fetch(`${apiBase}/themes/lock`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId }),
    })
    lockState.value = { lockedBy: null, version: lockState.value.version, updatedAt: Date.now() }
  }

  async function saveTheme(
    userId: string,
    theme: ThemePreset,
  ): Promise<{ saved: true } | { saved: false; conflict: ThemeLockConflictError }> {
    const res = await fetch(`${apiBase}/themes/config`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId,
        theme,
        expectedVersion: lockState.value.version,
      }),
    })

    if (res.status === 409) {
      const data = await res.json()
      const conflict = new ThemeLockConflictError(
        lockState.value.version,
        data.currentVersion,
        theme,
        data.currentTheme,
      )
      return { saved: false, conflict }
    }

    if (!res.ok) throw new Error(`Save failed: ${res.status}`)

    const data = await res.json()
    lockState.value = { lockedBy: userId, version: data.version, updatedAt: Date.now() }
    return { saved: true }
  }

  return {
    lockState,
    pending,
    acquireLock,
    releaseLock,
    saveTheme,
  }
}
