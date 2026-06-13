import { Router, Request, Response } from 'express'

interface ThemeLock {
  userId: string
  acquiredAt: number
  ttl: number
}

interface ThemeVersionedConfig {
  version: number
  theme: Record<string, unknown>
  updatedBy: string
  updatedAt: number
}

export interface ThemeRouteOptions {
  lockTtlMs?: number
}

let resourceLock: ThemeLock | null = null
let currentConfig: ThemeVersionedConfig = {
  version: 0,
  theme: {},
  updatedBy: '',
  updatedAt: Date.now(),
}

function isLockExpired(lock: ThemeLock): boolean {
  return Date.now() - lock.acquiredAt > lock.ttl
}

function isResourceLocked(excludeUser?: string): boolean {
  if (!resourceLock) return false
  if (isLockExpired(resourceLock)) {
    resourceLock = null
    return false
  }
  if (excludeUser && resourceLock.userId === excludeUser) return false
  return true
}

export function createThemeRoutes(options: ThemeRouteOptions = {}): Router {
  const lockTtl = options.lockTtlMs ?? 10_000
  const router = Router()

  router.post('/themes/lock', (req: Request, res: Response) => {
    const { userId, ttl } = req.body
    const effectiveTtl = typeof ttl === 'number' && ttl > 0 ? Math.min(ttl, lockTtl) : lockTtl

    if (isResourceLocked(userId)) {
      res.status(423).json({
        error: 'resource_locked',
        lockedBy: resourceLock!.userId,
        expiresAt: resourceLock!.acquiredAt + resourceLock!.ttl,
      })
      return
    }

    resourceLock = { userId, acquiredAt: Date.now(), ttl: effectiveTtl }
    res.json({ acquired: true, version: currentConfig.version, ttl: effectiveTtl })
  })

  router.delete('/themes/lock', (req: Request, res: Response) => {
    const { userId } = req.body

    if (resourceLock && resourceLock.userId === userId) {
      resourceLock = null
    }
    res.json({ released: true })
  })

  router.put('/themes/config', (req: Request, res: Response) => {
    const { userId, theme, expectedVersion } = req.body

    if (isResourceLocked(userId)) {
      res.status(423).json({
        error: 'resource_locked',
        lockedBy: resourceLock!.userId,
      })
      return
    }

    // Atomic check: compare expectedVersion against the live version in this handler
    // Even if the client fetched the version moments ago, another request could have
    // incremented it between the GET and this PUT. The check here is serialized by
    // the single-threaded event loop, making it atomic.
    if (expectedVersion !== currentConfig.version) {
      res.status(409).json({
        error: 'version_conflict',
        currentVersion: currentConfig.version,
        currentTheme: currentConfig.theme,
        updatedBy: currentConfig.updatedBy,
      })
      return
    }

    currentConfig = {
      version: currentConfig.version + 1,
      theme,
      updatedBy: userId,
      updatedAt: Date.now(),
    }

    resourceLock = null
    res.json({ version: currentConfig.version })
  })

  router.get('/themes/config', (_req: Request, res: Response) => {
    res.json({
      version: currentConfig.version,
      theme: currentConfig.theme,
      updatedBy: currentConfig.updatedBy,
      updatedAt: currentConfig.updatedAt,
      locked: isResourceLocked(),
      lockedBy: resourceLock?.userId ?? null,
    })
  })

  return router
}
