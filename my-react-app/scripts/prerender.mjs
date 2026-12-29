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
  pages.push({ url, title: title[1], description: description[1] })
}

writeFileSync('dist/llms.txt', `# Major Music School

> Музикално училище в Пловдив с индивидуални и групови уроци по музика за деца и възрастни.

## Страници

${pages.map((p) => `- [${p.title}](${p.url}): ${p.description}`).join('\n')}

## Често задавани въпроси

${generalFaq.map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}
`)
rmSync('dist-ssr', { recursive: true })
console.log(`Prerendered ${pages.length} pages and llms.txt`)
