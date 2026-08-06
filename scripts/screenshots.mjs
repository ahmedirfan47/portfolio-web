import puppeteer from 'puppeteer'
import { mkdirSync } from 'node:fs'

const shots = [
  { slug: 'mehfil-ticket-booking', url: 'https://mehfil-ticket-booking-website.vercel.app/' },
  { slug: 'pink-pistachio',        url: 'https://pink-pistachio-website.vercel.app/' },
  { slug: 'wknd-coffee',           url: 'https://wknd-coffee-website.vercel.app/' },
  { slug: 'crescent-consulting',   url: 'https://www.crescentconsulting.live/' },
]

mkdirSync('public/screenshots', { recursive: true })
const browser = await puppeteer.launch()
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 2 })

for (const { slug, url } of shots) {
  console.log('capturing', slug)
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 })
  await new Promise((r) => setTimeout(r, 3000)) // let images/animations settle
  await page.screenshot({ path: `public/screenshots/${slug}.png` })
}

await browser.close()
console.log('done')