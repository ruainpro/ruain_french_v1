// The 90-day plan for TEF / TCF Canada. One plan, three speeds: the days are worked out from the hours the learner has.
import type { Text } from '../components/Doc'

export type Stage = 'a0' | 'a1' | 'a2' | 'b1' | 'b2' | 'exam'
export const DAYS = 90
export const WEEKS = 13

/** Hours of study usually needed from zero (guided study + own practice). Same numbers as the syllabus. */
export const LADDER: { level: string; nclc: string; hours: number }[] = [
  { level: 'A1', nclc: 'NCLC 1–3', hours: 90 },
  { level: 'A2', nclc: 'NCLC 4', hours: 190 },
  { level: 'B1', nclc: 'NCLC 5–6', hours: 390 },
  { level: 'B2', nclc: 'NCLC 7', hours: 610 },
]

export interface Pace {
  hours: number
  icon: string
  name: Text
  /** Stage of each of the 13 weeks */
  weeks: Stage[]
  reach: Text
  /** Minutes per block, in the order of BLOCKS */
  minutes: Record<BlockId, number>
}
export type BlockId = 'review' | 'lesson' | 'words' | 'listen' | 'speak' | 'write'

const span = (...x: [Stage, number][]) => x.flatMap(([s, n]) => Array<Stage>(n).fill(s))
export const PACES: Pace[] = [
  {
    hours: 2, icon: '🚶', name: { en: '2 hours a day', np: 'दिनको २ घण्टा' }, weeks: span(['a0', 2], ['a1', 7], ['a2', 4]),
    reach: { en: 'Day 90: about A2, NCLC 4. A strong start, too early for the exam.', np: '९० औँ दिन: करिब A2, NCLC 4। बलियो सुरुवात, तर परीक्षाका लागि चाँडो।' },
    minutes: { review: 15, lesson: 45, words: 15, listen: 20, speak: 15, write: 10 },
  },
  {
    hours: 4, icon: '🚴', name: { en: '4 hours a day', np: 'दिनको ४ घण्टा' }, weeks: span(['a0', 1], ['a1', 4], ['a2', 2], ['b1', 6]),
    reach: { en: 'Day 90: close to B1, NCLC 5. Then about 2 more months for NCLC 7.', np: '९० औँ दिन: B1, NCLC 5 नजिक। त्यसपछि NCLC 7 लाई करिब २ महिना।' },
    minutes: { review: 15, lesson: 90, words: 25, listen: 45, speak: 35, write: 30 },
  },
  {
    hours: 7, icon: '🚀', name: { en: '7 hours a day', np: 'दिनको ७ घण्टा' }, weeks: span(['a0', 1], ['a1', 2], ['a2', 2], ['b1', 3], ['b2', 2], ['exam', 3]),
    reach: { en: 'Day 90: NCLC 7 is possible, not certain. This is a full-time job, with a tutor.', np: '९० औँ दिन: NCLC 7 सम्भव, तर पक्का होइन। यो पूर्णकालीन काम हो, शिक्षकसहित।' },
    minutes: { review: 20, lesson: 150, words: 40, listen: 90, speak: 60, write: 60 },
  },
]
export const paceOf = (hours: number) => PACES.find((p) => p.hours === hours) ?? PACES[1]

export const STAGES: Record<Stage, { code: string; colour: string; en: string; np: string }> = {
  a0: { code: 'A0', colour: 'bg-emerald-700', en: 'Sounds and first phrases', np: 'आवाज र पहिला वाक्य' },
  a1: { code: 'A1', colour: 'bg-sky-700', en: 'Present, questions, daily life', np: 'वर्तमान, प्रश्न, दैनिक जीवन' },
  a2: { code: 'A2', colour: 'bg-violet-700', en: 'Past, future, small stories', np: 'भूतकाल, भविष्य, साना कथा' },
  b1: { code: 'B1', colour: 'bg-amber-700', en: 'Opinions and longer texts', np: 'राय र लामा पाठ' },
  b2: { code: 'B2', colour: 'bg-rose-700', en: 'Arguments, news, fast speech', np: 'तर्क, समाचार, छिटो बोली' },
  exam: { code: 'TEF / TCF', colour: 'bg-slate-700', en: 'Timed practice tests', np: 'समय राखेर नमुना परीक्षा' },
}

export interface Prompt { fr: string; en: string; np: string }
const prompts = (s: string): Prompt[] => s.trim().split('\n').map((l) => { const [fr, en, np] = l.split(' | '); return { fr, en, np } })

/** Speaking and writing tasks: one a day, in turn. `fr` is a way to begin. */
export const TASKS: Record<'a1' | 'a2' | 'b1' | 'b2', { speak: Prompt[]; write: Prompt[] }> = {
  a1: {
    speak: prompts(`Bonjour, je m'appelle… | Introduce yourself for 30 seconds: name, city, job, languages. | ३० सेकेन्ड आफ्नो परिचय: नाम, सहर, काम, भाषा।
Je me lève à… | Say what you do from morning to evening. | बिहानदेखि साँझसम्म के गर्नुहुन्छ, भन्नुहोस्।
Je voudrais…, s'il vous plaît. | Order food and a drink, and ask the price. | खाना र पेय मगाउनुहोस्, मूल्य सोध्नुहोस्।
Dans ma famille, il y a… | Describe your family in five sentences. | पाँच वाक्यमा परिवारबारे भन्नुहोस्।
Excusez-moi, où est… ? | Ask the way to the bank, then repeat the answer. | बैंक जाने बाटो सोध्नुहोस्, उत्तर दोहोर्याउनुहोस्।
J'aime…, mais je n'aime pas… | Say three things you like and three you do not. | मनपर्ने तीन र मन नपर्ने तीन कुरा।`),
    write: prompts(`Je m'appelle… et j'habite à… | Write 5 sentences about yourself. | आफ्नोबारे ५ वाक्य लेख्नुहोस्।
Salut ! Tu es libre samedi ? | Invite a friend: day, time, place. | साथीलाई निम्तो: दिन, समय, ठाउँ।
Mon appartement est… | Describe your home in 5 sentences. | आफ्नो घरबारे ५ वाक्य।
Le matin, je… | Write about a normal day, with three times. | सामान्य दिनबारे लेख्नुहोस्, तीन वटा समयसहित।
Bonjour, je voudrais prendre rendez-vous… | Write a short message to a clinic. | क्लिनिकलाई छोटो सन्देश।
Cette semaine, je vais… | Write 5 plans with aller + verb. | aller + क्रियाले ५ योजना लेख्नुहोस्।`),
  },
  a2: {
    speak: prompts(`Hier, je suis allé… | Tell what you did yesterday, in order, for one minute. | हिजो के गर्नुभयो, क्रमैले एक मिनेट।
Quand j'étais petit… | Describe your childhood home and school. | बाल्यकालको घर र विद्यालयबारे।
J'ai un problème avec… | Call your landlord: say the problem and ask for help. | घरधनीलाई फोन: समस्या भन्नुहोस्, मद्दत माग्नुहोस्।
L'année prochaine, je… | Talk about three plans, and say why. | तीन योजना र कारण।
À mon avis, … parce que… | City or countryside? Choose, and give two reasons. | सहर कि गाउँ? एउटा छान्नुहोस्, दुई कारण।
Pourriez-vous me dire… ? | Call about a course: ask 6 polite questions. | कोर्सबारे फोन: ६ शिष्ट प्रश्न।`),
    write: prompts(`Le week-end dernier, … | Tell a friend about your weekend (80 words). | साथीलाई सप्ताहान्तबारे (८० शब्द)।
Madame, Monsieur, je vous écris parce que… | Complain about something you bought (80 words). | किनेको सामानबारे उजुरी (८० शब्द)।
Avant, je… Maintenant, je… | Compare your life before and now (80 words). | पहिले र अहिलेको जीवन तुलना (८० शब्द)।
Merci pour ton invitation, mais… | Refuse an invitation politely, and offer another day. | निम्तो शिष्टसँग अस्वीकार, अर्को दिनको प्रस्ताव।
Je cherche un logement… | Write an advert for the home you need. | चाहिएको घरको विज्ञापन लेख्नुहोस्।
Un jour, … Soudain, … | Tell a small adventure: scene, event, end. | सानो घटना: दृश्य, घटना, अन्त्य।`),
  },
  b1: {
    speak: prompts(`Bonjour, je vous appelle au sujet de votre annonce. | TEF A: a gym advert. Ask 10 questions in 5 minutes. | TEF A: जिमको विज्ञापन। ५ मिनेटमा १० प्रश्न।
Écoute, j'ai trouvé quelque chose pour toi ! | TEF B: persuade a friend to join a French club. | TEF B: साथीलाई फ्रेन्च क्लबमा जान मनाउनुहोस्।
Je vous appelle pour la chambre à louer. | TEF A: a room to rent. Ask about price, rules and dates. | TEF A: भाडाको कोठा। मूल्य, नियम, मिति सोध्नुहोस्।
Je comprends, mais pense à… | TEF B: your friend has no time to do sport. Answer 3 excuses. | TEF B: साथीसँग खेलकुदको समय छैन। ३ बहानाको जवाफ।
Pour moi, le plus important, c'est… | Speak for 2 minutes: what makes a good job? | २ मिनेट: राम्रो काम भनेको के हो?
D'un côté… de l'autre… | Speak for 2 minutes: working from home, for and against. | २ मिनेट: घरबाट काम, पक्ष र विपक्ष।`),
    write: prompts(`Hier soir, un habitant de Laval… | TEF A: finish this news story (80 words or more). | TEF A: यो समाचार पूरा गर्नुहोस् (८०+ शब्द)।
Je suis d'accord avec cette idée, car… | TEF B: "Children should not have phones." (200 words) | TEF B: "बच्चालाई फोन दिनुहुँदैन।" (२०० शब्द)
Une femme a trouvé un portefeuille… | TEF A: finish this news story: who, where, then what? | TEF A: समाचार पूरा गर्नुहोस्: को, कहाँ, अनि के?
Certains pensent que… Pourtant… | TEF B: "Public transport should be free." (200 words) | TEF B: "सार्वजनिक यातायात निःशुल्क हुनुपर्छ।" (२०० शब्द)
Je vous écris afin de… | Write to your city about a problem in your street (120 words). | सडकको समस्याबारे नगरपालिकालाई पत्र (१२० शब्द)।
Tout d'abord… Ensuite… Enfin… | TEF B: "It is better to live in a small town." (200 words) | TEF B: "सानो सहरमा बस्नु राम्रो।" (२०० शब्द)`),
  },
  b2: {
    speak: prompts(`J'aurais quelques questions, si vous permettez. | TEF A, with a timer: a weekend trip advert. 10 questions, no notes. | TEF A, टाइमरसहित: यात्राको विज्ञापन। १० प्रश्न, नोटबिना।
Franchement, tu devrais essayer, et voici pourquoi. | TEF B, 10 minutes: a volunteer day. Answer every objection. | TEF B, १० मिनेट: स्वयंसेवा। हरेक आपत्तिको जवाफ।
Il est vrai que… Cependant… | Defend an opinion for 3 minutes: should university be free? | ३ मिनेट राय: विश्वविद्यालय निःशुल्क हुनुपर्छ?
Si j'avais su, … | Tell a decision you regret and what you would do now. | पछुतो लागेको निर्णय र अहिले के गर्नुहुन्थ्यो।
Selon l'article, … | Read a news article, then explain it aloud in 2 minutes. | समाचार पढेर २ मिनेटमा बुझाउनुहोस्।
Bien que ce soit cher, … | TEF B: persuade a friend to take a cooking course. | TEF B: साथीलाई पकाउने कोर्स लिन मनाउनुहोस्।`),
    write: prompts(`Selon les pompiers, … | TEF A in 25 minutes: finish a story about a fire (80 words or more). | TEF A, २५ मिनेट: आगलागीको समाचार (८०+ शब्द)।
Bien que cette idée semble juste, … | TEF B in 35 minutes: "Social media does more harm than good." (200 words) | TEF B, ३५ मिनेट: "सामाजिक सञ्जालले हानि बढी गर्छ।" (२०० शब्द)
Contre toute attente, … | TEF A in 25 minutes: finish a story about a lost dog. | TEF A, २५ मिनेट: हराएको कुकुरको समाचार।
Il me semble indispensable que… | TEF B in 35 minutes: "Everyone should do volunteer work." (200 words) | TEF B, ३५ मिनेट: "सबैले स्वयंसेवा गर्नुपर्छ।" (२०० शब्द)
Les témoins racontent que… | TEF A in 25 minutes: finish a story about a storm. | TEF A, २५ मिनेट: आँधीको समाचार।
Non seulement… mais aussi… | TEF B in 35 minutes: "Immigrants should learn the local language first." (200 words) | TEF B, ३५ मिनेट: "आप्रवासीले पहिले स्थानीय भाषा सिक्नुपर्छ।" (२०० शब्द)`),
  },
}
export const taskSet = (s: Stage) => TASKS[s === 'a0' || s === 'a1' ? 'a1' : s === 'exam' ? 'b2' : s]

export interface Check { title: Text; pass: Text; fail: Text; to: string; link: Text; big?: boolean }
const levelTest = (id: string, code: string, pass: string): Check => ({
  title: { en: `${code} final test`, np: `${code} अन्तिम परीक्षा` }, to: `/levels/${id}/test`, link: { en: `Open the ${code} test`, np: `${code} परीक्षा खोल्नुहोस्` }, big: true,
  pass: { en: `${pass} or more: go to the next level.`, np: `${pass} वा बढी: अर्को स्तरमा जानुहोस्।` },
  fail: { en: 'Less: spend 3 more days on the topics you missed. A weak base costs more time later.', np: 'कम भए: छुटेका विषयमा थप ३ दिन। कमजोर आधारले पछि बढी समय खान्छ।' },
})
const sample = (nclc: string, pass: Text, fail: Text): Check => ({
  title: { en: `Full practice test: aim for ${nclc} in all four skills`, np: `पूरा नमुना परीक्षा: चारै सीपमा ${nclc}` }, to: '/practice/exam?mode=exam', link: { en: 'Warm up in the simulator', np: 'सिमुलेटरमा तयारी' }, big: true, pass, fail,
})
/** What to do on day 7 of the weeks that decide something */
export const CHECKS: Record<number, Record<number, Check>> = {
  2: { 2: levelTest('a0', 'A0', '17 / 20'), 9: levelTest('a1', 'A1', '26 / 30'), 13: levelTest('a2', 'A2', '17 / 20') },
  4: {
    1: levelTest('a0', 'A0', '17 / 20'), 5: levelTest('a1', 'A1', '26 / 30'), 7: levelTest('a2', 'A2', '17 / 20'),
    13: sample('NCLC 5', { en: 'Reached: keep the same pace and look for an exam date in 2 to 3 months.', np: 'पुगियो: यही गति राख्नुहोस्, २–३ महिनापछिको मिति खोज्नुहोस्।' }, { en: 'Not yet: four more weeks on the weakest skill, then test again.', np: 'अझै भएन: सबैभन्दा कमजोर सीपमा थप चार हप्ता, अनि फेरि जाँच।' }),
  },
  7: {
    1: levelTest('a0', 'A0', '17 / 20'), 3: levelTest('a1', 'A1', '26 / 30'), 5: levelTest('a2', 'A2', '17 / 20'),
    8: sample('NCLC 5', { en: 'Reached: book an exam date after day 90.', np: 'पुगियो: ९० दिनपछिको मिति बुक गर्नुहोस्।' }, { en: 'Not yet: do not book. Move the exam 2 to 3 months and stay on B1.', np: 'अझै भएन: बुक नगर्नुहोस्। परीक्षा २–३ महिना सार्नुहोस्, B1 मै रहनुहोस्।' }),
    10: sample('NCLC 6', { en: 'Reached: start the timed weeks.', np: 'पुगियो: समय राखेर अभ्यास सुरु।' }, { en: 'Not yet: give the weakest skill half of your day.', np: 'अझै भएन: दिनको आधा समय कमजोर सीपलाई।' }),
    12: sample('NCLC 7', { en: 'Reached in all four: you are ready.', np: 'चारैमा पुगियो: तपाईं तयार।' }, { en: 'One skill below 7: move the date if the rules allow it. One weak skill blocks the French bonus.', np: 'एउटा सीप ७ भन्दा कम: नियमले मिले मिति सार्नुहोस्। एउटै कमजोर सीपले बोनस रोक्छ।' }),
  },
}

export const LISTEN: Record<Stage, { name: string; url: string; t: Text }> = {
  a0: { name: 'TV5MONDE · A1', url: 'https://apprendre.tv5monde.com/', t: { en: 'One short A1 video. Watch it twice, then copy three sentences aloud.', np: 'एउटा छोटो A1 भिडियो। दुई पटक हेर्नुहोस्, तीन वाक्य नक्कल गर्नुहोस्।' } },
  a1: { name: 'TV5MONDE · A1', url: 'https://apprendre.tv5monde.com/', t: { en: 'One A1 video with its exercises. Say each answer aloud.', np: 'एउटा A1 भिडियो र अभ्यास। हरेक उत्तर ठूलो स्वरमा भन्नुहोस्।' } },
  a2: { name: 'RFI · Français facile', url: 'https://francaisfacile.rfi.fr/', t: { en: 'Easy news: listen, read the text, then speak along with it.', np: 'सजिलो समाचार: सुन्नुहोस्, पाठ पढ्नुहोस्, अनि सँगै बोल्नुहोस्।' } },
  b1: { name: 'RFI · Français facile', url: 'https://francaisfacile.rfi.fr/', t: { en: 'Listen without the text first. Note who, where, when and why.', np: 'पहिले पाठ नहेरी सुन्नुहोस्। को, कहाँ, कहिले, किन टिप्नुहोस्।' } },
  b2: { name: 'Radio-Canada · OHdio', url: 'https://ici.radio-canada.ca/ohdio', t: { en: 'Canadian radio at full speed. Write the main idea in two sentences.', np: 'पूरा गतिको क्यानडाली रेडियो। मुख्य कुरा दुई वाक्यमा लेख्नुहोस्।' } },
  exam: { name: 'Radio-Canada · OHdio', url: 'https://ici.radio-canada.ca/ohdio', t: { en: 'One timed listening section, then 30 minutes of Canadian radio.', np: 'समय राखेर एउटा सुनाइ खण्ड, अनि ३० मिनेट क्यानडाली रेडियो।' } },
}

/* ───────── The calendar ───────── */
export const weekOf = (day: number) => Math.ceil(day / 7)
export const stageOf = (day: number, pace: Pace): Stage => pace.weeks[weekOf(day) - 1]
/** The last day of each week, and day 90, are for checking */
export const isCheckDay = (day: number) => day % 7 === 0 || day === DAYS
/** How many level topics are planned up to and including this day. `sizes` = topics per stage */
export function plannedBy(day: number, pace: Pace, sizes: Partial<Record<Stage, number>>) {
  let total = 0
  for (const s of ['a0', 'a1', 'a2'] as const) {
    const days = Array.from({ length: DAYS }, (_, i) => i + 1).filter((d) => stageOf(d, pace) === s && !isCheckDay(d))
    total += Math.ceil(((sizes[s] ?? 0) * days.filter((d) => d <= day).length) / days.length)
  }
  return total
}
