// Makes the 4 "all lessons" sheets (A0 + Units 0.1, 0.2, 0.4).   node posters/lessons.mjs   → public/posters/lessons.pdf + one picture per sheet + tap positions
import { LESSON_SHEETS } from '../src/data/lessonSheets.ts'
import { LETTERS } from '../src/data/units/letters.ts'
import { frToDev, frToSay } from '../src/lib/devanagari.ts'
import { FACES, FONTS, H, W, renderSheets } from './print.mjs'

const plain = (w) => w.replace(/[[\]()]/g, '').replaceAll('‿', ' ')
const mark = (w) => w.replaceAll('[', '<b>').replaceAll(']', '</b>').replace(/\((.+?)\)/g, '<del>$1</del>')
const np = (s) => `<span class="np">${s}</span>`
const both = (s) => { const [en, ne] = s.split(' | '); return `${en}${ne ? np(ne) : ''}` }
const trim = (s) => s.replace(/[.?!\s]+$/, '')
const sound = (w) => `${np(trim(frToDev(plain(w))))} · <i>${trim(frToSay(plain(w)))}</i>`
const spot = (w) => `data-fr="${plain(w)}"`
const face = (f) => `<svg class="face"><use href="#${f}"/></svg>`
/** One example: "[ca]fé | coffee | कफी | ☕". [ ] = the part to look at, ( ) = silent letters. */
const ex = (line) => { const [w, en, ne, pic] = line.split(' | '); return `<div class="ex" ${spot(w)}><div class="w"><span class="pic">${pic}</span><span class="fr">${mark(w)}</span></div><small>${sound(w)}</small><small>${en} · ${np(ne)}</small></div>` }
/** Formula words: *x = red, ~x = silent, @smile = face, {ए|ay} = the sound, + = ➜ and · = signs, the rest is blue */
const formula = (s) => s.split(' ').map((x) => (/^(\+|=|➜|·|≠|\/)$/.test(x) ? `<s>${x}</s>` : x[0] === '*' ? `<span class="v">${x.slice(1).replace('_', ' ')}</span>` : x[0] === '~' ? `<del>${x.slice(1)}</del>` : x[0] === '@' ? face(x.slice(1)) : x[0] === '{' ? (([d, say]) => `<span class="all">${np(d)}${say ? ` <i>${say}</i>` : ''}</span>`)(x.slice(1, -1).split('|')) : `<span class="c">${x}</span>`)).join('')
const card = (block) => {
  const [title, f, why, ...examples] = block.trim().split('\n')
  return `<div class="eq"><h3>${both(title)}</h3><div class="sum">${f.split(' // ').map((x) => `<div>${formula(x)}</div>`).join('')}</div><p class="why">${both(why)}</p><div class="two">${examples.map(ex).join('')}</div></div>`
}
const list = (title, why, rows) => `<div class="eq"><h3>${both(title)}</h3><p class="why">${both(why)}</p><div class="list">${rows.trim().split('\n').map((x) => { const [sign, fr] = x.split(' | '); return `<div ${spot(fr)}><b>${sign}</b><div><span class="fr">${fr}</span><small>${sound(fr)}</small></div></div>` }).join('')}</div></div>`
const cards = (s) => s.trim().split('\n\n').map(card).join('')
const total = LESSON_SHEETS.length
const sheet = (n, body, cls) => { const { title, lead } = LESSON_SHEETS[n - 1]; return `<section class="sheet ${cls}"><header><h1>${title.en}</h1>${np(title.np)}<em>${n}/${total}</em></header><p class="lead">${lead.en}${np(lead.np)}</p>${body}</section>` }

// 1 · Unit 0.1
const FAM = { é: '#1d4ed8', è: '#b91c1c', a: '#15803d', i: '#7e22ce', u: '#c2410c', e: '#475569', o: '#0f766e' }
const letters = sheet(1, `<div class="abc">${LETTERS.map((l) => `<div class="let" ${spot(l.c)} style="--k:${FAM[l.fam]}"><b>${l.c}</b>${np(frToDev(l.c))}<i>${frToSay(l.c)}</i></div>`).join('')}</div>
<p class="note">💡 ${both(`<b>J’ai GG:</b> G = जे and J = जी, the opposite of English. E = उ, I = ई. | <b>J’ai GG:</b> G = जे, J = जी, अङ्ग्रेजीको उल्टो। E = उ, I = ई।`)}</p>
<div class="grid four">${cards(`
é goes up ↗ | माथि जान्छ
@smile *é = {ए|ay}
Smile, short sound. Starts with é? Try an s: école ➜ school. | मुस्कान, छोटो आवाज। é बाट सुरु? s राख्नुहोस्: école ➜ school।
le caf[é] | coffee | कफी | ☕
l'[é]cole | school | विद्यालय | 🏫

è goes down ↘ | तल झर्छ
@open *è = {ए|eh}
Jaw down, open mouth. ê, ai and ei sound the same. | बङ्गारा तल, मुख खुला। ê, ai, ei को पनि यही आवाज।
le p[è]re | father | बुबा | 👨
la m[è]re | mother | आमा | 👩

a or à? ou or où? | कुन लेख्ने?
a ≠ *à · ou ≠ *où
Same sound, new meaning. avait fits? Write a. ou bien fits? Write ou. | आवाज उही, अर्थ अर्कै। avait मिले a। ou bien मिले ou।
[à] Toronto | in Toronto | टोरन्टोमा | 📍
[où] | where | कहाँ | ❓

ê: the hat | टोपी
*ê = e + s
The hat hides an old s: forêt ➜ forest. Also on â, î, ô, û. | टोपीले पुरानो s लुकाउँछ: forêt ➜ forest। â, î, ô, û मा पनि।
la for[ê]t | forest | जंगल | 🌲
l'h[ô]pital | hospital | अस्पताल | 🏥

ë, ï: two dots | दुई थोप्ला
a + *ï = {आ·ई|a-ee}
Two dots cut the team: say both vowels. | दुई थोप्लाले जोडी छुट्याउँछ: दुवै स्वर भन्नुहोस्।
le ma[ï]s | corn | मकै | 🌽
No[ë]l | Christmas | क्रिसमस | 🎄

ç: the hook | अङ्कुसे
*ç + a, o, u = {स|s}
Without the hook, c is क here. Never write ç before e or i. | अङ्कुसे नभए यहाँ c = क। e, i अघि ç कहिल्यै लेखिँदैन।
le gar[ç]on | boy | केटा | 👦
fran[ç]ais | French | फ्रेन्च | 🇫🇷`)}${list('Spell an accent | accent को हिज्जे', 'First the letter, then its accent. | पहिले अक्षर, अनि accent।', `
é | E accent aigu
è | E accent grave
ê | E accent circonflexe
ë | E tréma
ç | C cédille`)}${list('Double letters, signs | दोहोरो, चिन्ह', 'deux L = deux ailes: two wings 🐦 | deux L = दुई पखेटा 🐦', `
LL | deux L
@ | arobase
. | point
- | trait d'union
_ | tiret bas`)}</div>`, 'one')

// 2 · A0 vowels and Unit 0.4
const vowels = sheet(2, `<div class="grid four">${cards(`
é, -er, -ez | बन्द ए
@smile *é = {ए|ay}
Smile, short. | मुस्कान, छोटो।
le caf[é] | coffee | कफी | ☕
parl[er] | to speak | बोल्नु | 🗣️

è, ê, ai, ei | खुला ए
@open *è = {ए|eh}
Open mouth, jaw down. | मुख खुला, बङ्गारा तल।
la m[è]re | mother | आमा | 👩
le l[ai]t | milk | दूध | 🥛

e in short words | साना शब्दको e
@lazy *e = {उ|uh}
Silent at the end of a long word. | लामो शब्दको अन्त्यमा मौन।
j[e] | I | म | ☝️
la tabl(e) | table | टेबल | 🪑

eu, œu | गोलो ओठको उ
@kiss *eu = {उ|uh}
Say ए, then round your lips. | ए भन्दै ओठ गोलो।
d[eu]x | two | दुई | ✌️
la s[œu]r | sister | दिदी, बहिनी | 👭

ou | ऊ
@kiss o + *u = {ऊ|oo}
Say ऊ like a wolf: ouuu! | ब्वाँसोजस्तै ऊ: ऊऊ!
le l[ou]p | wolf | ब्वाँसो | 🐺
v[ou]s | you | तपाईं | 🫵

u: not in Nepali | नेपालीमा छैन
ई + @kiss = {यु|ü}
Say ई, then only round your lips. | ई भन्दै ओठ मात्र गोलो पार्नुहोस्।
la r[u]e | street | सडक | 🛣️
le j[u]s | juice | जुस | 🧃

o, ô, au, eau | ओ
e + a + *u = {ओ|oh}
Three letters swim, only ओ comes out. | तीन अक्षर पौडिन्छन्, ओ मात्र निस्कन्छ।
l'[eau] | water | पानी | 💧
le vél[o] | bicycle | साइकल | 🚲

oi | वा
o + *i = {वा|wa}
Always वा. Never ओइ. | सधैँ वा। ओइ कहिल्यै होइन।
tr[oi]s | three | तीन | 3️⃣
m[oi] | me | म | 🙋

on, om 👃 | गोलो ओठ
@kiss o + *n = {ओँ|ohn}
Round lips, through the nose. No n. | ओठ गोलो, सास नाकबाट। n होइन।
la mais[on] | house | घर | 🏠
le p[on]t | bridge | पुल | 🌉

an, am, en, em 👃 | खुला मुख
@open a + *n = {आँ|ahn}
Say हाँ without ह. | ह बिनाको हाँ।
l'[en]f[an]t | child | बच्चा | 🧒
le t[em]ps | time, weather | समय, मौसम | ⏳

in, im, ain, ein 👃 | मुस्कान
@smile i + *n = {एँ|an}
Smile, air through the nose. | मुस्कान, सास नाकबाट।
le p[ain] | bread | पाउरोटी | 🥖
le mat[in] | morning | बिहान | 🌅

un, um 👃 | खुकुलो ओठ
@lazy u + *n = {अँ|uhn}
Loose lips. une has a real n: युन. | ओठ खुकुलो। une मा साँचो न: युन।
[un] | one, a | एक | 1️⃣
l[un]di | Monday | सोमबार | 📅

ien 👃 | येँ
i + *en = {येँ|yan}
A quick य, then smile. | छिटो य, अनि मुस्कान।
le ch[ien] | dog | कुकुर | 🐶
b[ien] | well | राम्ररी | 👍

oin 👃 | वेँ
@kiss o + *in = {वेँ|wan}
Kiss, then smile. | गोलो ओठ, अनि मुस्कान।
l[oin] | far | टाढा | 🔭
le bes[oin] | need | आवश्यकता | 🆘

The nose stops 🛑 | नाक बन्द
bon + *ne = bonne
Vowel or second n next? Say न. | पछि स्वर वा दोस्रो n? न भन्नुहोस्।
b[on] | good (m) | राम्रो | 👨
bo[nn]e | good (f) | राम्री | 👩

m before b and p 🧲 | b र p अघि m
n ➜ *m + b, p
b and p are magnets: they pull m. | b र p चुम्बक हुन्: m तान्छन्।
la cha[mb]re | bedroom | कोठा | 🛏️
la ja[mb]e | leg | खुट्टा | 🦵`)}</div>`, 'dense')

// 3 · A0 consonants and Unit 0.2
const consonants = sheet(3, `<div class="grid four">${cards(`
c has two sounds | c का दुई आवाज
c + *a,o,u = {क|k} // c + *e,i,y = {स|s}
c is soft next to e and i. | e र i सँग c नरम हुन्छ।
le [ca]fé | coffee | कफी | ☕
mer[ci] | thank you | धन्यवाद | 🙏

g has two sounds | g का दुई आवाज
g + *a,o,u = {ग|g} // g + *e,i,y = {ज|zh}
garage has both: hard ga, soft ge. | garage मा दुवै: कडा ga, नरम ge।
la [ga]re | station | स्टेसन | 🚉
rou[ge] | red | रातो | 🔴

s or ss? | s कि ss?
*a + s + *i = {ज़|z} // ss = {स|s}
One s between vowels buzzes. | दुई स्वरबीच एउटा s गुन्जिन्छ।
la mai[s]on | house | घर | 🏠
le poi[ss]on | fish | माछा | 🐟

ch and j | ch र j
ch = {श|sh} // j = {ज|zh}
Never च. j = श + your voice. | च होइन। j = श + घाँटीको आवाज।
le [ch]at | cat | बिरालो | 🐱
le [j]our | day | दिन | 🌞

qu and h | qu र h
qu = {क|k} // ~h = 🤫
qu: silent u. h alone: silent. | q पछिको u मौन। एक्लो h मौन।
[qu]i | who | को | 🙋
l'(h)ôtel | hotel | होटल | 🏨

ille, eil, ail | ail = आय्
*ille = {ईय्|eey} // *eil = {एय्|ehy}
No ल, except ville, mille, tranquille. | ल छैन। ville, mille, tranquille मा छ।
la f[ille] | girl | केटी | 👧
le sol[eil] | sun | घाम | ☀️

gn and tion | gn र tion
*gn = {ञ|ny} // *tion = {स्योँ|syohn}
The t of -tion says स. | -tion को t ले स भन्छ।
espa[gn]ol | Spanish | स्पेनिस | 🇪🇸
la sta[tion] | station | स्टेसन | 🚇

The French R | फ्रेन्च R
*r = 👅⬇️ + 💨
Tongue tip down. Breathe out in the throat, like a soft gargle. | जिब्रो तल। घाँटीबाट सास, हल्का कुल्लाजस्तै।
la [r]ue | street | सडक | 🛣️
me[r]ci | thank you | धन्यवाद | 🙏

Rhythm: a train 🚆 | लय: रेलजस्तै
ca · na · *DA➖
Equal beats, the last is longer. Question ↗, answer ↘. | ताली बराबर, अन्तिम लामो। प्रश्न ↗, उत्तर ↘।
Cana[da] | Canada | क्यानडा | 🍁
Ça va ? | you OK? | सन्चै? | ↗️

Last letter 😴 | अन्तिम अक्षर सुत्छ
peti ~t // peti *t + e = ⏰
d, p, s, t, x, z sleep. e wakes them. | d, p, s, t, x, z मौन। e ले ब्युँझाउँछ।
peti(t) | small (m) | सानो | 🐜
peti[te] | small (f) | सानी | 🐞

CaReFuL: say it | CaReFuL: बोल्नुहोस्
*C a *R e *F u *L
Last letter c, r, f or l? Usually say it. | अन्त्यमा c, r, f, l? प्रायः बोल्नुहोस्।
ave[c] | with | सँग | 🤝
neu[f] | nine, new | नौ, नयाँ | 9️⃣

-ent and -er | -ent र -er
ils + ~-ent = 🤫 // *-er = {ए|ay}
After ils, elles: silent. -ez = ए too. | ils, elles पछि मौन। -ez पनि ए।
ils parl(ent) | they speak | बोल्छन् | 👥
parl[er] | to speak | बोल्नु | 🗣️

Vowels crash ✂️ | स्वर काट्ने
l ~e + ami = *l'ami
Cut je me te se le la ce de ne que before a vowel or silent h. | स्वर वा मौन h अघि यी काट्नुहोस्।
[l']ami | friend | साथी | 🧑‍🤝‍🧑
[j']ai | I have | मसँग छ | 🎒

Never cut ✋ | कहिल्यै नकाट्ने
tu + as = *tu_as
tu, qui, elle stay whole. le onze too. ma amie ➜ mon amie. | tu, qui, elle पूरै रहन्छन्। le onze पनि।
[tu] as | you have | तिमीसँग छ | 👉
[le] hockey | hockey | हक्की | 🏒

Link: ZeN TV KoRea 📺 | जोड
s,x➜ *z · d➜ *t · f➜ *v
A vowel wakes the letter. n, k, r too. f ➜ v only with ans, heures. | स्वरले अक्षर ब्युँझाउँछ। n, k, r पनि।
le[s]‿amis | friends | साथीहरू | 👫
neu[f]‿ans | nine years | नौ वर्ष | 🎂

Never link 🚫 | कहिल्यै नजोड्ने
et ✕ elle · les ✕ héros
Not after et. Not before a special h, onze or oui. | et पछि र विशेष h, onze, oui अघि होइन।
[et] elle | and she | अनि उनी | 👩
les [h]éros | heroes | नायकहरू | 🦸`)}</div>`, 'dense')

// 4 · A0 first words
const say = (line) => { const [icon, fr, en, ne] = line.split(' | '); return `<div class="say" ${spot(fr)}><span class="pic">${icon}</span><div><span class="fr">${fr}</span><small>${sound(fr)}</small><small>${en} · ${np(ne)}</small></div></div>` }
const says = (s) => s.trim().split('\n').map(say).join('')
const DIGITS = '०१२३४५६७८९'
const num = (n, fr, how = '') => `<div class="num${fr.length > 13 ? ' long' : ''}" ${spot(fr)}><b>${n}</b><div><span class="fr">${fr}</span><small>${sound(fr)}</small>${how ? `<em>${how}</em>` : ''}</div><u class="np">${[...String(n)].map((d) => DIGITS[d]).join('')}</u></div>`
const UNITS = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept'.split(' ')
const TENS = [[20, 'vingt'], [30, 'trente'], [40, 'quarante'], [50, 'cinquante'], [60, 'soixante'], [70, 'soixante-dix', '60+10'], [80, 'quatre-vingts', '4×20'], [90, 'quatre-vingt-dix', '80+10'], [100, 'cent']]
const first = sheet(4, `<div class="grid four row1">${says(`☀️ | Bonjour | hello (day) | नमस्ते (दिउँसो)
🌆 | Bonsoir | good evening | शुभ साँझ
🛏️ | Bonne nuit | only at bedtime | सुत्ने बेला मात्र
✌️ | Salut | hi, bye (friends) | साथीलाई`)}</div>
<div class="row2"><div class="you"><h3>tu = तिमी</h3><p>${both('One friend, child or relative | एक साथी, बच्चा वा परिवार')}</p>${say('🧒 | Tu vas bien ? | Are you well? | सन्चै छौ?')}</div>
<div class="you vous"><h3>vous = तपाईं</h3><p>${both('Stranger, office, or many people. Not sure? vous. | अपरिचित, कार्यालय, वा धेरै जना। शङ्का भए vous।')}</p>${say('👩‍💼 | Vous allez bien ? | Are you well? | सन्चै हुनुहुन्छ?')}</div>
<div class="polite"><h3>🪄 ${both('The polite order, everywhere | शिष्ट क्रम, सबै ठाउँमा')}</h3><div class="path">${[['👋', 'Bonjour', 'hello', 'नमस्ते'], ['☕', 'Un café', 'your question', 'आफ्नो कुरा'], ['🙏', "s'il vous plaît", 'please', 'कृपया'], ['😊', 'merci', 'thank you', 'धन्यवाद'], ['🚪', 'bonne journée', 'have a good day', 'दिन शुभ रहोस्']].map(([i, fr, en, ne], k) => `${k ? '<s>➜</s>' : ''}<div ${spot(fr)}><span class="pic">${i}</span><span class="fr">${fr}</span><small>${sound(fr)}</small><small>${en}</small><small>${np(ne)}</small></div>`).join('')}</div></div></div>
<div class="nums">${UNITS.map((w, i) => num(i, w, i === 17 ? '10+7' : '')).join('')}${TENS.map((x) => num(...x)).join('')}</div>
<p class="note">💡 ${both('80 = 4 people with 20 fingers and toes each. 18 = dix-huit, 19 = dix-neuf, 21 = vingt et un, 22 = vingt-deux, 75 = 60 + 15. | ८० = चार जना, हरेकका २० औँला।')}</p>
<div class="grid four rescue">${says(`🤷 | Je ne comprends pas. | I don't understand. | मैले बुझिनँ।
🔁 | Vous pouvez répéter ? | Can you repeat? | फेरि भन्नुहोस् न?
🐢 | Plus lentement. | More slowly. | अलि बिस्तारै।
💬 | Comment dit-on… ? | How do you say…? | … कसरी भनिन्छ?
🤔 | Je ne sais pas. | I don't know. | मलाई थाहा छैन।
🚻 | Où sont les toilettes ? | Where's the toilet? | शौचालय कहाँ?
🆘 | Aidez-moi ! | Help me! | मद्दत गर्नुहोस्!
🙋 | Je m'appelle Maya. | I am called Maya. | म माया हुँ।`)}</div>`, 'words')

const css = `@page{size:11in 8.5in;margin:0}*{box-sizing:border-box;margin:0}html{-webkit-print-color-adjust:exact}
body{width:${W}px;color:#111827;font:500 13px/1.25 Inter,"Noto Sans Devanagari",sans-serif;background:#fff}
.np{font-family:"Noto Sans Devanagari",sans-serif}i{font-style:normal;color:#1d4ed8;font-weight:600}h1,h3,.fr,.sum,.let b,.num b{font-family:Outfit,"Noto Sans Devanagari",sans-serif}s{text-decoration:none;color:#6b7280;margin:0 3px;font-weight:600}
.sheet{width:${W}px;height:${H}px;padding:24px 28px 22px;display:flex;flex-direction:column;gap:7px;overflow:hidden;break-after:page}.sheet:last-child{break-after:auto}
header{display:flex;align-items:baseline;gap:14px;border-bottom:4px solid #111827;padding-bottom:3px}h1{font-size:29px;line-height:1.1;font-weight:800}header .np{font-size:20px;font-weight:700;color:#4b5563}header em{margin-left:auto;font:700 14px Inter;color:#4b5563}
.lead{font-size:14px;font-weight:600}.lead .np{margin-left:10px;color:#4b5563}
.grid{flex:1;display:grid;gap:8px;min-height:0;grid-auto-rows:minmax(0,1fr)}.four{grid-template-columns:repeat(4,minmax(0,1fr))}
.eq{border:2px solid #cbd5e1;border-radius:13px;padding:6px 9px 5px;display:flex;flex-direction:column;justify-content:space-between;gap:2px;min-width:0;min-height:0}
h3{font-size:14.5px;line-height:1.2;font-weight:700}h3 .np{color:#4b5563;margin-left:6px;font-size:13px}
.sum{font-weight:800;font-size:29px;line-height:1.2;white-space:nowrap}.sum>div{display:flex;align-items:center}.sum s{font-size:18px}.c{color:#1d4ed8}.v{color:#b91c1c}del{color:#9ca3af;text-decoration-thickness:2px}.all{background:#fef3c7;border-radius:8px;padding:0 7px;color:#111827}.sum i{font:600 16px Inter}.face{width:29px;height:29px;margin-right:6px;flex:none}
.why{font-size:12.5px;font-weight:600;line-height:1.25}.why .np{display:block;color:#4b5563}
.two{display:grid;grid-template-columns:1fr 1fr;gap:3px 8px;border-top:1.5px solid #d1d5db;padding-top:3px}.ex{min-width:0}.w{display:flex;align-items:center;gap:4px;white-space:nowrap;margin-bottom:2px}.pic{font-size:19px;line-height:1}.fr{font-size:16.5px;font-weight:700;line-height:1.15}.fr b{color:#c2410c}small{display:block;font-size:12px;line-height:1.25}small i,small .np,.ex small{overflow-wrap:normal}small i{white-space:nowrap}
.dense .sum{font-size:25px;line-height:1.15}.dense .sum>div+div{margin-top:1px}.dense .sum:has(>div+div){font-size:18px;line-height:1.1}.dense .sum:has(>div+div) i{font-size:13.5px}.dense .sum:has(>div+div) s{font-size:14px}.dense .why{font-size:12px;line-height:1.2}.dense small{font-size:11.8px;line-height:1.14}.dense .eq{padding:5px 8px 4px;gap:1px}.dense .grid{gap:6px}.dense .fr{font-size:15.5px}.dense .pic{font-size:15px}.dense .face{width:25px;height:25px}.list{display:grid;gap:0;border-top:1.5px solid #d1d5db;padding-top:3px}.list>div{display:flex;align-items:center;gap:10px}.list b{font:800 25px/1 Outfit;color:#b91c1c;width:34px;text-align:center;flex:none}.list .fr{font-size:15px;line-height:1.1;display:block}.list small{font-size:11.8px;line-height:1.15}.list small i{white-space:normal}.dense{gap:5px}.dense .two{gap:2px 6px;padding-top:2px}.num.long .fr{font-size:12.6px;letter-spacing:-.35px}.words{gap:6px}
.abc{display:grid;grid-template-columns:repeat(13,1fr);gap:5px}.let{border:2.5px solid var(--k);border-radius:11px;text-align:center;padding:1px 0 3px}.let b{display:block;font-size:29px;line-height:1.02;color:var(--k);font-weight:800}.let .np{display:block;font-size:16px;font-weight:700;line-height:1.25;white-space:nowrap}.let i{font-size:12px;white-space:nowrap}
.note{font-size:13px;font-weight:600;background:#fefce8;border-radius:9px;padding:4px 10px}.note .np{margin-left:8px;color:#4b5563}
.say{border:2px solid #cbd5e1;border-radius:12px;padding:5px 9px;display:flex;align-items:center;gap:9px;min-width:0}.say .pic{font-size:30px}.say .fr{font-size:18px}.say>div{min-width:0}.row1{flex:none}.rescue .fr{font-size:16px;white-space:nowrap}.rescue .say{padding:2px 9px}.rescue small{line-height:1.18}
.row1 .say{padding:3px 9px}.row2{display:grid;grid-template-columns:1fr 1.15fr 2.5fr;gap:8px}.you,.polite{border:2.5px solid #1d4ed8;border-radius:13px;padding:6px 10px;display:flex;flex-direction:column;justify-content:space-between;gap:3px}.vous{border-color:#b91c1c}.polite{border-color:#ca8a04;background:#fefce8}.you h3{font-size:21px}.you p{font-size:12px;font-weight:600;line-height:1.25}.you p .np{display:block;color:#4b5563}.you .say{border:0;border-top:1.5px solid #d1d5db;border-radius:0;padding:4px 0 0}.you .say .fr{font-size:16px}.you .say .pic{font-size:25px}.polite h3{font-size:16px}
.path{display:flex;align-items:flex-start;justify-content:space-between}.path>div{text-align:center}.path .pic{display:block;font-size:29px;margin-bottom:3px}.path .fr{white-space:nowrap}.path s{font-size:18px;align-self:center}
.nums{display:grid;grid-template-columns:repeat(9,1fr);gap:5px}.num{position:relative;border:2px solid #cbd5e1;border-radius:10px;padding:2px 6px 3px;min-width:0}.num b{font-size:22px;line-height:1.05;color:#b91c1c;font-weight:800}.num u{position:absolute;right:7px;top:3px;text-decoration:none;font-size:16px;font-weight:700;color:#4b5563;line-height:1.2}.num .fr{font-size:14px;display:block;white-space:nowrap;letter-spacing:-.2px}.num small{font-size:11.5px;line-height:1.2}.num em{position:absolute;left:38px;top:6px;font:700 11.5px Inter;color:#1d4ed8;white-space:nowrap}`
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>French: all lessons on 4 sheets</title>${FONTS}<style>${css}</style></head><body>${FACES}${[letters, vowels, consonants, first].join('')}</body></html>`
await renderSheets({ name: 'lessons', html, total, spots: true, check: '.sheet,.grid,.eq,.sum,.ex,.let,.say,.num,.you,.polite,.path' })
