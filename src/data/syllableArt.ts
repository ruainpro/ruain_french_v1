// Pictures and mouth tips for the syllable poster and the "How it is formed" page.
/** A picture for each example word of SYLLABLES */
export const PIC: Record<string, string> = {
  ...Object.fromEntries(`banane🍌 bébé👶 bête🤪 besoin🙏 billet🎫 beau🌄 bus🚌 bouche👄 beurre🧈 boire🥤 banque🏦 bonjour👋 bain🛁
café☕ Québec⚜️ question❓ que💭 qui🙋 code🔐 culture🎭 couteau🔪 cœur❤️ quoi🤷 quand⏰ content😊 quinze1️⃣5️⃣
date📅 déjeuner🍱 dette💳 demain➡️ dix🔟 dos🎒 dur🪨 doux🪶 deux2️⃣ doigt☝️ dans📥 donc💡 jardin🏡
facile👌 février❄️ fête🎉 fenêtre🪟 fille👧 photo📷 futur🔮 four♨️ feu🔥 fois✖️ enfant🧒 fond⬇️ faim🍽️
gare🚉 guéri💪 guerre⚔️ guitare🎸 gauche⬅️ légume🥕 goût😋 longueur📏 angoisse😰 gant🧤 dragon🐉 gain📈
génial🤩 projet📋 je🙋 magique🪄 jaune🟡 jupe👗 jour🌞 jeu🎲 joie😄 jambe🦵 pigeon🕊️ engin🚜
lac🏞️ lèvre👄 leçon📖 livre📕 vélo🚲 lune🌙 loup🐺 leur👥 loi⚖️ langue👅 long📏 linge🧺
madame👩 métro🚇 mère👩‍👧 menu📜 midi🕛 mot💬 musique🎵 mouchoir🤧 meuble🛋️ mois🗓️ manger🍴 monde🌍 main✋
nature🌿 né🐣 neige🌨️ neveu👦 niveau📊 note📝 numéro🔢 nous👫 neuf9️⃣ noir⚫ maintenant⏱️ non❌ féminin♀️
papa👨 période⏳ père👨‍👧 petit🐜 piscine🏊 peau🧴 public👥 poulet🍗 peur😱 poire🍐 pendant⌛ pont🌉 pain🥖
radio📻 réponse✅ rêve😴 repas🍲 riz🍚 robe👗 rue🛣️ rouge🔴 heureux😀 roi🤴 rendez-vous📆 rond⭕ rein🫘
salade🥗 célèbre🌟 seize1️⃣6️⃣ semaine🗓️ six6️⃣ seau🪣 sucre🍬 soupe🥣 sœur👭 soir🌆 santé🩺 cinq5️⃣
table🪑 thé🍵 tête🗣️ tenir🤝 partir🧳 tôt🐓 tu👉 tout💯 moteur⚙️ toi🫵 tente⛺ ton🎁 matin🌅
vache🐄 verre🥛 venir🚶 ville🏙️ veau🐮 vue🏔️ vous🧑‍💼 voix🎤 vent💨 vingt2️⃣0️⃣
visa🛂 zéro0️⃣ zèbre🦓 cuisine🍳 zone🚧 mesure📐 rasoir🪒 paysan🧑‍🌾 maison🏠 voisin🏘️
chat🐱 chéri💕 chaise🪑 chemin🥾 Chine🇨🇳 chaud🥵 parachute🪂 chou🥬 fraîcheur🧊 choix🔀 chanson🎶 bouchon🍾 prochain⏭️
gagner🏆 poignet⌚ magnifique✨ agneau🐑 seigneur🏰 baignoire🛀 enseignant👨‍🏫 champignon🍄`.split(/\s+/).map((x) => { const m = x.match(/^([\p{Script=Latin}-]+)(.+)$/u)!; return [m[1], m[2]] })),
  'eau gazeuse': '🫧', 'je veux': '🙋', 'ils vont': '🚶',
}
/** How to say each consonant, for a Nepali speaker: [English, Nepali] */
export const TIP: Record<string, [en: string, np: string]> = {
  b: ['Close both lips. Same as ब.', 'दुवै ओठ बन्द। ब जस्तै।'],
  c: ['No puff of air: क, not ख.', 'हावा नफाल्नुहोस्: क, ख होइन।'],
  d: ['Tongue on the teeth: द, not ड.', 'जिब्रो दाँतमा: द, ड होइन।'],
  f: ['Top teeth on the lower lip, and blow.', 'माथिल्लो दाँत तल्लो ओठमा, अनि फुक्नुहोस्।'],
  g: ['Same as ग. In gu + e, i the u is silent.', 'ग जस्तै। gu + e, i मा u बोलिँदैन।'],
  j: ['Soft, like the s in "measure".', 'नरम आवाज, "measure" को s जस्तो।'],
  l: ['Light ल, even at the end of a word.', 'हल्का ल, शब्दको अन्त्यमा पनि।'],
  m: ['Close both lips. Same as म.', 'दुवै ओठ बन्द। म जस्तै।'],
  n: ['Tongue on the teeth. Same as न.', 'जिब्रो दाँतमा। न जस्तै।'],
  p: ['No puff of air: प, not फ.', 'हावा नफाल्नुहोस्: प, फ होइन।'],
  r: ['Like a soft gargle: rrr.', 'हल्का कुल्ला गरेजस्तो: र्र्र।'],
  s: ['A clean स, like a snake: sss.', 'सफा स, सर्पजस्तो: स्स्स।'],
  t: ['Tongue on the teeth: त, not ट. th = t.', 'जिब्रो दाँतमा: त, ट होइन। th = t।'],
  v: ['Hum: your throat shakes. Never w.', 'घाँटी थर्किन्छ। w कहिल्यै होइन।'],
  z: ['Buzz like a bee: zzz.', 'मौरीजस्तो गुन्जाउनुहोस्: ज़्ज़्ज़।'],
  ch: ['Say श (sh). Never च.', 'श भन्नुहोस्। च कहिल्यै होइन।'],
  gn: ['Like न्य in न्यानो.', 'न्यानो को न्य जस्तै।'],
}
export type Face = 'smile' | 'open' | 'lazy' | 'kiss'
/** The 13 vowels: sound, spellings, face, how, and an example word */
export const VOWELS: [v: string, dev: string, say: string, spellings: string, face: Face, en: string, np: string, word: string, wordEn: string, wordNp: string, pic: string][] = [
  ['a', 'आ', 'ah', 'a à â', 'open', 'Open your mouth', 'मुख खोल्नुहोस्', '[a]mi', 'friend', 'साथी', '🧑‍🤝‍🧑'],
  ['é', 'ए', 'ay', 'é er ez', 'smile', 'Smile', 'मुस्कुराउनुहोस्', '[é]t[é]', 'summer', 'गर्मी याम', '☀️'],
  ['è', 'ए', 'eh', 'è ê ai ei', 'open', 'Say é, then drop your jaw', 'é भनेर मुख अलि खोल्नुहोस्', 'l[ai]t', 'milk', 'दूध', '🥛'],
  ['e', 'उ', 'uh', 'e', 'lazy', 'Lazy lips, short sound', 'ओठ खुकुलो, छोटो आवाज', 'ch[e]val', 'horse', 'घोडा', '🐴'],
  ['i', 'ई', 'ee', 'i î y', 'smile', 'Big smile', 'ठूलो मुस्कान', 'l[i]t', 'bed', 'ओछ्यान', '🛏️'],
  ['o', 'ओ', 'oh', 'o ô au eau', 'kiss', 'Small round lips', 'सानो गोलो ओठ', '[eau]', 'water', 'पानी', '💧'],
  ['u', 'यु', 'ü', 'u û', 'kiss', 'Say ई with kiss lips', 'ओठ गोलो पारेर ई भन्नुहोस्', 'j[u]s', 'juice', 'जुस', '🧃'],
  ['ou', 'ऊ', 'oo', 'ou où oû', 'kiss', 'Kiss lips, say ऊ', 'ओठ गोलो, ऊ भन्नुहोस्', 'l[ou]p', 'wolf', 'ब्वाँसो', '🐺'],
  ['eu', 'उ', 'uh', 'eu œu', 'kiss', 'Say ए with kiss lips', 'ओठ गोलो पारेर ए भन्नुहोस्', '[œu]f', 'egg', 'अण्डा', '🥚'],
  ['oi', 'वा', 'wa', 'oi oî', 'open', 'Say वा', 'वा भन्नुहोस्', '[oi]seau', 'bird', 'चरा', '🐦'],
  ['an', 'आँ', 'ahn', 'an am en em', 'open', 'हाँ without the ह', 'हाँ बाट ह हटाउनुहोस्', 'd[en]t', 'tooth', 'दाँत', '🦷'],
  ['on', 'ओँ', 'ohn', 'on om', 'kiss', 'Round lips, through the nose', 'ओठ गोलो, नाकबाट', 'mout[on]', 'sheep', 'भेडा', '🐑'],
  ['in', 'एँ', 'an', 'in im ain ein', 'smile', 'Smile, through the nose', 'मुस्कुराएर, नाकबाट', 'lap[in]', 'rabbit', 'खरायो', '🐰'],
]
