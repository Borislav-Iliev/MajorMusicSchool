// After `vite build`: writes one HTML file per page in sitemap.xml, plus llms.txt
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname } from 'node:path'
import { render, generalFaq } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const urls = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])

// Unknown addresses get the empty shell, so they don't flash the home page
writeFileSync('dist/app.html', template)

const pages = []
for (const url of urls) {
  const path = new URL(url).pathname
  let body = render(path)
  // React puts <title>, <meta> and <link> first; they belong in <head>
  const head = body.match(/^(?:<(?:meta|link)\b[^>]*>|<title>[^<]*<\/title>)*/)[0]
  body = body.slice(head.length)
  const title = head.match(/<title>([^<]*)<\/title>/)
  const description = head.match(/<meta name="description" content="([^"]*)"/)
  if (!title || !description) throw new Error(`No title or description for ${path}`)

  const html = template
    .replace(/\s*<meta name="description"[^>]*>/, '') // the page brings its own
    .replace('</head>', () => `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  // structured data the page carries, reused for llms.txt so the facts have one source
  const data = [...body.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap((m) => { const json = JSON.parse(m[1]); return json['@graph'] ?? [json] })
  pages.push({ url, title: title[1], description: description[1], data })
}

const data = pages.flatMap((p) => p.data)
const teachers = data.filter((d) => d['@type'] === 'Person' && d.jobTitle)
const offers = data.find((d) => d.hasOfferCatalog)?.hasOfferCatalog.itemListElement ?? []
if (!teachers.length || !offers.length) throw new Error('Teachers or prices are missing from the built pages')

writeFileSync('dist/llms.txt', `# Major Music School

> Музикално училище в Пловдив с индивидуални и групови уроци по музика за деца и възрастни.

## Контакти

- Адрес: ул. Захари Стоянов №69, Пловдив, България
- Телефони: 0893 641 786, 0893 632 193
- Имейл: majormusicschool03@gmail.com

## Преподаватели

${teachers.map((t) => `### ${t.name} – ${t.jobTitle}\n\n${t.description}`).join('\n\n')}

## Цени

${offers.map((o) => `- ${o.name} (${o.category}): ${o.description}`).join('\n')}

## Страници

${pages.map((p) => `- [${p.title}](${p.url}): ${p.description}`).join('\n')}

## Често задавани въпроси

${generalFaq.map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}
`)
rmSync('dist-ssr', { recursive: true })
console.log(`Prerendered ${pages.length} pages and llms.txt`)
