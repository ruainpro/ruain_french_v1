// Every combination of French on one page (/my/combinations): letter teams, nose sounds, endings, words that join, and the syllable grid.
// One team = 5 lines:  letters | parts | Nepali sound | English sound   ·  how: en | np  ·  why: en | np  ·  tip: en | np  ·  words: fr=en=np ; …
// In a word, [ ] = the letters of the team.
import type { Row, Text } from './levels/types'

export type ComboGroupId = 'vowels' | 'nose' | 'consonants' | 'endings' | 'joins'
export interface Combo { id: string; group: ComboGroupId; letters: string; parts: string[]; dev: string; say: string; how: Text; why: Text; tip: Text; words: Row[] }
export interface ComboGroup extends Text { id: ComboGroupId; icon: string; idea: Text; more: Text & { to: string }; combos: Combo[] }

const pair = (l: string): Text => { const [en, np] = l.split('|').map((x) => x.trim()); return { en, np } }
const words = (l: string): Row[] => l.split(';').map((w) => w.split('=').map((x) => x.trim()) as Row)
const teams = (group: ComboGroupId, s: string): Combo[] => s.trim().split(/\n\s*\n/).map((b) => {
  const [head, how, why, tip, list] = b.split('\n').map((x) => x.trim())
  const [letters, parts, dev = '', say = ''] = head.split('|').map((x) => x.trim())
  return { id: `${group}:${letters}`, group, letters, parts: parts.split('+').map((x) => x.trim()), dev, say, how: pair(how), why: pair(why), tip: pair(tip), words: words(list) }
})
export const plainCombo = (m: string) => m.replace(/[[\]]/g, '')

const VOWELS = teams('vowels', `
ai | a + i | ए | eh
Smile a little and open your mouth. One sound, not two. | अलि मुस्कुराएर मुख खोल्नुहोस्। दुई होइन, एउटै आवाज।
Old French said "a-ee" quickly. The two sounds melted into one, like a + i = e in Nepali sandhi: नर + इन्द्र = नरेन्द्र. | पुरानो फ्रेन्चमा "आ-इ" छिटो भनिन्थ्यो। दुवै पग्लेर एक भयो, नेपाली सन्धि जस्तै: नर + इन्द्र = नरेन्द्र।
At the end of "j'ai" it is a closed é sound: zhay. | "j'ai" मा अलि बन्द é आवाज हुन्छ: जे।
l[ai]t=milk=दूध ; m[ai]son=house=घर ; fr[ai]se=strawberry=स्ट्रबेरी ; sem[ai]ne=week=हप्ता ; v[ai]sselle=dishes=भाँडाकुँडा

ei | e + i | ए | eh
Exactly the same sound as ai. | ai कै ठ्याक्कै उस्तै आवाज।
Another old pair that melted into one sound. The ear hears no difference, only the spelling remembers it. | पग्लेर एक भएको अर्को पुरानो जोडी। कानले फरक सुन्दैन, हिज्जेले मात्र सम्झन्छ।
ei is rare. Learn these words by heart and write ai in the others. | ei कम आउँछ। यी शब्द कण्ठ गर्नुहोस्, अरूमा धेरैजसो ai।
n[ei]ge=snow=हिउँ ; tr[ei]ze=thirteen=तेह्र ; s[ei]ze=sixteen=सोह्र ; r[ei]ne=queen=रानी

au | a + u | ओ | oh
Round your lips like a small "o". | ओठ सानो "ओ" जस्तो गोलो पार्नुहोस्।
Nepali does the same: सूर्य + उदय = सूर्योदय. a + u becomes o. | नेपालीमा पनि यस्तै: सूर्य + उदय = सूर्योदय। अ + उ = ओ।
Never say "ow" as in English "house". | अङ्ग्रेजी "house" को "आउ" कहिल्यै नभन्नुहोस्।
g[au]che=left=बायाँ ; ch[au]d=hot=तातो ; j[au]ne=yellow=पहेँलो ; [au]ssi=also=पनि ; [au]tobus=bus=बस

eau | e + a + u | ओ | oh
Three letters, one sound: the same "o" as au. | तीन अक्षर, एउटै आवाज: au कै "ओ"।
These words once ended in -el: old "bel" became beau. The l melted into u. | यी शब्द पहिले -el मा सकिन्थे: पुरानो "bel" बाट beau। l पग्लेर u भयो।
It is almost always at the end of a word. For many, add x: gâteaux. It sounds the same. | प्रायः शब्दको अन्त्यमा हुन्छ। धेरै भए x थप्नुहोस्: gâteaux। आवाज उही।
[eau]=water=पानी ; b[eau]=beautiful=सुन्दर ; gât[eau]=cake=केक ; bur[eau]=office, desk=कार्यालय, डेस्क ; mant[eau]=coat=कोट

ou | o + u | ऊ | oo
Push your lips forward, as in Nepali ऊ. | ओठ अगाडि सार्नुहोस्, ठ्याक्कै नेपाली ऊ।
The letter u was already used for another sound (tu), so French writes ऊ with two letters. | एक्लो u अर्कै आवाज (tu) का लागि थियो, त्यसैले ऊ दुई अक्षरले लेखिन्छ।
où (where) has an accent only for the eye. The sound is the same. | où (कहाँ) को accent आँखाका लागि मात्र। आवाज उही।
r[ou]ge=red=रातो ; j[ou]r=day=दिन ; v[ou]s=you (polite)=तपाईं ; s[ou]pe=soup=सुप ; c[ou]rs=class=कक्षा

oi | o + i | वा | wa
Start with lips for "oo", then open wide to "a", very quickly. | "ऊ" को ओठबाट सुरु गरी छिट्टै "आ" मा मुख खोल्नुहोस्।
The sound changed over the centuries, but the old spelling stayed. | शताब्दीयौँमा आवाज फेरियो, तर पुरानो हिज्जे रहिरह्यो।
Never say "oy" as in English "boy". | अङ्ग्रेजी "boy" को "अइ" नभन्नुहोस्।
m[oi]=me=म ; tr[oi]s=three=तीन ; v[oi]ture=car=गाडी ; s[oi]r=evening=साँझ ; fr[oi]d=cold=चिसो

eu | e + u | उ | uh
Say "ए" and keep the tongue there. Now round your lips. | "ए" भन्नुहोस्, जिब्रो त्यहीँ राख्नुहोस्, अनि ओठ गोलो पार्नुहोस्।
Neither Nepali nor English has this sound, so your mouth must learn it: tongue of ए, lips of ओ. | नेपाली र अङ्ग्रेजी दुवैमा यो आवाज छैन। मुखलाई सिकाउनुपर्छ: जिब्रो ए को, ओठ ओ को।
Before a spoken r or f, open the mouth a little more: fleur, neuf. | बोलिने r वा f अघि मुख अलि बढी खोल्नुहोस्: fleur, neuf।
d[eu]x=two=दुई ; bl[eu]=blue=नीलो ; p[eu]=little, not much=थोरै ; fl[eu]r=flower=फूल ; n[eu]f=nine=नौ

œu | o + e + u | उ | uh
The same sound as eu. | eu कै आवाज।
The o is a memory of Latin: "soror" gave sœur and "ovum" gave œuf. | o ल्याटिनको सम्झना हो: "soror" बाट sœur, "ovum" बाट œuf।
One egg: un œuf, you hear the f. Many: des œufs, the f is silent. | एउटा अण्डा: un œuf मा f बोलिन्छ। धेरै: des œufs मा f मौन।
s[œu]r=sister=दिदी, बहिनी ; c[œu]r=heart=मुटु ; [œu]f=egg=अण्डा ; b[œu]f=beef=गोरुको मासु

ui | u + i | वी | wee
Make kiss lips for u, then smile for i. Glide fast. | u का लागि चुम्बनको ओठ, अनि i का लागि मुस्कान। छिटो चिप्लिनुहोस्।
Here both letters are heard. Latin "octo" became huit and "noctem" became nuit. | यहाँ दुवै अक्षर सुनिन्छन्। ल्याटिन "octo" बाट huit, "noctem" बाट nuit।
Do not mix it up with "oui" (yes): lui and Louis are different. | "oui" सँग नझुक्किनुहोस्: lui र Louis फरक छन्।
h[ui]t=eight=आठ ; n[ui]t=night=रात ; c[ui]sine=kitchen=भान्सा ; pl[ui]e=rain=पानी पर्नु ; l[ui]=him=ऊ, उसलाई

ay · oy · uy | a o u + y + vowel | य | y
Read y as two i: pay-er = pai + ier, voy-age = voi + iage. | y लाई दुई i पढ्नुहोस्: payer = pai + ier, voyage = voi + iage।
The y works twice: the first i joins the vowel before it, the second i starts the next syllable. | y ले दुई काम गर्छ: पहिलो i अघिल्लो स्वरसँग, दोस्रो i ले अर्को खण्ड सुरु गर्छ।
pays (country) is said "pay-ee": two syllables. | pays (देश) "पेई" भनिन्छ: दुई खण्ड।
p[ay]er=to pay=तिर्नु ; v[oy]age=trip=यात्रा ; empl[oy]é=employee=कर्मचारी ; cr[ay]on=pencil=सिसाकलम ; enn[uy]er=to bore=दिक्क पार्नु

i + vowel | i + a é e o | य | y
i becomes a quick "y". Do not make a separate syllable. | i छिटो "य" बन्छ। छुट्टै खण्ड नबनाउनुहोस्।
Two vowels side by side are slow to say, so the first one turns into a glide, like इ + आ = या in Nepali: इति + आदि = इत्यादि. | दुई स्वर सँगै भन्न ढिलो हुन्छ, त्यसैले पहिलो चिप्लिन्छ, नेपाली जस्तै: इति + आदि = इत्यादि।
At the end of a word, -ie is only "ee": the e is silent (vie). | शब्दको अन्त्यमा -ie "ई" मात्र हो: e मौन (vie)।
p[ia]no=piano=पियानो ; p[ie]d=foot=खुट्टा, पाइताला ; c[ie]l=sky=आकाश ; h[ie]r=yesterday=हिजो ; v[ia]nde=meat=मासु

aï · oë | a + ï | आ-ई | a-ee
Two dots mean: say both vowels, one after the other. | दुई थोप्लाको अर्थ: दुवै स्वर छुट्टाछुट्टै भन्नुहोस्।
The dots break the team. Without them, mais (but) is "meh". With them, maïs (corn) is "ma-ees". | थोप्लाले जोडी टुटाउँछ। mais (तर) = मे, maïs (मकै) = माईस।
The dots always sit on the second vowel. | थोप्ला सधैँ दोस्रो स्वरमाथि हुन्छ।
m[aï]s=corn=मकै ; N[oë]l=Christmas=क्रिसमस ; na[ï]f=naive=सोझो ; Ha[ï]ti=Haiti=हाइटी

ée | é + e | ए | ay
Say é. The last e is silent. | é भन्नुहोस्। अन्तिम e मौन।
The extra e often shows a feminine word, but it has no sound. | थप e ले प्रायः स्त्रीलिङ्ग देखाउँछ, तर आवाज छैन।
le musée and le lycée are masculine: learn them as exceptions. | le musée र le lycée पुलिङ्ग हुन्: अपवाद।
id[ée]=idea=विचार ; ann[ée]=year=वर्ष ; journ[ée]=day=दिनभर ; mus[ée]=museum=सङ्ग्रहालय ; entr[ée]=entrance=प्रवेशद्वार
`)

const NOSE = teams('nose', `
on · om | o + n / m | ओँ | ohn
Small round lips. The air goes out of your nose. The tongue does not touch for n. | सानो गोलो ओठ। हावा नाकबाट। n का लागि जिब्रो छुँदैन।
The n was once spoken. It gave its nose sound to the vowel and then went silent. That is how ँ works in Nepali too. | n पहिले बोलिन्थ्यो। उसले स्वरलाई नाके बनायो र आफू मौन भयो। नेपालीको ँ (चन्द्रबिन्दु) जस्तै।
Before b or p, write m: nombre, compte. | b वा p अघि m लेख्नुहोस्: nombre, compte।
b[on]=good=राम्रो ; mais[on]=house=घर ; p[on]t=bridge=पुल ; n[om]bre=number=सङ्ख्या ; c[om]bien=how much=कति

an · am | a + n / m | आँ | ahn
Open your mouth wide. Say हाँ without the ह. | मुख ठूलो खोल्नुहोस्। ह बिनाको हाँ भन्नुहोस्।
The vowel took the nose sound and the n went silent. | स्वरले नाके आवाज लियो र n मौन भयो।
Before b or p, write m: chambre, lampe. | b वा p अघि m: chambre, lampe।
bl[an]c=white=सेतो ; b[an]que=bank=बैंक ; enf[an]t=child=बच्चा ; ch[am]bre=bedroom=सुत्ने कोठा ; l[am]pe=lamp=बत्ती

en · em | e + n / m | आँ | ahn
The same sound as an. | an कै उस्तै आवाज।
Long ago en and an were different. The sounds joined, the spellings did not. | धेरै पहिले en र an फरक थिए। आवाज मिल्यो, हिज्जे मिलेन।
After i or é, en is often एँ: bien, européen. | i वा é पछि en प्रायः एँ हुन्छ: bien, européen।
v[en]t=wind=हावा ; d[en]t=tooth=दाँत ; arg[en]t=money=पैसा ; t[em]ps=time, weather=समय, मौसम ; [em]ploi=job=रोजगारी

in · im | i + n / m | एँ | an
Smile, then send the air through your nose. | मुस्कुराउनुहोस्, अनि हावा नाकबाट पठाउनुहोस्।
The i opened its mouth when it went into the nose: from ई to एँ. | नाकमा जाँदा i को मुख खुल्यो: ई बाट एँ।
Never say "in" as in English. | अङ्ग्रेजी "इन" नभन्नुहोस्।
v[in]=wine=वाइन ; mat[in]=morning=बिहान ; c[in]q=five=पाँच ; s[im]ple=simple=सजिलो ; [im]portant=important=महत्त्वपूर्ण

ain · aim · ein | a / e + i + n / m | एँ | an
Three spellings, the same smile sound as in. | तीन हिज्जे, in कै मुस्कान आवाज।
The spelling keeps the family together: main and manuel both come from Latin "manus". | हिज्जेले परिवार जोड्छ: main र manuel दुवै ल्याटिन "manus" बाट।
Add an e and the nose switches off: plein → pleine. | e थप्दा नाके आवाज बन्द: plein → pleine।
p[ain]=bread=रोटी ; m[ain]=hand=हात ; dem[ain]=tomorrow=भोलि ; f[aim]=hunger=भोक ; pl[ein]=full=भरिएको

yn · ym | y + n / m | एँ | an
Read y as i: the same sound as in. | y लाई i पढ्नुहोस्: in कै आवाज।
These words come from Greek, which used the letter y. | यी शब्द ग्रीकबाट आए, जहाँ y अक्षर थियो।
Before b or p, write ym. | b वा p अघि ym।
s[ym]pa=nice, friendly=मिलनसार ; s[yn]dicat=trade union=मजदुर सङ्गठन ; s[ym]bole=symbol=प्रतीक ; s[ym]ptôme=symptom=लक्षण

un · um | u + n / m | अँ | uhn
Relax your lips and say अँ through the nose. | ओठ खुकुलो छोडेर नाकबाट अँ भन्नुहोस्।
Many people in France now say it like in (एँ). In Québec you still hear the difference. | फ्रान्समा धेरैले अहिले in (एँ) जस्तै भन्छन्। Québec मा फरक अझै सुनिन्छ।
un → une: with the e, the nose switches off. | un → une: e आएपछि नाके आवाज बन्द।
[un]=one, a=एक ; l[un]di=Monday=सोमबार ; br[un]=brown=खैरो ; parf[um]=perfume=अत्तर

ien | i + en | येँ | yan
A quick "y", then the smile nose sound. | छिटो "य", अनि मुस्कानको नाके आवाज।
Latin "bene" became bien: one vowel grew into two. | ल्याटिन "bene" बाट bien: एउटा स्वर दुई भयो।
Man: canadien (nose). Woman: canadienne (a real n). | पुरुष: canadien (नाके)। महिला: canadienne (साँचो न)।
b[ien]=well=राम्ररी ; ch[ien]=dog=कुकुर ; r[ien]=nothing=केही पनि होइन ; comb[ien]=how much=कति ; canad[ien]=Canadian=क्यानेडियन

oin | o + in | वेँ | wan
Start with "w", then the smile nose sound. | "व" बाट सुरु गरी मुस्कानको नाके आवाज।
It is oi (वा) that went into the nose. Latin "punctum" became point. | oi (वा) नाकमा गएको हो। ल्याटिन "punctum" बाट point।
Do not say "o-in". It is one syllable. | "ओ-इन" नभन्नुहोस्। एउटै खण्ड हो।
l[oin]=far=टाढा ; c[oin]=corner=कुना ; m[oin]s=less=कम ; bes[oin]=need=आवश्यकता ; p[oin]t=point=बिन्दु

onn · ann · ine | nose + n / vowel | न | n
No nose sound here. Lift the tongue and say a real n or m. | यहाँ नाके आवाज छैन। जिब्रो उठाएर साँचो न वा म भन्नुहोस्।
A vowel or a second n pulls the n into the next syllable, so it wakes up. | पछाडिको स्वर वा दोस्रो n ले n लाई अर्को खण्डमा तान्छ, त्यसैले ऊ ब्युँझिन्छ।
Look at the next letter first. It decides. | पहिले पछाडिको अक्षर हेर्नुहोस्। उसैले निर्णय गर्छ।
b[onn]e=good (feminine)=राम्री ; [ann]ée=year=वर्ष ; cous[ine]=cousin (woman)=दिदी, बहिनी (काका-मामाकी) ; [une]=one, a (feminine)=एक ; p[omm]e=apple=स्याउ
`)

const CONSONANTS = teams('consonants', `
ch | c + h | श | sh
Say Nepali श. No "t" before it. | नेपाली श भन्नुहोस्। अगाडि "ट" छैन।
Latin "cantare" became chanter. The hard k became soft, and French marked it with an h. | ल्याटिन "cantare" बाट chanter। कडा क नरम भयो, र h ले त्यो देखायो।
In some Greek words ch is k: technique, orchestre. | केही ग्रीक शब्दमा ch = क: technique, orchestre।
[ch]at=cat=बिरालो ; [ch]aise=chair=कुर्सी ; diman[ch]e=Sunday=आइतबार ; a[ch]eter=to buy=किन्नु ; [ch]aud=hot=तातो

ph | p + h | फ | f
Say f: teeth on the lower lip. | f भन्नुहोस्: दाँत तल्लो ओठमा।
It is the Greek letter "phi", written in Latin letters. | यो ग्रीक अक्षर "फाई" हो, ल्याटिन अक्षरमा लेखिएको।
English has the same words: photo, pharmacy. | अङ्ग्रेजीमा पनि यस्तै: photo, pharmacy।
[ph]oto=photo=फोटो ; [ph]armacie=pharmacy=औषधि पसल ; télé[ph]one=phone=फोन ; [ph]rase=sentence=वाक्य

th | t + h | त | t
Say Nepali त. The h is silent. | नेपाली त भन्नुहोस्। h मौन।
It comes from the Greek "theta", but French never took the English "th" sound. | ग्रीक "थीटा" बाट आयो, तर फ्रेन्चले अङ्ग्रेजी "th" को आवाज लिएन।
Good news: no थ and no English "th" at all. | खुसीको कुरा: थ पनि छैन, अङ्ग्रेजी "th" पनि छैन।
[th]é=tea=चिया ; [th]éâtre=theatre=नाटकघर ; ma[th]s=maths=गणित ; biblio[th]èque=library=पुस्तकालय

gn | g + n | न्य | ny
Say Nepali ञ. The g is silent. | नेपाली ञ भन्नुहोस्। g मौन।
Latin had g + n. The tongue pressed both together on the roof of the mouth. | ल्याटिनमा g + n थियो। जिब्रोले दुवैलाई तालुमा एकसाथ थिच्यो।
You already have this letter in the Nepali alphabet. | यो अक्षर नेपाली वर्णमालामै छ।
monta[gn]e=mountain=पहाड ; li[gn]e=line=रेखा ; ga[gn]er=to win, to earn=जित्नु, कमाउनु ; espa[gn]ol=Spanish=स्पेनिस ; campa[gn]e=countryside=गाउँ

qu | q + u | क | k
Say Nepali क. The u is silent. | नेपाली क भन्नुहोस्। u मौन।
Latin said "kw". French dropped the w and kept the spelling. | ल्याटिनमा "क्व" थियो। फ्रेन्चले व छोड्यो, हिज्जे राख्यो।
Never say "kw" as in English "question". | अङ्ग्रेजी "question" को "क्व" नभन्नुहोस्।
[qu]i=who=को ; [qu]atre=four=चार ; [qu]and=when=कहिले ; musi[qu]e=music=सङ्गीत ; [qu]estion=question=प्रश्न

ca · co · cu | c + a o u | क | k
Before a, o, u or a consonant, c is hard: क. | a, o, u वा व्यञ्जन अघि c कडा: क।
For a, o and u the tongue stays at the back, where क is made. | a, o, u मा जिब्रो पछाडि नै रहन्छ, जहाँ क बन्छ।
Remember CAFÉ: c + a = क. | CAFÉ सम्झनुहोस्: c + a = क।
[ca]fé=coffee=कफी ; [co]de=code=कोड ; [cu]lture=culture=संस्कृति ; é[co]le=school=विद्यालय ; [cl]asse=class=कक्षा

ce · ci · cy | c + e i y | स | s
Before e, i or y, c is soft: स. | e, i, y अघि c नरम: स।
For e and i the tongue moves forward, so क slowly moved forward too and became स. | e र i मा जिब्रो अगाडि सर्छ, त्यसैले क पनि बिस्तारै अगाडि सरेर स बन्यो।
English does the same: cat, but city. | अङ्ग्रेजीमा पनि यस्तै: cat, तर city।
[ce]nt=hundred=सय ; [ci]nq=five=पाँच ; mer[ci]=thank you=धन्यवाद ; pla[ce]=seat, place=ठाउँ ; [ci]néma=cinema=सिनेमा

ça · ço · çu | ç + a o u | स | s
The small tail makes c soft before a, o, u. | सानो पुच्छरले a, o, u अघि c लाई नरम बनाउँछ।
français comes from France. The tail keeps the same s sound. | français शब्द France बाट आयो। पुच्छरले उही स आवाज जोगाउँछ।
Never write ç before e or i. It is already soft there. | e वा i अघि ç कहिल्यै नलेख्नुहोस्। त्यहाँ पहिल्यै नरम छ।
fran[ça]is=French=फ्रेन्च ; gar[ço]n=boy=केटा ; le[ço]n=lesson=पाठ ; re[çu]=receipt=रसिद ; [ça] va=it's fine=ठिक छ

ga · go · gu | g + a o u | ग | g
Before a, o, u or a consonant, g is hard: ग. | a, o, u वा व्यञ्जन अघि g कडा: ग।
The same reason as c: the tongue stays at the back. | c कै कारण: जिब्रो पछाडि रहन्छ।
Remember GARE: g + a = ग. | GARE सम्झनुहोस्: g + a = ग।
[ga]re=train station=रेल स्टेसन ; [go]mme=eraser=मेटाउने रबर ; lé[gu]me=vegetable=तरकारी ; [gr]and=big=ठूलो ; [gâ]teau=cake=केक

ge · gi · gy | g + e i y | ज | zh
Say the soft sound in "measure". Do not press the tongue as in ज. | "measure" को नरम आवाज। ज मा जस्तो जिब्रो नथिच्नुहोस्।
The tongue moves forward for e and i, so ग became soft. | e र i मा जिब्रो अगाडि सर्छ, त्यसैले ग नरम भयो।
It is the same sound as the letter j. | j अक्षरकै उही आवाज।
man[ge]r=to eat=खानु ; rou[ge]=red=रातो ; [ge]nou=knee=घुँडा ; ma[gi]que=magical=जादुई ; [gy]m=gym class=व्यायाम

gea · geo | g + e + a o | ज | zh
Read g + e as one soft sound. The e is silent. | g + e लाई एउटै नरम आवाज पढ्नुहोस्। e मौन।
The e is a guard: without it, "nous mangons" would have a hard ग. | e पाले हो: ऊ नभए "nous mangons" मा कडा ग हुन्थ्यो।
You need it with every -ger verb: nous mangeons, nous voyageons. | हरेक -ger क्रियामा चाहिन्छ: nous mangeons, nous voyageons।
nous man[geo]ns=we eat=हामी खान्छौँ ; pi[geo]n=pigeon=परेवा ; oran[gea]de=orange drink=सुन्तलाको सर्बत ; nous voya[geo]ns=we travel=हामी यात्रा गर्छौँ

gue · gui | g + u + e i | ग | g
Read gu as hard ग. The u is silent. | gu लाई कडा ग पढ्नुहोस्। u मौन।
The u is a guard: it keeps g hard before e and i. | u पाले हो: e र i अघि g लाई कडा राख्छ।
Two guards: e makes g soft, u keeps g hard. | दुई पाले: e ले नरम, u ले कडा राख्छ।
[gui]tare=guitar=गितार ; [gue]rre=war=युद्ध ; lan[gue]=language=भाषा ; ba[gue]=ring=औँठी ; [gui]chet=counter=काउन्टर

vowel + s + vowel | a + s + e | ज | z
One s between two vowels: buzz it like z. | दुई स्वर बीच एउटा s: z जस्तो गुन्जाउनुहोस्।
Your voice is already on for both vowels, so it stays on for the s. | दुवै स्वरमा घाँटी गुन्जिरहेको हुन्छ, त्यसैले s मा पनि गुन्जिन्छ।
poison (poison) and poisson (fish): one s can change your dinner. | poison (विष) र poisson (माछा): एउटा s ले खाना बदल्छ।
mai[s]on=house=घर ; ro[s]e=pink, rose=गुलाबी, गुलाब ; chai[s]e=chair=कुर्सी ; va[s]e=vase=फूलदान ; vi[s]a=visa=भिसा

ss | s + s | स | s
Two s: always a clean स. | दुई s: सधैँ सफा स।
The second s protects the sound between two vowels. | दोस्रो s ले दुई स्वर बीच स आवाजलाई जोगाउँछ।
Two s = two walls. The buzz cannot get in. | दुई s = दुई पर्खाल। गुन्जन भित्र पस्दैन।
poi[ss]on=fish=माछा ; cla[ss]e=class=कक्षा ; pa[ss]eport=passport=राहदानी ; ta[ss]e=cup=कप ; au[ss]i=also=पनि

sc | s + c + e i | स | s
Before e and i, sc is one स. | e र i अघि sc एउटै स।
c is already स here, so s + c melt into one. | यहाँ c आफै स हो, त्यसैले s + c पग्लेर एक हुन्छ।
Before a, o, u you hear both: escalier = es-ka-lyay. | a, o, u अघि दुवै सुनिन्छ: escalier = एस्काल्ये।
[sc]ience=science=विज्ञान ; pi[sc]ine=swimming pool=पौडी पोखरी ; a[sc]enseur=lift=लिफ्ट ; de[sc]endre=to go down=ओर्लनु

double letters | l + l, t + t, p + p | १ | 1
Say one letter, not two. | एउटै अक्षर भन्नुहोस्, दुई होइन।
The double often opens the e before it to è: elle, cette. No accent is needed. | दोहोरोले अघिल्लो e लाई प्रायः è बनाउँछ: elle, cette। accent चाहिँदैन।
Nepali अप्पा holds the प. French does not hold it. | नेपालीमा "अप्पा" को प अडिन्छ। फ्रेन्चमा अडिँदैन।
e[ll]e=she=उनी ; ce[tt]e=this (feminine)=यो ; a[pp]eler=to call=बोलाउनु ; a[dd]ition=bill=बिल ; a[rr]iver=to arrive=आइपुग्नु

x | x | क्स | ks
Four ways: ks in taxi, gz in examen, s in six, z in deuxième. | चार तरिका: taxi मा क्स, examen मा ग्ज, six मा स, deuxième मा ज।
ex + vowel buzzes (gz) because the voice stays on between vowels. | ex + स्वर गुन्जिन्छ (ग्ज), किनभने स्वर बीच घाँटी गुन्जिरहन्छ।
At the end of a word x is usually silent: prix, deux. | शब्दको अन्त्यमा x प्रायः मौन: prix, deux।
ta[x]i=taxi=ट्याक्सी ; e[x]amen=exam=परीक्षा ; si[x]=six=छ ; deu[x]ième=second=दोस्रो ; pri[x]=price=मूल्य

h | h + vowel | · | silent
Do not breathe out. Start with the vowel. | सास नफाल्नुहोस्। स्वरबाट सुरु गर्नुहोस्।
Latin stopped saying h long ago. French kept the letter, not the sound. | ल्याटिनले धेरै पहिले h भन्न छोड्यो। फ्रेन्चले अक्षर राख्यो, आवाज राखेन।
Most h words link: l'hôtel. A few refuse: le héros, le hockey. | धेरै h शब्द जोडिन्छन्: l'hôtel। केही मान्दैनन्: le héros, le hockey।
[h]ôtel=hotel=होटल ; [h]eure=hour=घण्टा ; [h]omme=man=पुरुष ; [h]iver=winter=जाडो याम ; [h]ôpital=hospital=अस्पताल
`)

const ENDINGS = teams('endings', `
ille | i + ll + e | ईय | eey
Say "ee", then a soft "y". No l. | "ई" भनेर नरम "य"। ल छैन।
The old soft l slowly melted into "y". The spelling kept the letters. | पुरानो नरम l बिस्तारै "य" मा पग्लियो। हिज्जेले अक्षर राख्यो।
Three words keep the l: ville, mille, tranquille. | तीन शब्दले ल राख्छन्: ville, mille, tranquille।
f[ille]=girl, daughter=केटी, छोरी ; fam[ille]=family=परिवार ; b[ill]et=ticket=टिकट ; ju[ill]et=July=जुलाई

ail · aille | a + il | आय | ahy
Open "a", then "y". No l. | "आ" खोलेर "य"। ल छैन।
Here i + l is only a sign for "y". | यहाँ i + l "य" को चिन्ह मात्र हो।
Masculine words end in -ail, feminine words in -aille. | पुलिङ्ग -ail मा, स्त्रीलिङ्ग -aille मा सकिन्छ।
trav[ail]=work=काम ; dét[ail]=detail=विवरण ; t[aille]=size=साइज ; bat[aille]=battle=लडाइँ

eil · eille | e + il | एय | ehy
Say "eh", then "y". | "ए" भनेर "य"।
The same melted l, after e. | e पछि उही पग्लिएको l।
Masculine: le soleil. Feminine: la bouteille. | पुलिङ्ग: le soleil। स्त्रीलिङ्ग: la bouteille।
sol[eil]=sun=घाम ; bout[eille]=bottle=बोतल ; or[eille]=ear=कान ; cons[eil]=advice=सल्लाह

euil · euille | eu + il | उय | uhy
Round lips for eu, then "y". | eu का लागि गोलो ओठ, अनि "य"।
eu keeps its sound and il adds "y". | eu को आवाज रहन्छ, il ले "य" थप्छ।
After c or g it is written ueil: accueil (reception). | c वा g पछि ueil लेखिन्छ: accueil (स्वागत)।
faut[euil]=armchair=आरामकुर्सी ; f[euille]=leaf, sheet=पात, पाना ; portef[euille]=wallet=पर्स

ouille | ou + ill + e | ऊय | ooy
Say "oo", then "y". | "ऊ" भनेर "य"।
ou keeps its sound and ille adds "y". | ou को आवाज रहन्छ, ille ले "य" थप्छ।
Build it from pieces you know: ou + ille. | चिनेका टुक्राबाट बनाउनुहोस्: ou + ille।
gren[ouille]=frog=भ्यागुता ; n[ouille]s=noodles=चाउचाउ ; citr[ouille]=pumpkin=फर्सी

tion | t + i + on | स्योँ | syohn
Say s + y + the nose sound on. | स + य + नाके on।
In Latin words, t before i + vowel slowly became s. | ल्याटिन शब्दमा i + स्वर अघिको t बिस्तारै स बन्यो।
Always feminine. After s it stays t: question. | सधैँ स्त्रीलिङ्ग। s पछि त नै रहन्छ: question।
sta[tion]=station=स्टेसन ; atten[tion]=attention=होस ; informa[tion]=information=जानकारी ; solu[tion]=solution=समाधान

sion | s + i + on | ज्योँ | zyohn
After a vowel, buzz the s: ज्योँ. | स्वर पछि s गुन्जाउनुहोस्: ज्योँ।
It is the rule of one s between vowels. | दुई स्वर बीच एउटा s को उही नियम।
After a consonant, or with ss, it is स्योँ: pension, passion. | व्यञ्जन पछि वा ss भए स्योँ: pension, passion।
télévi[sion]=television=टेलिभिजन ; déci[sion]=decision=निर्णय ; occa[sion]=chance, occasion=अवसर

er · ez | e + r / z | ए | ay
Say é. The r and the z are silent. | é भन्नुहोस्। r र z मौन।
Old French spoke these last letters. They went silent and left é behind. | पुरानो फ्रेन्चमा यी अन्तिम अक्षर बोलिन्थे। मौन भए, é बाँकी रह्यो।
Short words keep the r: mer, hiver, cher. | छोटा शब्दले r राख्छन्: mer, hiver, cher।
parl[er]=to speak=बोल्नु ; mang[er]=to eat=खानु ; vous parl[ez]=you speak=तपाईं बोल्नुहुन्छ ; ch[ez]=at the home of=को घरमा ; n[ez]=nose=नाक

et | e + t | ए | eh
Say è. The t is silent. | è भन्नुहोस्। t मौन।
The final t went to sleep, as most final consonants did. | धेरै अन्तिम व्यञ्जन जस्तै t पनि सुत्यो।
Alone, the word et (and) is said é. | एक्लो शब्द et (र) लाई é भनिन्छ।
bill[et]=ticket=टिकट ; poul[et]=chicken=कुखुरा ; proj[et]=project=परियोजना ; cabin[et]=doctor's office=क्लिनिक

-ent | ils + verb + ent | · | silent
After ils or elles, say nothing for -ent. | ils वा elles पछि -ent केही नभन्नुहोस्।
It is an old "they" ending. The eye still sees it, the ear does not. | यो "उनीहरू" को पुरानो अन्त्य हो। आँखाले देख्छ, कानले सुन्दैन।
In nouns and adjectives, -ent is आँ: argent, content. | संज्ञा र विशेषणमा -ent = आँ: argent, content।
ils parl[ent]=they speak=उनीहरू बोल्छन् ; elles mang[ent]=they eat=उनीहरू खान्छन् ; ils habit[ent]=they live=उनीहरू बस्छन्

eur | eu + r | उर | uhr
Open eu, then a soft r in the throat. | eu खोलेर घाँटीको नरम r।
Latin -or became -eur. It often names the person who does something. | ल्याटिन -or बाट -eur। प्रायः काम गर्ने मान्छे जनाउँछ।
Like Nepali -ने: vendre → vendeur (बेच्ने मान्छे). | नेपाली "-ने" जस्तै: vendre → vendeur (बेच्ने मान्छे)।
vend[eur]=salesman=बिक्रेता ; profess[eur]=teacher=शिक्षक ; coul[eur]=colour=रङ ; chauff[eur]=driver=चालक

eux · euse | eu + x / se | उ · उज | uh · uhz
Man: eux, the x is silent. Woman: euse, you hear z. | पुरुष: eux, x मौन। महिला: euse, z सुनिन्छ।
The e after s wakes it up, and between vowels s is z. | s पछिको e ले ब्युँझाउँछ, र स्वर बीच s = z।
English -ous: sérieux = serious. | अङ्ग्रेजी -ous: sérieux = serious।
heur[eux]=happy (man)=खुसी (पुरुष) ; heur[euse]=happy (woman)=खुसी (महिला) ; séri[eux]=serious=गम्भीर

oir · oire | oi + r | वार | war
Say oi (वा), then r. | oi (वा) भनेर r।
Many Latin verbs in -ere became -oir: habere → avoir. | ल्याटिनका धेरै -ere क्रिया -oir भए: habere → avoir।
Four big verbs: avoir, savoir, pouvoir, vouloir. | चार ठूला क्रिया: avoir, savoir, pouvoir, vouloir।
av[oir]=to have=हुनु (सँग) ; s[oir]=evening=साँझ ; n[oir]=black=कालो ; hist[oire]=story, history=कथा, इतिहास

ment | m + ent | माँ | mahn
Say माँ. The t is silent. | माँ भन्नुहोस्। t मौन।
Latin "mente" meant "with a mind". lente + ment = with a slow mind = slowly. | ल्याटिन "mente" = "मनले"। lente + ment = ढिलो मनले = बिस्तारै।
English -ly is French -ment. | अङ्ग्रेजी -ly = फ्रेन्च -ment।
lente[ment]=slowly=बिस्तारै ; rapide[ment]=quickly=छिटो ; apparte[ment]=apartment=अपार्टमेन्ट ; mo[ment]=moment=क्षण

age | a + ge | आज | azh
Say "a", then the soft g. The e is silent. | "आ" भनेर नरम g। e मौन।
g is soft because e follows it. | पछाडि e भएकाले g नरम।
Most are masculine: le voyage, le garage. | धेरै पुलिङ्ग: le voyage, le garage।
voy[age]=trip=यात्रा ; gar[age]=garage=ग्यारेज ; vill[age]=village=गाउँ ; mén[age]=housework=घरको सरसफाइ

ique | i + qu + e | ईक | eek
Say "ee" and k. | "ई" अनि क।
Three rules together: i = ई, qu = क, final e is silent. | तीन नियम सँगै: i = ई, qu = क, अन्तिम e मौन।
English -ic: musique = music. | अङ्ग्रेजी -ic: musique = music।
mus[ique]=music=सङ्गीत ; prat[ique]=practical=व्यावहारिक ; Amér[ique]=America=अमेरिका ; publ[ique]=public (feminine)=सार्वजनिक

ette · elle | e + tt / ll + e | एत · एल | eht · ehl
The double letter opens e to è, and you hear the consonant. | दोहोरो अक्षरले e लाई è बनाउँछ, र व्यञ्जन सुनिन्छ।
-ette often means "small": fille → fillette (little girl). | -ette ले प्रायः "सानो" जनाउँछ: fille → fillette (सानी केटी)।
These words are nearly always feminine. | यी शब्द प्रायः सधैँ स्त्रीलिङ्ग।
toil[ette]s=toilets=शौचालय ; fourch[ette]=fork=काँटा ; nouv[elle]=new (feminine)=नयाँ ; b[elle]=beautiful (feminine)=सुन्दरी

al → aux | al + s | आल → ओ | al → oh
One: say "al". Many: say "oh". | एउटा: "आल"। धेरै: "ओ"।
In old French the l before s melted into u: chevals → chevaus. Later people wrote x. | पुरानो फ्रेन्चमा s अघिको l पग्लेर u भयो: chevals → chevaus। पछि x लेखियो।
Think: one horse gallops with "al", many horses say "oh!" | सम्झनुहोस्: एउटा घोडा "आल", धेरै घोडा "ओ!"
chev[al]=horse=घोडा ; chev[aux]=horses=घोडाहरू ; journ[al]=newspaper=पत्रिका ; journ[aux]=newspapers=पत्रिकाहरू
`)

const JOINS = teams('joins', `
je → j' | je + ai
Drop the e and join. Say one word: zhay. | e हटाएर जोड्नुहोस्। एउटै शब्द: जे।
Two vowels crash, so French cuts the first one. | दुई स्वर ठोक्किन्छन्, त्यसैले फ्रेन्चले पहिलोलाई काट्छ।
tu is never cut in writing: tu as. | लेखाइमा tu कहिल्यै काटिँदैन: tu as।
[j'ai]=I have=मसँग छ ; [j'ai]me=I like=मलाई मन पर्छ ; [j'ha]bite=I live=म बस्छु ; [j'é]coute=I listen=म सुन्छु

le / la → l' | le + ami
le and la both become l' before a vowel or a silent h. | स्वर वा मौन h अघि le र la दुवै l' बन्छन्।
It is quicker to say, like विद्या + आलय = विद्यालय. | भन्न छिटो हुन्छ, जस्तै विद्या + आलय = विद्यालय।
l' hides the gender. Learn un ami, une école. | l' ले लिङ्ग लुकाउँछ। un ami, une école भनेर सिक्नुहोस्।
[l'a]mi=the friend=साथी ; [l'é]cole=the school=विद्यालय ; [l'hô]tel=the hotel=होटल ; [l'eau]=the water=पानी

ne → n' | je ne + ai + pas
Drop the e, then add pas after the verb. | e हटाएर क्रियापछि pas थप्नुहोस्।
ne is a tiny word, so it leans on the verb. | ne सानो शब्द हो, त्यसैले क्रियामा अडिन्छ।
Before a consonant it stays: je ne parle pas. | व्यञ्जन अघि ne नै रहन्छ: je ne parle pas।
je [n'ai] pas=I don't have=मसँग छैन ; il [n'es]t pas=he is not=ऊ होइन ; je [n'ai]me pas=I don't like=मलाई मन पर्दैन

ce → c' | ce + est + bon
Only before être: c'est, c'était. | être अघि मात्र: c'est, c'était।
It is the most used pair in French, so it became one short sound: seh. | फ्रेन्चमा सबैभन्दा धेरै आउने जोडी, त्यसैले एउटै छोटो आवाज: से।
c'est = it is. ces = these. They sound almost the same. | c'est = यो हो। ces = यी। आवाज झन्डै उस्तै।
[c'es]t bon=it's good=मिठो छ ; [c'es]t moi=it's me=म हुँ ; [c'é]tait bien=it was good=राम्रो थियो

de → d' | un verre de + eau
Drop the e before a vowel. | स्वर अघि e हटाउनुहोस्।
The same crash rule. It is very common after a quantity. | ठोक्किने उही नियम। परिमाण पछि धेरै आउँछ।
beaucoup d', un verre d', pas d'. | beaucoup d', un verre d', pas d'।
un verre [d'eau]=a glass of water=एक गिलास पानी ; pas [d'a]rgent=no money=पैसा छैन ; beaucoup [d'a]mis=many friends=धेरै साथी

que → qu' | est-ce que + il parle ?
Drop the e: qu'il is said like "kil". | e हटाउनुहोस्: qu'il = कील।
que ends in e, so it is cut like the others. qui is never cut. | que मा e छ, त्यसैले काटिन्छ। qui कहिल्यै काटिँदैन।
You hear it in every question with est-ce que. | est-ce que का हरेक प्रश्नमा सुनिन्छ।
est-ce [qu'i]l parle ?=does he speak?=के ऊ बोल्छ? ; [qu'es]t-ce que c'est ?=what is it?=यो के हो? ; je pense [qu'e]lle vient=I think she is coming=मलाई लाग्छ उनी आउँदै छिन्

si → s' | si + il vous plaît
Cut si only before il and ils. | il र ils अघि मात्र si काट्नुहोस्।
Two "ee" sounds meet, so one is enough. With elle there is no crash of the same sound. | दुई "ई" भेटिन्छन्, एउटै पुग्छ। elle सँग उही आवाज छैन।
s'il vous plaît = if it pleases you. | s'il vous plaît = तपाईंलाई मन पर्छ भने = कृपया।
[s'i]l vous plaît=please=कृपया ; [s'i]l pleut=if it rains=पानी पर्‍यो भने ; [si e]lle vient=if she comes=उनी आइन् भने

à + le → au | à + le + marché
Never say "à le". Say au: oh. | "à le" कहिल्यै होइन। au भन्नुहोस्: ओ।
Old French said "al". The l melted into u, as in beau. | पुरानो फ्रेन्चमा "al" थियो। l पग्लेर u भयो, beau जस्तै।
la and l' do not change: à la gare, à l'école. | la र l' फेरिँदैनन्: à la gare, à l'école।
[au] marché=at the market=बजारमा ; je vais [au] travail=I go to work=म काममा जान्छु ; [au] Canada=in Canada=क्यानडामा ; un café [au] lait=a coffee with milk=दूध कफी

à + les → aux | à + les + toilettes
Say "oh". Before a vowel, link with z. | "ओ" भन्नुहोस्। स्वर अघि z ले जोड्नुहोस्।
The plural of au. | au को बहुवचन।
aux = au + x, and x is a sign of "many". | aux = au + x, x ले "धेरै" जनाउँछ।
[aux] toilettes=in the toilets=शौचालयमा ; je parle [aux] clients=I speak to the customers=म ग्राहकसँग बोल्छु ; [aux] États-Unis=in the United States=अमेरिकामा

de + le → du | près de + le + parc
Never say "de le". Say du with kiss lips. | "de le" कहिल्यै होइन। चुम्बनको ओठले du।
"de le" was short "del", and the l melted away. | "de le" छोटिएर "del" भयो, अनि l पग्लियो।
la and l' do not change: de la gare, de l'école. | la र l' फेरिँदैनन्: de la gare, de l'école।
près [du] parc=near the park=पार्क नजिक ; [du] pain=some bread=केही रोटी ; le bureau [du] directeur=the manager's office=निर्देशकको कार्यालय

de + les → des | le prix de + les + billets
Say "day". Before a vowel, link with z. | "दे" भन्नुहोस्। स्वर अघि z ले जोड्नुहोस्।
de + les was shortened in the same way. | de + les पनि त्यसरी नै छोटियो।
des is also the plural of un / une: des amis. | des चाहिँ un / une को बहुवचन पनि हो: des amis।
le prix [des] billets=the price of the tickets=टिकटको मूल्य ; [des] pommes=some apples=केही स्याउ ; le nom [des] rues=the names of the streets=सडकका नाम

s · x + vowel → z | les + amis
The silent s wakes up and says z. | मौन s ब्युँझेर z भन्छ।
Between two vowels s is z. That is true across two words too. | दुई स्वर बीच s = z। दुई शब्द बीच पनि यही नियम।
ils‿ont (they have) has z. ils sont (they are) has s. | ils‿ont (सँग छ) मा z। ils sont (हुन्) मा s।
les[‿]amis=the friends=साथीहरू ; vous[‿]avez=you have=तपाईंसँग छ ; deux[‿]enfants=two children=दुई बच्चा ; nous[‿]habitons ici=we live here=हामी यहाँ बस्छौँ

n + vowel → n | un + ami
Say the nose sound, then a real n on the next word. | नाके आवाज, अनि अर्को शब्दमा साँचो न।
The old n wakes up to stop two vowels from crashing. | दुई स्वर नठोकियोस् भनेर पुरानो n ब्युँझिन्छ।
on‿a (we have) needs the link, too. | on‿a (हामीसँग छ) मा पनि जोड्नुपर्छ।
un[‿]ami=a friend=एक साथी ; mon[‿]école=my school=मेरो विद्यालय ; en[‿]hiver=in winter=जाडोमा ; on[‿]a=we have=हामीसँग छ

t · d + vowel → t | un petit + enfant
t and d both say t. | t र d दुवै t भन्छन्।
At the end of a word, d was once said as t. The link kept it. | शब्दको अन्त्यमा d पहिले t भनिन्थ्यो। जोडाइले त्यो राख्यो।
Never link the t of et: un café et‿un thé ❌. | et को t कहिल्यै नजोड्नुहोस्: un café et‿un thé ❌।
un petit[‿]enfant=a small child=सानो बच्चा ; c'est[‿]ici=it's here=यहीँ हो ; un grand[‿]homme=a great man=महान् मानिस ; il est[‿]en retard=he is late=ऊ ढिलो छ

f + ans / heures → v | neuf + heures
With ans and heures, the f of neuf says v. | ans र heures सँग neuf को f ले v भन्छ।
The voice stays on between two vowels, so f becomes v. | दुई स्वर बीच घाँटी गुन्जिरहन्छ, त्यसैले f बाट v।
With other words it stays f: neuf enfants. | अरू शब्दसँग f नै रहन्छ: neuf enfants।
neuf[‿]heures=nine o'clock=नौ बजे ; neuf[‿]ans=nine years=नौ वर्ष ; dix-neuf[‿]ans=nineteen years=उन्नाइस वर्ष

spoken letter + vowel | avec + elle
Slide the last spoken letter onto the next word. | अन्तिम बोलिने अक्षर अर्को शब्दमा सार्नुहोस्।
French likes syllables that start with a consonant: a-ve-kell. | फ्रेन्चलाई व्यञ्जनबाट सुरु हुने खण्ड मन पर्छ: आ-भे-केल।
That is why French sounds like one long word. | त्यसैले फ्रेन्च एउटै लामो शब्द जस्तो सुनिन्छ।
avec[‿]elle=with her=उनीसँग ; il[‿]a=he has=ऊसँग छ ; une[‿]orange=an orange=एउटा सुन्तला ; quel[‿]âge=what age=कति उमेर

ma → mon | ma + amie
Before a vowel, say mon, ton, son, even for a feminine word. | स्वर अघि स्त्रीलिङ्ग भए पनि mon, ton, son भन्नुहोस्।
"ma amie" would crash, so French borrows mon and its n. | "ma amie" ठोक्किन्थ्यो, त्यसैले mon र त्यसको n सापट लिइन्छ।
The word stays feminine: mon amie est gentille. | शब्द स्त्रीलिङ्ग नै रहन्छ: mon amie est gentille।
[mon] amie=my friend (woman)=मेरी साथी ; [mon] adresse=my address=मेरो ठेगाना ; [son] école=his or her school=उसको विद्यालय

ce → cet | ce + hôtel
Before a masculine word with a vowel or silent h, say cet: seht. | स्वर वा मौन h का पुलिङ्ग शब्द अघि cet: सेत।
The old t came back to stop the crash. | ठोकिन नदिन पुरानो t फर्कियो।
cet and cette sound the same. | cet र cette को आवाज उस्तै।
[cet] hôtel=this hotel=यो होटल ; [cet] hiver=this winter=यो जाडो ; [cet] homme=this man=यो मानिस

beau → bel | un beau + appartement
Before a masculine word with a vowel: bel, nouvel, vieil. | स्वरका पुलिङ्ग शब्द अघि: bel, nouvel, vieil।
bel is the old form. Before a vowel its l never melted. | bel पुरानो रूप हो। स्वर अघि यसको l पग्लिएन।
bel sounds like belle, nouvel like nouvelle. | bel को आवाज belle जस्तै, nouvel को nouvelle जस्तै।
un [bel] appartement=a beautiful apartment=सुन्दर अपार्टमेन्ट ; le [nouvel] an=the new year=नयाँ वर्ष ; un [vieil] ami=an old friend=पुरानो साथी

a + il → a-t-il | a + il
In a question, put a t between two vowels. | प्रश्नमा दुई स्वर बीच t राख्नुहोस्।
est-il and sont-ils already have a t. The other verbs copied it. | est-il र sont-ils मा पहिल्यै t थियो। अरूले नक्कल गरे।
The t means nothing. It is only a bridge. | t को अर्थ छैन। यो पुल मात्र हो।
a[-t-]il ?=does he have?=के ऊसँग छ? ; a[-t-]il un chien ?=does he have a dog?=के ऊसँग कुकुर छ? ; parle[-t-]elle français ?=does she speak French?=के उनी फ्रेन्च बोल्छिन्? ; y a[-t-]il un bus ?=is there a bus?=के बस छ?
`)

export const GROUPS: ComboGroup[] = [
  { id: 'vowels', icon: '👄', en: 'Vowel teams', np: 'स्वर जोडी', idea: { en: 'Two or three vowels usually melt into one sound.', np: 'दुई वा तीन स्वर प्रायः पग्लेर एउटै आवाज बन्छन्।' }, more: { en: 'Vowel lesson', np: 'स्वरको पाठ', to: '/levels/a0/voyelles' }, combos: VOWELS },
  { id: 'nose', icon: '👃', en: 'Nose teams', np: 'नाके जोडी', idea: { en: 'Vowel + n or m: the vowel goes into your nose.', np: 'स्वर + n वा m: स्वर नाकमा जान्छ।' }, more: { en: 'Unit 0.4: six nose lessons', np: 'एकाइ 0.4: नाके आवाजका छ पाठ', to: '/my/unit/0.4' }, combos: NOSE },
  { id: 'consonants', icon: '🔤', en: 'Consonant teams', np: 'व्यञ्जन जोडी', idea: { en: 'The next letter decides how a consonant sounds.', np: 'पछाडिको अक्षरले व्यञ्जनको आवाज तय गर्छ।' }, more: { en: 'Consonant lesson', np: 'व्यञ्जनको पाठ', to: '/levels/a0/consonnes' }, combos: CONSONANTS },
  { id: 'endings', icon: '🔚', en: 'Word endings', np: 'शब्दको अन्त्य', idea: { en: 'Learn one ending and you can read hundreds of words.', np: 'एउटा अन्त्य सिके सयौँ शब्द पढ्न सकिन्छ।' }, more: { en: 'Silent letters lesson', np: 'मौन अक्षरको पाठ', to: '/my/unit/0.2/muettes' }, combos: ENDINGS },
  { id: 'joins', icon: '🔗', en: 'Word + word', np: 'शब्द + शब्द', idea: { en: 'When two words meet, French cuts, changes or links them.', np: 'दुई शब्द भेटिँदा फ्रेन्चले काट्छ, फेर्छ वा जोड्छ।' }, more: { en: 'Lesson: when to link words', np: 'पाठ: शब्द कहिले जोड्ने', to: '/my/unit/0.2/liaison' }, combos: JOINS },
]
export const COMBOS_ALL = GROUPS.flatMap((g) => g.combos)

/* ---------- Consonant + vowel, like the Nepali बाह्रखरी ---------- */
export const VOWEL_COLS = [
  { v: 'a', mark: 'ा', say: 'a' }, { v: 'é', mark: 'े', say: 'ay' }, { v: 'è', mark: 'े', say: 'eh' }, { v: 'e', mark: 'ु', say: 'uh' }, { v: 'i', mark: 'ी', say: 'ee' },
  { v: 'o', mark: 'ो', say: 'oh' }, { v: 'u', mark: '्यु', say: 'ü' }, { v: 'ou', mark: 'ू', say: 'oo' }, { v: 'eu', mark: 'ु', say: 'uh' }, { v: 'oi', mark: '्वा', say: 'wa' },
  { v: 'an', mark: 'ाँ', say: 'ahn' }, { v: 'on', mark: 'ोँ', say: 'ohn' }, { v: 'in', mark: 'ेँ', say: 'an' },
] as const
export interface Syllable { v: string; letters: string; dev: string; say: string; word: Row }
export interface SyllableRow { c: string; dev: string; note?: Text; cells: Syllable[] }
/** Consonant | Nepali | English | one word per vowel, in the order of VOWEL_COLS ( - = no common word) */
const GRID = `
b | ब | b | [ba]nane=banana=केरा ; [bé]bé=baby=बच्चा ; [bê]te=silly=मूर्ख ; [be]soin=need=आवश्यकता ; [bi]llet=ticket=टिकट ; [beau]=beautiful=सुन्दर ; [bu]s=bus=बस ; [bou]che=mouth=मुख ; [beu]rre=butter=मक्खन ; [boi]re=to drink=पिउनु ; [ban]que=bank=बैंक ; [bon]jour=hello=नमस्ते ; [bain]=bath=नुहाउने काम
c · qu | क | k | [ca]fé=coffee=कफी ; [Qué]bec=Quebec=क्युबेक ; [que]stion=question=प्रश्न ; [que]=that=कि ; [qui]=who=को ; [co]de=code=कोड ; [cu]lture=culture=संस्कृति ; [cou]teau=knife=चक्कु ; [cœu]r=heart=मुटु ; [quoi]=what=के ; [quan]d=when=कहिले ; [con]tent=happy=खुसी ; [quin]ze=fifteen=पन्ध्र
d | द | d | [da]te=date=मिति ; [dé]jeuner=lunch=दिउँसोको खाना ; [de]tte=debt=ऋण ; [de]main=tomorrow=भोलि ; [di]x=ten=दश ; [do]s=back=ढाड ; [du]r=hard=कडा ; [dou]x=soft=नरम ; [deu]x=two=दुई ; [doi]gt=finger=औँला ; [dan]s=in=भित्र ; [don]c=so=त्यसैले ; jar[din]=garden=बगैँचा
f · ph | फ | f | [fa]cile=easy=सजिलो ; [fé]vrier=February=फेब्रुअरी ; [fê]te=party=उत्सव ; [fe]nêtre=window=झ्याल ; [fi]lle=girl, daughter=केटी, छोरी ; [pho]to=photo=फोटो ; [fu]tur=future=भविष्य ; [fou]r=oven=ओभन ; [feu]=fire=आगो ; [foi]s=time (once, twice)=पटक ; en[fan]t=child=बच्चा ; [fon]d=bottom=पीँध ; [faim]=hunger=भोक
g · gu | ग | g | [ga]re=train station=रेल स्टेसन ; [gué]ri=cured=निको भएको ; [gue]rre=war=युद्ध ; - ; [gui]tare=guitar=गितार ; [gau]che=left=बायाँ ; lé[gu]me=vegetable=तरकारी ; [goû]t=taste=स्वाद ; lon[gueu]r=length=लम्बाइ ; an[goi]sse=anxiety=चिन्ता ; [gan]t=glove=पन्जा ; dra[gon]=dragon=ड्र्यागन ; [gain]=gain=नाफा
j · g(e) | ज | zh | [ja]rdin=garden=बगैँचा ; [gé]nial=great=गजब ; pro[jet]=project=परियोजना ; [je]=I=म ; ma[gi]que=magical=जादुई ; [jau]ne=yellow=पहेँलो ; [ju]pe=skirt=स्कर्ट ; [jou]r=day=दिन ; [jeu]=game=खेल ; [joi]e=joy=खुसी ; [jam]be=leg=खुट्टा ; pi[geon]=pigeon=परेवा ; en[gin]=machine=मेसिन
l | ल | l | [la]c=lake=ताल ; [lé]gume=vegetable=तरकारी ; [lè]vre=lip=ओठ ; [le]çon=lesson=पाठ ; [li]vre=book=किताब ; vé[lo]=bike=साइकल ; [lu]ne=moon=चन्द्रमा ; [lou]p=wolf=ब्वाँसो ; [leu]r=their=उनीहरूको ; [loi]=law=कानुन ; [lan]gue=language, tongue=भाषा, जिब्रो ; [lon]g=long=लामो ; [lin]ge=laundry=धुने लुगा
m | म | m | [ma]dame=madam=महोदया ; [mé]tro=metro=मेट्रो ; [mè]re=mother=आमा ; [me]nu=menu=मेनु ; [mi]di=noon=मध्याह्न ; [mo]t=word=शब्द ; [mu]sique=music=सङ्गीत ; [mou]choir=tissue=रुमाल ; [meu]ble=piece of furniture=फर्निचर ; [moi]s=month=महिना ; [man]ger=to eat=खानु ; [mon]de=world=संसार ; [main]=hand=हात
n | न | n | [na]ture=nature=प्रकृति ; [né]=born=जन्मेको ; [nei]ge=snow=हिउँ ; [ne]veu=nephew=भतिजो ; [ni]veau=level=स्तर ; [no]te=grade, note=अङ्क, टिपोट ; [nu]méro=number=नम्बर ; [nou]s=we=हामी ; [neu]f=nine=नौ ; [noi]r=black=कालो ; mainte[nan]t=now=अहिले ; [non]=no=होइन ; fémi[nin]=feminine=स्त्रीलिङ्ग
p | प | p | [pa]pa=dad=बुबा ; [pé]riode=period=अवधि ; [pè]re=father=बुबा ; [pe]tit=small=सानो ; [pi]scine=swimming pool=पौडी पोखरी ; [peau]=skin=छाला ; [pu]blic=public=सार्वजनिक ; [pou]let=chicken=कुखुरा ; [peu]r=fear=डर ; [poi]re=pear=नास्पाती ; [pen]dant=during=को बेला ; [pon]t=bridge=पुल ; [pain]=bread=रोटी
r | र | r | [ra]dio=radio=रेडियो ; [ré]ponse=answer=उत्तर ; [rê]ve=dream=सपना ; [re]pas=meal=खाना ; [ri]z=rice=चामल, भात ; [ro]be=dress=फ्रक ; [ru]e=street=सडक ; [rou]ge=red=रातो ; heu[reu]x=happy=खुसी ; [roi]=king=राजा ; [ren]dez-vous=appointment=भेट्ने समय ; [ron]d=round=गोलो ; [rein]=kidney=मिर्गौला
s · c(e) · ç | स | s | [sa]lade=salad=सलाद ; [cé]lèbre=famous=प्रसिद्ध ; [sei]ze=sixteen=सोह्र ; [se]maine=week=हप्ता ; [si]x=six=छ ; [seau]=bucket=बाल्टिन ; [su]cre=sugar=चिनी ; [sou]pe=soup=सुप ; [sœu]r=sister=दिदी, बहिनी ; [soi]r=evening=साँझ ; [san]té=health=स्वास्थ्य ; le[çon]=lesson=पाठ ; [cin]q=five=पाँच
t · th | त | t | [ta]ble=table=टेबल ; [thé]=tea=चिया ; [tê]te=head=टाउको ; [te]nir=to hold=समात्नु ; par[ti]r=to leave=जानु, हिँड्नु ; [tô]t=early=चाँडै ; [tu]=you=तिमी ; [tou]t=everything=सबै ; mo[teu]r=engine=इन्जिन ; [toi]=you=तिमी ; [ten]te=tent=पाल ; [ton]=your=तिम्रो ; ma[tin]=morning=बिहान
v | भ | v | [va]che=cow=गाई ; [vé]lo=bike=साइकल ; [ve]rre=glass=गिलास ; [ve]nir=to come=आउनु ; [vi]lle=city=सहर ; [veau]=calf=बाछो ; [vu]e=view=दृश्य ; [vou]s=you=तपाईं ; je [veu]x=I want=म चाहन्छु ; [voi]x=voice=आवाज ; [ven]t=wind=हावा ; ils [von]t=they go=उनीहरू जान्छन् ; [vin]gt=twenty=बीस
z · s | ज | z | vi[sa]=visa=भिसा ; [zé]ro=zero=शून्य ; [zè]bre=zebra=जेब्रा ; - ; cui[si]ne=kitchen=भान्सा ; [zo]ne=zone=क्षेत्र ; me[su]re=measure=नाप ; - ; eau ga[zeu]se=sparkling water=ग्यास भएको पानी ; ra[soi]r=razor=रेजर ; pay[san]=farmer=किसान ; mai[son]=house=घर ; voi[sin]=neighbour=छिमेकी
ch | श | sh | [cha]t=cat=बिरालो ; [ché]ri=darling=प्रिय ; [chai]se=chair=कुर्सी ; [che]min=path=बाटो ; [Chi]ne=China=चीन ; [chau]d=hot=तातो ; para[chu]te=parachute=प्यारासुट ; [chou]=cabbage=बन्दा ; fraî[cheu]r=coolness=शीतलता ; [choi]x=choice=छनोट ; [chan]son=song=गीत ; bou[chon]=cork, traffic jam=बिर्को, जाम ; pro[chain]=next=अर्को
gn | न्य | ny | - ; ga[gner]=to win=जित्नु ; poi[gnet]=wrist=नाडी ; - ; ma[gni]fique=magnificent=भव्य ; a[gneau]=lamb=पाठो ; - ; - ; sei[gneu]r=lord=मालिक ; bai[gnoi]re=bathtub=बाथटब ; ensei[gnan]t=teacher=शिक्षक ; champi[gnon]=mushroom=च्याउ ; -
`
const NOTES: Record<string, Text> = {
  'c · qu': { en: 'Watch the letters: c before a, o, u, but qu before e and i.', np: 'अक्षर हेर्नुहोस्: a, o, u अघि c, तर e र i अघि qu।' },
  'g · gu': { en: 'g before a, o, u, but gu before e and i.', np: 'a, o, u अघि g, तर e र i अघि gu।' },
  'j · g(e)': { en: 'j works before every vowel. g has this sound only before e, i and y.', np: 'j हरेक स्वर अघि आउँछ। g को यो आवाज e, i, y अघि मात्र।' },
  's · c(e) · ç': { en: 'One sound, three letters: s, c before e and i, ç before a, o, u.', np: 'एउटै आवाज, तीन अक्षर: s, e र i अघि c, a, o, u अघि ç।' },
  'z · s': { en: 'Between two vowels, one s says z.', np: 'दुई स्वर बीच एउटा s ले z भन्छ।' },
  v: { en: 'Teeth on the lower lip for v. The Nepali letter is only the nearest one.', np: 'v मा दाँत तल्लो ओठमा। भ नजिकको अक्षर मात्र हो।' },
  r: { en: 'Make r in the throat, not with the tip of the tongue.', np: 'r घाँटीमा बनाउनुहोस्, जिब्रोको टुप्पोले होइन।' },
}
export const SYLLABLES: SyllableRow[] = GRID.trim().split('\n').map((l) => {
  const [c, dev, say, list] = l.split('|').map((x) => x.trim())
  const cells = list.split(';').flatMap((w, i): Syllable[] => {
    if (w.trim() === '-') return []
    const word = w.split('=').map((x) => x.trim()) as Row
    const { v, mark, say: s } = VOWEL_COLS[i]
    return [{ v, letters: word[0].match(/\[(.+?)\]/)![1].toLowerCase(), dev: dev + mark, say: say + s, word }]
  })
  return { c, dev, note: NOTES[c], cells }
})

/* ---------- Two words meet: the question list of the practice ---------- */
/** first | second | right | wrong | wrong | English | Nepali */
export interface JoinQ { a: string; b: string; right: string; wrong: string[]; en: string; np: string; combo: string }
const J = (combo: string, l: string): JoinQ => { const [a, b, right, w1, w2, en, np] = l.split('|').map((x) => x.trim()); return { a, b, right, wrong: [w1, w2], en, np, combo: `joins:${combo}` } }
export const JOIN_QS: JoinQ[] = [
  J("je → j'", "je | aime | j'aime | je aime | je l'aime | I like | मलाई मन पर्छ"),
  J("le / la → l'", "la | école | l'école | la école | le école | the school | विद्यालय"),
  J("le / la → l'", "le | hôpital | l'hôpital | le hôpital | la hôpital | the hospital | अस्पताल"),
  J("ne → n'", "je ne | ai pas | je n'ai pas | je ne ai pas | j'ai ne pas | I don't have | मसँग छैन"),
  J("ce → c'", "ce | est | c'est | ce est | cet est | it is | यो हो"),
  J("de → d'", "un verre de | eau | un verre d'eau | un verre de eau | un verre du eau | a glass of water | एक गिलास पानी"),
  J("que → qu'", "est-ce que | elle vient ? | est-ce qu'elle vient ? | est-ce que elle vient ? | est-ce qui elle vient ? | is she coming? | के उनी आउँदै छिन्?"),
  J("si → s'", "si | il pleut | s'il pleut | si il pleut | sil pleut | if it rains | पानी पर्‍यो भने"),
  J("si → s'", "si | elle vient | si elle vient | s'elle vient | sielle vient | if she comes | उनी आइन् भने"),
  J('à + le → au', 'à | le marché | au marché | à le marché | aux marché | at the market | बजारमा'),
  J('à + le → au', 'à | la gare | à la gare | au gare | aux gare | at the station | स्टेसनमा'),
  J('à + les → aux', 'à | les toilettes | aux toilettes | à les toilettes | au toilettes | in the toilets | शौचालयमा'),
  J('de + le → du', 'près de | le parc | près du parc | près de le parc | près des parc | near the park | पार्क नजिक'),
  J('de + les → des', 'le nom de | les rues | le nom des rues | le nom de les rues | le nom du rues | the names of the streets | सडकका नाम'),
  J('ma → mon', 'ma | adresse | mon adresse | ma adresse | m\'adresse | my address | मेरो ठेगाना'),
  J('ma → mon', 'ma | voiture | ma voiture | mon voiture | m\'voiture | my car | मेरो गाडी'),
  J('ce → cet', 'ce | homme | cet homme | ce homme | cette homme | this man | यो मानिस'),
  J('ce → cet', 'ce | livre | ce livre | cet livre | cette livre | this book | यो किताब'),
  J('beau → bel', 'un nouveau | ami | un nouvel ami | un nouveau ami | une nouvelle ami | a new friend | नयाँ साथी'),
  J('a + il → a-t-il', 'a | elle ? | a-t-elle ? | a-elle ? | a-l-elle ? | does she have? | के उनीसँग छ?'),
]
/** Sentences to read aloud: every kind of combination in one breath */
export const READ_ALOUD: Row[] = [
  ["Il fait beau aujourd'hui.", 'The weather is nice today.', 'आज मौसम राम्रो छ।'],
  ["J'ai deux enfants et un chien.", 'I have two children and a dog.', 'मेरा दुई बच्चा र एउटा कुकुर छ।'],
  ['Ma famille habite à la montagne.', 'My family lives in the mountains.', 'मेरो परिवार पहाडमा बस्छ।'],
  ['Je voudrais un verre d\'eau, s\'il vous plaît.', 'I would like a glass of water, please.', 'मलाई एक गिलास पानी चाहिन्छ, कृपया।'],
  ['Nous mangeons du poisson avec du riz.', 'We eat fish with rice.', 'हामी भातसँग माछा खान्छौँ।'],
  ['La pharmacie est au coin de la rue.', 'The pharmacy is at the corner of the street.', 'औषधि पसल सडकको कुनामा छ।'],
  ['Mon travail commence à neuf heures.', 'My work starts at nine o\'clock.', 'मेरो काम नौ बजे सुरु हुन्छ।'],
  ['Le bureau est loin de la station de métro.', 'The office is far from the metro station.', 'कार्यालय मेट्रो स्टेसनबाट टाढा छ।'],
  ['Mes cousins cherchent un nouvel appartement.', 'My cousins are looking for a new apartment.', 'मेरा दाजुभाइ नयाँ अपार्टमेन्ट खोज्दै छन्।'],
  ['Il y a du soleil, mais il fait froid.', 'It is sunny, but it is cold.', 'घाम छ, तर जाडो छ।'],
]
