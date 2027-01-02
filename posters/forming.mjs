// Makes the 4 "How it is formed" sheets from src/data/forming.ts.   node posters/forming.mjs   → public/posters/forming.pdf + one picture per sheet + where each word is
import { SYLLABLES, VOWEL_COLS } from '../src/data/combos.ts'
import { CHOICES, CUT_RULE, RECIPE, TRAINS, splitCell, whyVowel } from '../src/data/forming.ts'
import { PIC } from '../src/data/syllableArt.ts'
import { frToDev, frToSay } from '../src/lib/devanagari.ts'
import { FACES, FONTS, H, W, renderSheets } from './print.mjs'

const plain = (w) => w.replace(/[[\]]/g, '')
const mark = (w) => w.replaceAll('[', '<b>').replaceAll(']', '</b>')
const np = (s) => `<span class="np">${s}</span>`
const both = (t) => `${t.en}${np(t.np)}`
const word = (w, en, ne, pic) => `<div class="ex" data-fr="${plain(w)}"><span class="pic">${pic}</span><div><span class="fr">${mark(w)}</span><small>${np(frToDev(plain(w)))} · <i>${frToSay(plain(w))}</i></small><small>${en} · ${np(ne)}</small></div></div>`
const total = 4
const sheet = (n, title, ne, lead, body) => `<section class="sheet"><header><h1>${title}</h1>${np(ne)}<em>${n}/${total}</em></header><p class="lead">${both(lead)}</p>${body}</section>`

const cell = (row, v) => { const r = SYLLABLES.find((x) => x.c.startsWith(row)); return { r, x: r.cells.find((c) => c.v === v) } }
const equation = ([row, v]) => {
  const { r, x } = cell(row, v), [c, w] = splitCell(x.letters), m = VOWEL_COLS.find((k) => k.v === v).mark
  return `<div class="eq"><div class="sum"><span class="c">${c}</span><s>+</s><span class="v">${w}</span><s>=</s><span class="all"><span class="c">${c}</span><span class="v">${w}</span></span></div><div class="sum ne">${np(r.dev)}<s>+</s>${np(m)}<s>=</s>${np(x.dev)}<i>${x.say}</i></div>${word(...x.word, PIC[plain(x.word[0])])}</div>`
}
const recipe = sheet(1, 'How to form a syllable', 'अक्षर कसरी बन्छ', { en: 'Consonant + vowel = one sound, in one breath.', np: 'व्यञ्जन + स्वर = एउटै आवाज, एकै सासमा।' },
  `<div class="steps">${RECIPE.map((s, i) => `<div class="step"><b class="n">${i + 1}</b><span class="pic">${s.icon}</span><h3>${both(s)}</h3><p>${both(s.more)}</p></div>`).join('')}</div>
<div class="grid four big">${[['b', 'a'], ['m', 'è'], ['l', 'ou'], ['p', 'on'], ['r', 'oi'], ['p', 'in'], ['c', 'i'], ['g', 'i']].map(equation).join('')}</div>`)

const teams = [['p', 'o', 'eau'], ['j', 'o', 'au'], ['n', 'è', 'ei'], ['ch', 'è', 'ai'], ['b', 'ou', 'ou'], ['f', 'eu', 'eu'], ['s', 'eu', 'œu'], ['p', 'oi', 'oi'], ['ch', 'an', 'an'], ['j', 'an', 'am'], ['d', 'on', 'on'], ['m', 'in', 'ain']]
const vowels = sheet(2, 'How vowels team up', 'स्वर कसरी जोडिन्छ', { en: 'Two or three letters, but only one sound. Never say them one by one.', np: 'दुई वा तीन अक्षर, तर एउटै आवाज। एक-एक गरेर नभन्नुहोस्।' },
  `<div class="grid four big">${teams.map(([row, v, w]) => { const { x } = cell(row, v), col = VOWEL_COLS.find((k) => k.v === v); if (splitCell(x.letters)[1] !== w) throw new Error(`${x.letters} has no ${w}`); const head = { o: 'ओ', è: 'ए', ou: 'ऊ', eu: 'उ', oi: 'वा', an: 'आँ', on: 'ओँ', in: 'एँ' }[v]
    return `<div class="eq"><div class="sum team">${[...w].map((l) => `<span class="v">${l}</span>`).join('<s>+</s>')}<s>=</s><span class="all">${np(head)} <i>${col.say}</i></span></div><p class="why">${both(whyVowel(v, w))}</p>${word(...x.word, PIC[plain(x.word[0])])}</div>` }).join('')}</div>`)

const letters = sheet(3, 'Which letter do I write?', 'कुन अक्षर लेख्ने?', { en: 'Hear the sound, then look at what comes next.', np: 'आवाज सुन्नुहोस्, अनि पछि के आउँछ हेर्नुहोस्।' },
  `<div class="roads">${CHOICES.map((c) => `<div class="road"><div class="hear">👂${np(c.dev)}<i>${c.say}</i></div><div class="lanes">${c.lanes.map((l) => `<div class="lane"><span class="next">${both(l.next)}</span><s>➜</s><strong>${l.write}</strong>${word(...l.word, l.pic)}</div>`).join('')}</div><p class="idea">💡 ${both(c.idea)}</p></div>`).join('')}</div>`)

const car = (s) => s.replace(/\((.+?)\)/, '<del>$1</del>')
const words = sheet(4, 'How to build a word', 'शब्द कसरी बन्छ', { en: `✂️ ${CUT_RULE.en}`, np: CUT_RULE.np },
  `<div class="grid four trains">${TRAINS.map((w) => `<div class="eq"><div class="cars">${w.cars.map(([s, d], i) => `<div class="car k${i}"><span class="fr">${car(s)}</span>${np(d)}</div>`).join('<s>+</s>')}</div>${word(w.fr, w.en, w.np, w.pic)}<p class="why">${both(w.tip)}</p></div>`).join('')}</div>`)

const css = `@page{size:11in 8.5in;margin:0}*{box-sizing:border-box;margin:0}html{-webkit-print-color-adjust:exact}
body{width:${W}px;color:#111827;font:500 13px/1.25 Inter,"Noto Sans Devanagari",sans-serif;background:#fff}
.np{font-family:"Noto Sans Devanagari",sans-serif}i{font-style:normal;color:#1d4ed8;font-weight:600}h1,h3,.fr,.sum,strong,.n{font-family:Outfit,"Noto Sans Devanagari",sans-serif}s{text-decoration:none;color:#6b7280;margin:0 5px;font-weight:600}
.sheet{width:${W}px;height:${H}px;padding:26px 30px 24px;display:flex;flex-direction:column;gap:9px;overflow:hidden;break-after:page}.sheet:last-child{break-after:auto}
header{display:flex;align-items:baseline;gap:14px;border-bottom:4px solid #111827;padding-bottom:3px}h1{font-size:30px;line-height:1.1;font-weight:800}header .np{font-size:20px;font-weight:700;color:#4b5563}header em{margin-left:auto;font:700 14px Inter;color:#4b5563}
.lead{font-size:14px;font-weight:600}.lead .np{margin-left:10px;color:#4b5563}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.step{position:relative;border:2.5px solid #ca8a04;background:#fefce8;border-radius:14px;padding:9px 11px 9px 52px}.step .n{position:absolute;left:11px;top:9px;width:32px;height:32px;border-radius:50%;background:#ca8a04;color:#fff;display:grid;place-items:center;font-size:19px}.step>.pic{position:absolute;left:12px;top:48px;font-size:26px}.step h3{font-size:18px;line-height:1.2}.step h3 .np{display:block;font-size:15px}.step p{font-size:13px;margin-top:3px}.step p .np{display:block;color:#4b5563}
.grid{flex:1;display:grid;gap:9px;min-height:0;grid-auto-rows:minmax(0,1fr)}.four{grid-template-columns:repeat(4,1fr)}
.eq{border:2px solid #cbd5e1;border-radius:14px;padding:8px 11px;display:flex;flex-direction:column;justify-content:space-between;min-width:0;min-height:0}
.sum{font-size:36px;font-weight:800;line-height:1.25;white-space:nowrap;display:flex;align-items:center}.sum s{font-size:22px}.c{color:#1d4ed8}.v{color:#b91c1c}.all{background:#fef3c7;border-radius:9px;padding:0 8px}.sum.ne{font-size:27px;line-height:1.3}.sum.ne i{font:600 17px Inter;margin-left:9px}.sum.team{font-size:32px}.sum.team s{font-size:19px;margin:0 4px}.sum.team i{font:600 16px Inter}
.why{font-size:12.5px;font-weight:600;line-height:1.3}.why .np{display:block;color:#4b5563}
.ex{display:flex;align-items:center;gap:8px;border-top:1.5px solid #d1d5db;padding-top:4px}.ex .pic{font-size:29px;line-height:1}.ex .fr{font-size:20px;font-weight:700;line-height:1.1}.ex small{display:block;font-size:12.5px;line-height:1.3}.fr b{color:#c2410c}
.roads{flex:1;display:flex;flex-direction:column;gap:9px;min-height:0}.road{flex:1;display:grid;grid-template-columns:86px 1fr 172px;gap:10px;align-items:stretch;border:2px solid #cbd5e1;border-radius:14px;padding:6px 10px 6px 6px;min-height:0}.hear{background:#fef3c7;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:17px}.hear .np{font-size:36px;font-weight:700;line-height:1.25}
.lanes{display:flex;gap:10px;min-width:0}.lane{flex:1;min-width:0;border-left:2px dashed #cbd5e1;padding-left:9px;display:grid;grid-template-columns:1fr auto auto;align-content:center;align-items:center;gap:3px 0}.lane:first-child{border:0;padding-left:0}.lane .next{font-size:12px;font-weight:600;line-height:1.2}.lane .next .np{display:block;color:#4b5563}.lane strong{font-size:32px;line-height:1.05;color:#b91c1c}.lane .ex{grid-column:1/-1}.lane .ex .pic{font-size:23px}.lane .ex .fr{font-size:17px}.lane .ex small{font-size:11.5px}.idea{font-size:13px;font-weight:600;align-self:center;background:#fefce8;border-radius:10px;padding:7px 9px}.idea .np{display:block;color:#4b5563}
.cars{display:flex;align-items:center}.cars s{margin:0 1px}.car{border:2.5px solid;border-radius:10px;padding:0 5px;text-align:center}.car .fr{display:block;font-size:22px;font-weight:800;line-height:1.15;color:#111827}.car .np{font-size:15px;font-weight:700;line-height:1.2;color:#111827}.k0{border-color:#1d4ed8;background:#eff6ff}.k1{border-color:#b91c1c;background:#fef2f2}.k2{border-color:#7e22ce;background:#faf5ff}del{color:#9ca3af}.big .sum{font-size:39px}.big .sum s{margin:0 3px}.big .all{padding:0 6px}.big .sum.ne{font-size:38px}.big .sum.ne i{font-size:23px}.big .sum.team{font-size:38px;line-height:1.35}.big .sum.team i{font-size:21px}.big .why{font-size:15px}.big .ex .pic{font-size:42px}.big .ex .fr{font-size:25px}.big .ex small{font-size:14.5px}.trains{gap:7px 9px}.trains .eq{padding:6px 9px}.trains .why{font-size:12px;line-height:1.2}.trains .ex small{font-size:12px;line-height:1.2}.trains .ex .fr{font-size:18px}`
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>How French combinations are formed</title>${FONTS}<style>${css}</style></head><body>${FACES}${[recipe, vowels, letters, words].join('')}</body></html>`
await renderSheets({ name: 'forming', html, total, spots: true, check: '.sheet,.eq,.step,.road,.lane,.sum,.cars,.ex,.car' })
