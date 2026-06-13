import { readFileSync, readdirSync, existsSync } from 'fs'
import { resolve } from 'path'

const ROOT = process.cwd()
const COMPONENTS_DIR = resolve(ROOT, 'packages/components/src')
const DOCS_DIR = resolve(ROOT, 'apps/docs/components')

interface ValidationError {
  component: string
  type: 'missing_in_docs' | 'extra_in_docs'
  props: string[]
}

function extractSourceProps(vuePath: string): string[] {
  const source = readFileSync(vuePath, 'utf-8')
  const interfaceMatch = source.match(/interface\s+\w+Props\s*\{([^}]+)\}/s)
  if (!interfaceMatch) return []

  const body = interfaceMatch[1]
  const props: string[] = []
  for (const line of body.split('\n')) {
    const propMatch = line.match(/^\s*(\w+)\??:\s*/)
    if (propMatch) {
      props.push(propMatch[1])
    }
  }
  return props
}

function extractDocProps(mdPath: string): string[] {
  const content = readFileSync(mdPath, 'utf-8')
  const tableStart = content.indexOf('### Props')
  if (tableStart === -1) return []

  const section = content.slice(tableStart)
  const tableEnd = section.indexOf('###', 4)
  const tableContent = tableEnd === -1 ? section : section.slice(0, tableEnd)

  const props: string[] = []
  for (const line of tableContent.split('\n')) {
    const rowMatch = line.match(/^\|\s*(\w+)\s*\|/)
    if (rowMatch && rowMatch[1] !== '属性' && rowMatch[1] !== '---') {
      props.push(rowMatch[1])
    }
  }
  return props
}

function validate(): ValidationError[] {
  const errors: ValidationError[] = []
  const componentDirs = readdirSync(COMPONENTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)

  for (const dir of componentDirs) {
    const componentDir = resolve(COMPONENTS_DIR, dir)
    const vueFiles = readdirSync(componentDir).filter((f) => f.endsWith('.vue'))
    if (vueFiles.length === 0) continue

    const vuePath = resolve(componentDir, vueFiles[0])
    const mdPath = resolve(DOCS_DIR, `${dir}.md`)

    if (!existsSync(mdPath)) continue

    const sourceProps = extractSourceProps(vuePath)
    const docProps = extractDocProps(mdPath)

    const missingInDocs = sourceProps.filter((p) => !docProps.includes(p))
    const extraInDocs = docProps.filter((p) => !sourceProps.includes(p))

    if (missingInDocs.length > 0) {
      errors.push({ component: dir, type: 'missing_in_docs', props: missingInDocs })
    }
    if (extraInDocs.length > 0) {
      errors.push({ component: dir, type: 'extra_in_docs', props: extraInDocs })
    }
  }

  return errors
}

const errors = validate()

if (errors.length > 0) {
  console.error('Props validation failed:\n')
  for (const err of errors) {
    const label = err.type === 'missing_in_docs' ? 'source has but docs missing' : 'docs has but source missing'
    console.error(`  [${err.component}] ${label}: ${err.props.join(', ')}`)
  }
  process.exit(1)
} else {
  console.log('Props validation passed: docs match source for all components.')
}
