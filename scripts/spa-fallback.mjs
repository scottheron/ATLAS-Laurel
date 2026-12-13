// GitHub Pages SPA support, run after `vite build`:
//  - dist/404.html = dist/index.html
//  - dist/<route>/index.html for all 21 pages + 40 blog posts so refreshes return HTTP 200.
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve(process.argv[2] || 'dist')
const indexHtml = fs.readFileSync(path.join(dist, 'index.html'))
fs.writeFileSync(path.join(dist, '404.html'), indexHtml)

const pages = JSON.parse(fs.readFileSync('src/data/pages.json', 'utf8'))
const posts = JSON.parse(fs.readFileSync('src/data/posts.json', 'utf8'))

const routes = new Set()
for (const slug of Object.keys(pages)) {
  if (slug !== 'home') routes.add(`/${slug}`)
}
for (const post of posts) {
  routes.add(post.path)
}

let count = 0
for (const route of routes) {
  const dir = path.join(dist, route)
  if (fs.existsSync(path.join(dir, 'index.html'))) continue
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), indexHtml)
  count++
}
console.log(`spa-fallback: wrote 404.html and ${count} route index.html files`)
