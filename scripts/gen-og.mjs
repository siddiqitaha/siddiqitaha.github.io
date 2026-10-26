// Generate branded OG/social PNG cards from scripts/og-template.html.
// Renders a light + dark card for the portfolio and every pinned project,
// into public/og-images/. Also refreshes the root og.png used in social meta.
//
// Self-contained (reads pinned.json directly) so it runs under plain Node.
//
// Usage:  npm run og
// Needs a headless browser once:  npx playwright install chromium
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { readFileSync, copyFileSync } from 'node:fs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const template = 'file://' + resolve(__dirname, 'og-template.html')
const outDir = resolve(__dirname, '../public/og-images')

import { nameOverrides } from '../src/data/nameOverrides.js'
const titleize = (s) => s.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
const clip = (s, n) => (s && s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s || '')

const pinned = JSON.parse(readFileSync(resolve(__dirname, '../src/data/pinned.json'), 'utf8'))

// Hand-authored case studies that have a repo (mirrors src/data/content.js).
const caseStudies = [
  { name: 'mcp-attack-lab', title: 'MCP Attack Lab', sub: 'Five MCP servers, each broken on purpose', tags: ['Python', 'MCP SDK', 'OWASP MCP Top 10'], url: 'github.com/siddiqitaha/mcp-attack-lab' },
  { name: 'galileo-governed-openclaw', title: 'Galileo-Governed OpenClaw', sub: 'A checkpoint in front of every agent action', tags: ['Agent Control', 'Galileo', 'Splunk', 'Docker'], url: 'github.com/siddiqitaha/galileo-governed-openclaw' },
  { name: 'ai-body', title: 'The AI Body', sub: 'A local agent built as five swappable parts', tags: ['Python', 'Docker'], url: 'github.com/siddiqitaha/ai-body' },
]

const cards = [
  ...caseStudies.map((c) => ({ slug: 'project-' + c.name, kicker: 'Case study', title: c.title, sub: c.sub, tags: c.tags, url: c.url, plain: true, ts: c.title.length > 18 ? 56 : 66 })),
  ...pinned.map((r) => {
    const name = nameOverrides[r.name] || titleize(r.name)
    const tags = r.topics && r.topics.length ? r.topics.slice(0, 4) : r.language ? [r.language] : []
    return {
      slug: 'project-' + r.name,
      kicker: 'Open source',
      title: name,
      sub: clip(r.description, 64),
      tags,
      url: (r.url || '').replace(/^https?:\/\//, ''),
      plain: true,
      ts: name.length > 18 ? 56 : 66,
    }
  }),
]

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })

for (const c of cards) {
  for (const theme of ['light', 'dark']) {
    const q = new URLSearchParams({
      theme,
      kicker: c.kicker,
      title: c.title,
      sub: c.sub,
      url: c.url,
      tags: c.tags.join(','),
      ts: String(c.ts),
      plain: c.plain ? '1' : '0',
    })
    await page.goto(`${template}?${q.toString()}`)
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `${outDir}/${c.slug}-${theme}.png` })
  }
}
// Portfolio card: dedicated centered, photo template — crop-safe for LinkedIn's
// Featured/profile previews (content stays in a central safe zone).
await page.goto('file://' + resolve(__dirname, 'og-portfolio.html'))
await page.evaluate(() => document.fonts.ready)
await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r })))))
await page.screenshot({ path: `${outDir}/og-portfolio-light.png` })

await browser.close()

// Root og.png (social meta) = the centered portfolio card.
copyFileSync(`${outDir}/og-portfolio-light.png`, resolve(__dirname, '../public/og.png'))

console.log(`Generated ${cards.length} project cards x2 themes + portfolio card -> public/og-images/ (+ og.png)`)
