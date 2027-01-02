// npm run paid:build: the course for subscribers, plus the open pages (/welcome, /terms), in dist-paid/
import { execSync } from 'node:child_process'
import { cpSync, existsSync, readdirSync, unlinkSync } from 'node:fs'

execSync('npx tsc -b && npx vite build --mode paid', { stdio: 'inherit' })
cpSync('paid/public', 'dist-paid', { recursive: true })
// This file is for the free hosting; the server does that work here
if (existsSync('dist-paid/_redirects')) unlinkSync('dist-paid/_redirects')
const pdf = readdirSync('dist-paid', { recursive: true }).filter((f) => /book.*\.pdf$|guide\.pdf$/i.test(String(f)))
if (pdf.length) throw new Error(`A private PDF is in the build: ${pdf.join(', ')}`)
console.log('✅ dist-paid is ready')
