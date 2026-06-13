export function classNames(
  ...args: Array<string | Record<string, boolean> | undefined | null | false>
): string {
  const classes: string[] = []
  for (const arg of args) {
    if (!arg) continue
    if (typeof arg === 'string') {
      classes.push(arg)
    } else {
      for (const [key, value] of Object.entries(arg)) {
        if (value) classes.push(key)
      }
    }
  }
  return classes.join(' ')
}

export function kebabCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
}

export function generateId(prefix = 'platform'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}
