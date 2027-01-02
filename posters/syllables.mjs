// Makes the consonant + vowel wall poster (French बाह्रखरी) from src/data/combos.ts.   node posters/syllables.mjs
// Writes public/posters/syllables.pdf (Letter, landscape), one picture per sheet, and src/data/posters/syllables.json (where each word is).
import { SYLLABLES } from '../src/data/combos.ts'
import { PIC, TIP, VOWELS } from '../src/data/syllableArt.ts'
import { FACES, FONTS, H, W, renderSheets } from './print.mjs'
import { frToDev, frToSay } from '../src/lib/devanagari.ts'

const plain = (w) => w.replace(/[[\]]/g, '')
const mark = (w) => w.replaceAll('[', '<b>').replaceAll(']', '</b>')
const sound = (w) => `<span class="np">${frToDev(plain(w))}</span> · <i>${frToSay(plain(w))}</i>`


const KIND = { a: 'm', é: 'm', è: 'm', e: 'm', i: 'm', o: 'r', u: 'r', ou: 'r', eu: 'r', oi: 'm', an: 'n', on: 'n', in: 'n' }
// Boxes where the spelling of the consonant changes
const NORMAL = { c: 'c', f: 'f', g: 'g', j: 'j', s: 's', t: 't', z: 'z' }
const first = (r) => r.c.split(' ')[0]
const changed = (r, x) => { const n = NORMAL[first(r)]; return n && (!x.letters.startsWith(n) || (n === 'g' && /^gu[eéè i]|^gueu/.test(x.letters)) || (n === 't' && x.letters.startsWith('th'))) }

const total = 9
const sheet = (n, title, np, body, cls = '') => `<section class="sheet ${cls}"><header><h1>${title}</h1><span class="np">${np}</span><em>${n}/${total}</em></header>${body}</section>`
const spot = (fr) => `data-fr="${plain(fr)}"`

const vowels = sheet(1, 'The 13 vowels: move your mouth', '१३ स्वर: मुख चलाउनुहोस्', `<div class="vgrid">${VOWELS.map(([v, dev, say, sp, face, en, np, w, wen, wnp, pic]) => `
<div class="v ${KIND[v]}" ${spot(w)}><div class="top"><svg><use href="#${face}"/></svg><strong>${v}</strong><div class="snd"><span class="np">${dev}</span><i>${say}</i></div></div>
<div class="sp">${sp.split(' ').join(' · ')}</div><div class="how">${en}<span class="np">${np}</span></div>
<div class="ex"><span class="pic">${pic}</span><div><span class="fr">${mark(w)}</span><small>${sound(w)}</small><small class="mean">${wen} · <span class="np">${wnp}</span></small></div></div></div>`).join('')}
<div class="v tip"><h3>Join them</h3><p class="sum np">ब + ा = बा</p><p class="sum">b + a = <b>ba</b></p><p class="sum">ch + at = <b>chat</b> 🐱</p><p>French joins like Nepali.<span class="np">नेपालीजस्तै जोडिन्छ।</span></p></div>
<div class="v tip"><h3>Nose sounds</h3><p class="sum">b<b>on</b> <span class="np">बोँ</span></p><p class="sum">bo<b>nn</b>e <span class="np">बोन</span></p><p>Do not say the n. With nn or a vowel after, say it.<span class="np">n नबोल्नुहोस्। पछि nn वा स्वर आए बोल्नुहोस्।</span></p></div></div>
<footer><span>Black = <span class="np">नेपाली आवाज</span> · <i>Blue = English sound</i></span><b class="k m">open, smile</b><b class="k r">round lips <span class="np">गोलो ओठ</span></b><b class="k n">nose <span class="np">नाक</span></b><span>One more: <b>un</b> = <span class="np">अँ</span> (uhn), as in <b>l<u>un</u>di</b>, Monday, <span class="np">सोमबार</span>.</span></footer>`)

const chart = (n, rows, part) => sheet(n, 'French बाह्रखरी', part, `<table><thead><tr><th></th>${VOWELS.map(([v, d, s]) => `<th class="${KIND[v]}"><strong>${v}</strong><span class="np">${d}</span> <i>${s}</i></th>`).join('')}</tr></thead><tbody>${rows.map((r) => `
<tr><th><strong>${r.c.replaceAll(' · ', '<s>·</s>')}</strong><span class="np">${r.dev}</span></th>${VOWELS.map(([v]) => { const x = r.cells.find((c) => c.v === v); return x ? `<td class="${KIND[v]} ${changed(r, x) ? 'ch' : ''}" ${spot(x.word[0])}><strong${x.letters.length > 4 ? ' style="font-size:21px"' : ''}>${x.letters}</strong><span class="np">${x.dev}</span> <i>${x.say}</i></td>` : '<td class="none"></td>' }).join('')}</tr>`).join('')}</tbody></table>
<footer><b class="k chk">dashed box</b><span>The spelling changes to keep the sound. <span class="np">आवाज जोगाउन अक्षर फेरिन्छ।</span></span><span><i>Blue = English sound. ü = ee with kiss lips.</i></span><span class="r2">Read across, then down. <span class="np">पहिले तेर्सो, अनि ठाडो पढ्नुहोस्।</span></span></footer>`, 'chart')

const band = (r) => {
  const cells = r.cells.map((x) => { const [w, en, np] = x.word; return `<div class="cell ${KIND[x.v]} ${changed(r, x) ? 'ch' : ''} ${en.length + np.length > 28 ? 'tight' : ''}" ${spot(w)}><div class="syl"><strong>${x.letters}</strong><span class="pic${/^\d.*\d/u.test(PIC[plain(w)] ?? '') ? ' two' : ''}">${PIC[plain(w)] ?? ''}</span></div><div class="snd2"><span class="np">${x.dev}</span> · <i>${x.say}</i></div><div class="fr">${mark(w)}</div><small>${sound(w)}</small><small class="mean">${en} · <span class="np">${np}</span></small></div>` })
  if (r.note) cells.push(`<div class="cell tip">⚠️ ${r.note.en}<span class="np">${r.note.np}</span></div>`)
  const free = 14 - cells.length
  if (free) cells.push(`<div class="cell mine" style="grid-column:span ${free}">✍️ My word${free > 1 ? 's' : ''} <span class="np">मेरो शब्द</span></div>`)
  const [en, np] = TIP[first(r)]
  return `<div class="band"><div class="letter"><strong class="${r.c.length > 5 ? 'long' : ''}">${r.c}</strong><span class="np dev">${r.dev}</span><p>👄 ${en}<span class="np">${np}</span></p></div><div class="cells">${cells.join('')}</div></div>`
}
const tricks = `<div class="tricks"><h2>4 tricks to remember <span class="np">४ वटा जुक्ति</span></h2><div>
<p><b class="big">c → qu</b> before e, i: <b>ca</b>fé, <b>qui</b>. Both say <span class="np">क</span>.<span class="np l">e, i अघि qu लेख्नुहोस्। आवाज क नै रहन्छ।</span></p>
<p><b class="big">ç = s</b> The tail 🐍 keeps <span class="np">स</span> before a, o, u: le<b>çon</b>.<span class="np l">ç को पुच्छरले a, o, u अघि स जोगाउँछ।</span></p>
<p><b class="big">s or ss</b> One s between vowels = z: poi<b>s</b>on ☠️. Two = s: poi<b>ss</b>on 🐟.<span class="np l">दुई स्वर बीच: एउटा s = z, दुईटा ss = स।</span></p>
<p><b class="big">g → gu, ge</b> <b>gui</b>tare keeps <span class="np">ग</span>. pi<b>geon</b> keeps the soft zh.<span class="np l">gu ले ग, ge ले नरम zh जोगाउँछ।</span></p></div>
<footer><span>📌 <b>2 minutes a day:</b> cover the sounds, read one row aloud, check, then write your own word in an empty box. <span class="np">आवाज छोप्नुहोस्, एक लहर ठूलो स्वरले पढ्नुहोस्, जाँच्नुहोस्, अनि आफ्नो शब्द लेख्नुहोस्।</span></span></footer></div>`

const sheets = [vowels, chart(2, SYLLABLES.slice(0, 9), 'Part 1 · भाग १'), chart(3, SYLLABLES.slice(9), 'Part 2 · भाग २')]
for (let i = 0; i < SYLLABLES.length; i += 3) {
  const rows = SYLLABLES.slice(i, i + 3)
  sheets.push(sheet(4 + i / 3, `Words with ${rows.map((r) => `<b>${first(r)}</b>`).join(', ')}`, 'शब्द, आवाज र अर्थ', rows.map(band).join('') + (rows.length < 3 ? tricks : ''), 'words'))
}

const css = `@page{size:11in 8.5in;margin:0}*{box-sizing:border-box;margin:0}html{-webkit-print-color-adjust:exact}
body{width:${W}px;color:#111827;font:500 12px/1.25 Inter,"Noto Sans Devanagari",sans-serif;background:#fff}
.np{font-family:"Noto Sans Devanagari",sans-serif}i{font-style:normal;color:#1d4ed8;font-weight:600}strong,h1,h2,h3,.fr,.sum,.big{font-family:Outfit,"Noto Sans Devanagari",sans-serif}
.sheet{width:${W}px;height:${H}px;padding:26px 30px 22px;display:flex;flex-direction:column;gap:8px;overflow:hidden;break-after:page}.sheet:last-child{break-after:auto}
header{display:flex;align-items:baseline;gap:14px;border-bottom:4px solid #111827;padding-bottom:3px}h1{font-size:28px;line-height:1.1;font-weight:800}h1 b{color:#c2410c}header .np{font-size:18px;font-weight:700;color:#4b5563}header em{margin-left:auto;font:700 14px Inter;color:#4b5563}
.m{--c:#b91c1c;--b:#fef2f2}.r{--c:#1d4ed8;--b:#eff6ff}.n{--c:#7e22ce;--b:#faf5ff}
footer{display:flex;align-items:center;gap:12px;font-size:13px;margin-top:auto}.k{border:2px solid var(--c);background:var(--b);color:var(--c);border-radius:99px;padding:1px 11px;white-space:nowrap}.k.chk{--c:#92400e;--b:#fef9c3;border-style:dashed}.r2{margin-left:auto}
.vgrid{flex:1;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(3,1fr);gap:8px;min-height:0}
.v{border:3px solid var(--c);border-radius:16px;padding:7px 10px;display:flex;flex-direction:column;min-width:0;min-height:0}.v .top{display:flex;align-items:center;gap:8px}.v svg{width:48px;height:48px;flex:none}.v strong{font-size:54px;line-height:.95;font-weight:800;color:var(--c)}.v .snd{margin-left:auto;text-align:center;font-size:18px;line-height:1.1}.v .snd .np{display:block;font-size:30px;font-weight:700;line-height:1.25}
.sp{font:700 15px Outfit;color:var(--c);background:var(--b);border-radius:8px;padding:2px 8px;margin:4px 0}.how{font-size:13px;font-weight:600}.how .np{display:block;font-size:12.5px;color:#4b5563}
.ex{display:flex;align-items:center;gap:8px;margin-top:auto;border-top:1.5px solid #d1d5db;padding-top:4px}.ex .pic{font-size:32px;line-height:1}.ex .fr{font-size:21px;font-weight:700;line-height:1.1}.ex small{display:block;font-size:12.5px;line-height:1.3}.fr b,.sum b,.tricks p b{color:#c2410c}
.v.tip{--c:#ca8a04;background:#fefce8}.tip h3{font-size:20px}.tip .sum{font-size:24px;font-weight:700;line-height:1.25}.v.tip p:last-child{font-size:13px;font-weight:600;margin-top:auto}.v.tip p .np{display:block;color:#4b5563}.v.tip p.sum .np{display:inline}u{text-decoration:none;color:#7e22ce}
table{flex:1;border-collapse:separate;border-spacing:3px;table-layout:fixed;width:100%}th,td{text-align:center;padding:0;border-radius:8px;white-space:nowrap;overflow:hidden;line-height:1.15}
thead th{border:2px solid var(--c);background:var(--b)}thead th:first-child{border:0;background:none}thead strong{display:block;font-size:25px;color:var(--c);line-height:1}tbody tr{height:11%}tbody th{background:#fef3c7;border:2px solid #111827}tbody th strong{display:block;font-size:20px;line-height:1.05;white-space:normal}tbody th strong s{text-decoration:none;font-size:13px;margin:0;color:#6b7280}tbody th .np{font-size:19px;color:#92400e}
td{background:#fff;border:2px solid #cbd5e1}td strong{display:block;font-size:25px;letter-spacing:-.3px;font-weight:700;line-height:1;margin-bottom:5px;color:var(--c)}td .np{font-size:16.5px;font-weight:700}td i{font-size:12px}td.ch{border:2px dashed #b45309;background:#fefce8}td.none{border:0;background:none}
.band{flex:1;display:grid;grid-template-columns:118px 1fr;gap:6px;min-height:0}.letter{background:#fef3c7;border:2.5px solid #111827;border-radius:14px;padding:8px;text-align:center;display:flex;flex-direction:column;justify-content:center}.letter strong{font-size:44px;line-height:1;white-space:nowrap}.letter strong.long{font-size:26px}.letter .dev{font-size:36px;line-height:1.35;font-weight:700;color:#92400e}.letter p{font-size:12px;font-weight:600;margin-top:4px;line-height:1.3}.letter p .np{display:block;color:#4b5563;margin-top:3px}
.cells{display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:1fr 1fr;gap:5px;min-height:0}.cell{border:1.5px solid #cbd5e1;border-left:5px solid var(--c);border-radius:9px;padding:3px 5px 2px 6px;min-width:0;min-height:0;overflow:hidden;line-height:1.2}
.syl{display:flex;justify-content:space-between;align-items:center;height:28px;margin-bottom:2px}.cell .np{line-height:1}.syl strong{font-size:25px;line-height:1;color:var(--c)}.syl .pic{font-size:23px;line-height:1.05;white-space:nowrap}.syl .two{font-size:15px}.snd2{font-size:13px}.snd2 .np{font-size:15.5px;font-weight:700}.cell .fr{font-size:16.5px;font-weight:600;line-height:1.1;white-space:nowrap}.cell small{display:block;font-size:10.8px;line-height:1.18;letter-spacing:-.1px;color:#374151}.cell .mean{font-weight:600;color:#111827}
.cell.ch{border:2px dashed #b45309;border-left:5px solid var(--c);background:#fefce8}.cell.tip{border:2px solid #ca8a04;background:#fefce8;font-size:11px;font-weight:600;display:flex;flex-direction:column;justify-content:center}.cell.tip .np{color:#4b5563;margin-top:3px;line-height:1.25}.cell.tight small{font-size:9.6px;letter-spacing:-.2px}.cell.mine{border:2px dashed #9ca3af;color:#6b7280;font-size:11.5px;font-weight:600}
.tricks{flex:1;border:3px solid #ca8a04;border-radius:14px;padding:8px 14px;display:flex;flex-direction:column;min-height:0}.tricks h2{font-size:21px}.tricks>div{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:6px}.tricks p{font-size:16px;line-height:1.4}.tricks .big{display:block;font-size:30px;line-height:1.2}.tricks .l{display:block;color:#4b5563;font-size:15px;margin-top:3px}`
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>French consonant + vowel wall poster</title>${FONTS}<style>${css}</style></head><body>${FACES}${sheets.join('')}</body></html>`

const noPic = SYLLABLES.flatMap((r) => r.cells).map((x) => plain(x.word[0])).filter((w) => !PIC[w])
console.log(`words without a picture: ${noPic.join(', ') || 'none'}`)
await renderSheets({ name: 'syllables', html, total, spots: true })
