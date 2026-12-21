// Converts design .dc.html screens into React TSX page components.
// usage: node convert.mjs <designDir> <outDir>
import fs from 'node:fs'
import path from 'node:path'
import { parse } from 'node-html-parser'

const [, , designDir, outDir] = process.argv

const ROUTES = {
  'Login.dc.html': '/login',
  'Dashboard.dc.html': '/',
  'Logout.dc.html': '/chiqish',
}

const PAGES = [
  ['00-Login', 'LoginPage', 'full'],
  ['01-Dashboard', 'DashboardPage', 'main'],
  ['02-Orders', 'OrdersPage', 'main'],
  ['03-Tsex', 'TsexPage', 'main'],
  ['04-GilamNew', 'GilamNewPage', 'main'],
  ['05-Main', 'XimNewPage', 'main'],
  ['06-XimStatus', 'XimStatusPage', 'main'],
  ['07-CleaningNew', 'CleaningNewPage', 'main'],
  ['08-CleaningCal', 'CleaningCalPage', 'main'],
  ['09-Delivery', 'DeliveryPage', 'main'],
  ['10-Clients', 'ClientsPage', 'main'],
  ['11-Kassa', 'KassaPage', 'main'],
  ['12-Staff', 'StaffPage', 'main'],
  ['13-Settings', 'SettingsPage', 'main'],
  ['14-Sms', 'SmsPage', 'main'],
]

const VOID = new Set(['input', 'br', 'img', 'hr', 'meta', 'link', 'source', 'col', 'area', 'wbr'])
const RENAME = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', colspan: 'colSpan', rowspan: 'rowSpan',
  readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength', autocomplete: 'autoComplete',
  autofocus: 'autoFocus', inputmode: 'inputMode', spellcheck: 'spellCheck', enterkeyhint: 'enterKeyHint',
  viewbox: 'viewBox', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', srcset: 'srcSet',
  crossorigin: 'crossOrigin', datetime: 'dateTime', contenteditable: 'contentEditable',
}

const accent = (s) => s.replace(/\{\{\s*accent\s*\}\}/g, 'var(--brand)')
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase())

function parseAttrs(raw) {
  const out = []
  const re = /([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
  let m
  while ((m = re.exec(raw))) out.push([m[1], m[2] ?? m[3] ?? m[4] ?? null])
  return out
}

function styleObj(s) {
  const parts = []
  let depth = 0, cur = ''
  for (const ch of s) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ';' && depth === 0) { parts.push(cur); cur = '' } else cur += ch
  }
  parts.push(cur)
  const obj = {}
  for (const p of parts) {
    const i = p.indexOf(':')
    if (i < 0) continue
    let k = p.slice(0, i).trim()
    const v = accent(p.slice(i + 1).trim())
    if (!k) continue
    if (!k.startsWith('--')) {
      if (k.startsWith('-webkit-')) k = 'Webkit' + camel(k.slice(8)).replace(/^./, (c) => c.toUpperCase())
      else k = camel(k)
    }
    obj[k] = v
  }
  return obj
}

function attrStr(name, val) {
  if (val === null) return name
  val = accent(val)
  const NUM = ['rows', 'cols', 'size', 'span', 'start', 'tabIndex', 'colSpan', 'rowSpan', 'maxLength', 'minLength']
  if (NUM.includes(name) && /^-?\d+$/.test(val)) return `${name}={${val}}`
  if (val.includes('"')) return `${name}={${JSON.stringify(val)}}`
  return `${name}="${val}"`
}

let usesLink = false

function linkTarget(href) {
  if (ROUTES[href]) return ROUTES[href]
  return null
}

// ---- interactive transforms ----
const used = new Set()
let usesAct = false
let usesBrand = false
let usesButton = false
let usesBadge = false
let pageName = ''

const LINK_MAP = {
  "Kassaga o'tish": '/kassa',
  Ochish: '/ximchistka',
  Yetkazish: '/yetkazish',
  'Eslatma yuborish': '/sms',
  '+ Yangi mijoz': '/mijozlar',
}
const PAGE_LINK_MAP = {
  DashboardPage: { Hammasi: '/buyurtmalar' },
  XimStatusPage: { '': '/buyurtmalar' },
}
const NO_ACTION = /^(\d+|Oldingi|Keyingi)$/

const clsOf = (node) => (node.getAttribute?.('class') || '').split(/\s+/).filter(Boolean)
const textOf = (node) => node.text.replace(/\s+/g, ' ').trim()
const elKids = (node) => node.childNodes.filter((n) => n.nodeType === 1)
const isChip = (n) => n.nodeType === 1 && n.rawTagName === 'button' && clsOf(n).includes('chip')
const inner = (node) => node.childNodes.map((k) => conv(k)).join('')
const styleProp = (node) => {
  const s = node.getAttribute('style')
  return s ? ` style={${JSON.stringify(styleObj(s))}}` : ''
}
const classProp = (classes) => (classes.length ? ` className="${classes.join(' ')}"` : '')

function isSeg(node) {
  if (node.rawTagName !== 'div') return false
  const kids = elKids(node)
  if (kids.length < 2 || !kids.every((k) => k.rawTagName === 'button')) return false
  return clsOf(node).includes('seg') || /#F1F3F5/i.test(node.getAttribute('style') || '')
}

function special(node) {
  const tag = node.rawTagName
  const classes = clsOf(node)

  // Company logo block (logo tile + name) -> <Brand />
  const firstEl = elKids(node)[0]
  if (tag === 'div' && firstEl?.hasAttribute?.('data-picture-slot') && /KOMPANIYA/.test(node.text)) {
    usesBrand = true
    const onDark = /background:\s*#fff\b/i.test(firstEl.getAttribute('style') || '')
    return `<Brand tone="${onDark ? 'light' : 'dark'}" height={${onDark ? 30 : 22}} />`
  }

  if (isSeg(node)) {
    used.add('Seg')
    const kids = elKids(node)
    let def = kids.findIndex((k) => clsOf(k).includes('on') || /background:\s*#fff\b/i.test(k.getAttribute('style') || ''))
    if (def < 0) def = 0
    const items = kids.map((k) => `<>${inner(k)}</>`).join(', ')
    const keepStyle = classes.includes('seg') ? styleProp(node) : ''
    const extra = classes.filter((c) => c !== 'seg')
    return `<Seg items={[${items}]} defaultIndex={${def}}${keepStyle}${classProp(extra)} />`
  }

  if (tag !== 'button' && node.childNodes.filter(isChip).length >= 2) {
    used.add('ChipGroup')
    const chips = node.childNodes.filter(isChip)
    const on = chips.map((c, i) => (clsOf(c).includes('on') ? String(i) : null)).filter((x) => x !== null)
    let i = 0
    const body = node.childNodes.map((k) => (isChip(k) ? convChip(k, String(i++)) : conv(k))).join('')
    const as = ['div', 'span', 'section'].includes(tag) ? tag : 'div'
    return `<ChipGroup as="${as}"${on.length > 1 ? ' multi' : ''} defaultOn={${JSON.stringify(on)}}${styleProp(node)}${classProp(classes)}>${body}</ChipGroup>`
  }
  if (isChip(node)) return convChip(node, textOf(node))

  if (tag === 'span' && classes.includes('sw')) {
    used.add('Switch')
    const label = node.getAttribute('aria-label')
    return `<Switch${classes.includes('on') ? ' defaultOn' : ''}${label ? ` label=${JSON.stringify(label)}` : ''} />`
  }

  if (tag === 'tbody' && node.querySelector('tr.sel')) {
    used.add('SelTbody')
    const rows = elKids(node)
    const idx = rows.findIndex((r) => clsOf(r).includes('sel'))
    for (const r of rows) r.removeAttribute('class')
    return `<SelTbody defaultIndex={${idx}}>${inner(node)}</SelTbody>`
  }

  if (tag === 'a' && node.getAttribute('href') === '#') {
    const t = textOf(node)
    const to = PAGE_LINK_MAP[pageName]?.[t] ?? LINK_MAP[t]
    node.removeAttribute('href')
    if (to) {
      usesLink = true
      return `<Link to="${to}"${node.getAttribute('aria-label') ? ` aria-label=${JSON.stringify(node.getAttribute('aria-label'))}` : ''}${styleProp(node)}${classProp(classes)}>${inner(node)}</Link>`
    }
    const label = t || node.getAttribute('aria-label')
    if (label) {
      usesAct = true
      node.setAttribute('href', '#')
      return convPlain(node, [`onClick={act(${JSON.stringify(label)})}`])
    }
    node.setAttribute('href', '#')
  }

  // Link styled as a button -> <Button asChild><Link/></Button>
  if (tag === 'a' && (classes.includes('btn') || classes.includes('btn2')) && !node.getAttribute('data-btn-done')) {
    usesButton = true
    const rest = classes.filter((c) => !['btn', 'btn2', 'btn-s'].includes(c))
    if (rest.length) node.setAttribute('class', rest.join(' '))
    else node.removeAttribute('class')
    const st = (node.getAttribute('style') || '')
      .replace(/background:\s*(\{\{\s*accent\s*\}\}|#0F7C8F)\s*;?/gi, '')
      .replace(/text-decoration:\s*none\s*;?/gi, '').trim()
    if (st) node.setAttribute('style', st)
    else node.removeAttribute('style')
    node.setAttribute('data-btn-done', '1')
    const variant = classes.includes('btn2') ? ' variant="outline"' : ''
    const size = classes.includes('btn-s') ? ' size="default"' : ' size="lg"'
    const innerJsx = conv(node).replace(/ data-btn-done="1"/, '')
    return `<Button asChild${variant}${size}>${innerJsx}</Button>`
  }

  // Status pill -> <StatusBadge tone="b-…">
  const tone = classes.find((c) => /^b-[a-z]+$/.test(c))
  if (classes.includes('badge') && tone) {
    usesBadge = true
    const rest = classes.filter((c) => c !== 'badge' && c !== tone)
    return `<StatusBadge tone="${tone}"${classProp(rest)}${styleProp(node)}>${inner(node)}</StatusBadge>`
  }

  if (tag === 'button') {
    const t = textOf(node)
    if (/Yangi buyurtma/.test(t)) {
      used.add('NewOrderButton')
      return `<NewOrderButton${classes.includes('btn2') ? ' variant="outline"' : ''}${classes.includes('btn-s') ? ' size="default"' : ''}>${inner(node)}</NewOrderButton>`
    }
    // .btn / .btn2 -> shadcn <Button>
    if (classes.includes('btn') || classes.includes('btn2')) {
      usesButton = true
      const rest = classes.filter((c) => !['btn', 'btn2', 'btn-s'].includes(c))
      if (rest.length) node.setAttribute('class', rest.join(' '))
      else node.removeAttribute('class')
      const st = (node.getAttribute('style') || '').replace(/background:\s*(\{\{\s*accent\s*\}\}|#0F7C8F)\s*;?/gi, '').trim()
      if (st) node.setAttribute('style', st)
      else node.removeAttribute('style')
      const label = t || node.getAttribute('aria-label') || ''
      const extra = ['type="button"']
      if (classes.includes('btn2')) extra.push('variant="outline"')
      extra.push(classes.includes('btn-s') ? 'size="default"' : 'size="lg"')
      if (label && !NO_ACTION.test(label)) {
        usesAct = true
        extra.push(`onClick={act(${JSON.stringify(label)})}`)
      }
      return convPlain(node, extra).replace(/^<button/, '<Button').replace(/<\/button>$/, '</Button>').replace(/^(<Button[^>]*?) \/>$/, '$1 />')
    }
    const label = t || node.getAttribute('aria-label') || ''
    const extra = ['type="button"']
    if (label && !NO_ACTION.test(label)) {
      usesAct = true
      extra.push(`onClick={act(${JSON.stringify(label)})}`)
    }
    return convPlain(node, extra)
  }
  return null
}

function convChip(node, value) {
  used.add('Chip')
  const classes = clsOf(node)
  const extra = classes.filter((c) => !['chip', 'on', 'off'].includes(c))
  return `<Chip value=${JSON.stringify(value)}${classes.includes('off') ? ' disabled' : ''}${classProp(extra)}${styleProp(node)}>${inner(node)}</Chip>`
}

function conv(node, ind = '') {
  if (node.nodeType === 1) {
    const s = special(node)
    if (s !== null) return s
  }
  return convPlain(node)
}

function convPlain(node, extraAttrs = []) {
  if (node.nodeType === 3) {
    const t = node.rawText.replace(/\[KOMPANIYA\]/g, 'TIZUM')
    if (!t.trim()) return t.includes('\n') ? '' : t
    return t.replace(/[{}>]/g, (c) => (c === '>' ? '&gt;' : `{'${c}'}`))
  }
  if (node.nodeType !== 1) return ''
  let tag = node.rawTagName
  const lower = tag.toLowerCase()
  const attrs = parseAttrs(node.rawAttrs || '')
  const out = []
  let selectDefault = null
  if (lower === 'select') {
    const sel = node.querySelectorAll('option').find((o) => /\bselected\b/.test(o.rawAttrs))
    if (sel) selectDefault = sel.getAttribute('value') ?? sel.text
  }
  let isLink = false
  for (let [n, v] of attrs) {
    const ln = n.toLowerCase()
    if (ln === 'selected' && lower === 'option') continue
    if (ln === 'data-picture-slot') continue
    if (lower === 'a' && ln === 'href' && v && linkTarget(v)) {
      isLink = true
      out.push(attrStr('to', linkTarget(v)))
      continue
    }
    if (ln === 'style') {
      out.push(`style={${JSON.stringify(styleObj(v || ''))}}`)
      continue
    }
    if (lower === 'input' || lower === 'textarea') {
      if (ln === 'value') { out.push(attrStr('defaultValue', v ?? '')); continue }
      if (ln === 'checked') { out.push('defaultChecked'); continue }
    }
    let name = RENAME[ln] || n
    if (!RENAME[ln] && name.includes('-') && !ln.startsWith('aria-') && !ln.startsWith('data-')) name = camel(ln)
    out.push(attrStr(name, v))
  }
  if (selectDefault !== null) out.push(attrStr('defaultValue', selectDefault))
  out.push(...extraAttrs.filter((a) => !out.some((o) => o.startsWith(a.split('=')[0] + '='))))
  if (isLink) { tag = 'Link'; usesLink = true }
  if (lower === 'textarea') {
    const txt = node.text
    if (txt) out.push(`defaultValue={${JSON.stringify(txt)}}`)
  }
  const open = `<${tag}${out.length ? ' ' + out.join(' ') : ''}`
  const kids = lower === 'textarea' ? [] : node.childNodes
  if (VOID.has(lower) || kids.length === 0) return `${open} />`
  return `${open}>${kids.map((k) => conv(k)).join('')}</${tag}>`
}

function toComponent(name, jsx) {
  const imports = []
  if (usesLink) imports.push("import { Link } from 'react-router-dom'")
  const ui = [...used]
  if (usesAct) ui.push('useAct')
  if (usesBrand) imports.push("import { Brand } from '../components/Brand'")
  if (usesButton) imports.push("import { Button } from '@/components/ui/button'")
  if (usesBadge) imports.push("import { StatusBadge } from '../components/StatusBadge'")
  if (ui.length) imports.push(`import { ${ui.sort().join(', ')} } from '../components/interactive'`)
  const head = usesAct ? '  const act = useAct()\n' : ''
  return `${imports.join('\n')}${imports.length ? '\n\n' : ''}export default function ${name}() {\n${head}  return (\n    <>\n${jsx}\n    </>\n  )\n}\n`
}

fs.mkdirSync(outDir, { recursive: true })
for (const [file, name, mode] of PAGES) {
  usesLink = false
  usesAct = false
  usesBrand = false
  usesButton = false
  usesBadge = false
  used.clear()
  pageName = name
  const html = fs.readFileSync(path.join(designDir, file + '.dc.html'), 'utf8')
  const root = parse(html, { lowerCaseTagName: false, comment: false, blockTextElements: { script: true, style: true } })
  const xdc = root.querySelector('x-dc')
  let target
  if (mode === 'main') target = xdc.querySelector('main')
  else if (mode === 'full') target = xdc.childNodes.find((n) => n.nodeType === 1 && n.rawTagName !== 'helmet')
  else if (mode === 'modal') {
    const top = xdc.childNodes.find((n) => n.nodeType === 1 && n.rawTagName !== 'helmet')
    target = top.childNodes.filter((n) => n.nodeType === 1).at(-1)
  }
  const outFile = path.join(outDir, name + '.tsx')
  if (fs.existsSync(outFile) && fs.readFileSync(outFile, 'utf8').startsWith('// @manual')) {
    console.log('skip (manual)', name)
    continue
  }
  const jsx = conv(target)
  fs.writeFileSync(outFile, toComponent(name, jsx))
  console.log('wrote', name)
}
