// Unit 0.4, lessons 14 "in, im, ain, ein", 15 "un, um", 16 "ien" and 17 "oin". Same format as nasal.ts. Text written for this site.
import { t } from '../levels/types'
import { faces, flips, gaps, hear, lines, next, Q, sign, type NoseLesson } from './noseKit'
import { pat } from './wordbank'

/* ───────── Lesson 14: in, im, ain, ein ───────── */
export const IN: NoseLesson = {
  id: 'in',
  signs: [
    sign('in', 'in', t('in = एँ', 'in = एँ'), [
      pat('in-end', t('in at the end', 'अन्त्यमा in'), t('Smile as for ए with your mouth a little open, and let the air go through your nose: एँ. Never say इन.', 'मुस्काएर ए भन्नुहोस्, मुख अलि खोल्नुहोस्, सास नाकबाट: एँ। इन कहिल्यै नभन्नुहोस्।'), `
le v[in] | the wine | वाइन
la f[in] | the end | अन्त्य
le ma·t[in] | the morning | बिहान
le jar·d[in] | the garden | बगैँचा
le ma·ga·s[in] | the shop | पसल
le che·m[in] | the way, path | बाटो
le voi·s[in] | the neighbour (man) | छिमेकी (पुरुष)
le mé·de·c[in] | the doctor | डाक्टर`),
      pat('in-mid', t('in before a consonant', 'व्यञ्जनअघि in'), t('A consonant follows, so the n only sends the air to your nose.', 'पछाडि व्यञ्जन छ, त्यसैले n ले सास नाकतिर मात्र पठाउँछ।'), `
c[in]q | five | पाँच
v[in]g(t) | twenty | बीस
qu[in]z(e) | fifteen | पन्ध्र
[in]·vi·te(r) | to invite | निम्तो दिनु
l'[in]·fir·mièr(e) | the nurse | नर्स
l'[in]·gé·nieur | the engineer | इन्जिनियर
[in]·té·re·ssan(t) | interesting | रोचक`),
    ]),
    sign('im', 'im', t('im = the same sound', 'im = उही आवाज'), [
      pat('im-bp', t('im before b and p', 'b र p अघि im'), t('Same sound as in. The magnets b and p pull an m again.', 'in कै आवाज। चुम्बक b र p ले फेरि m तान्छन्।'), `
s[im]pl(e) | simple | सरल
[im]·por·tan(t) | important | महत्त्वपूर्ण
[im]·po·ssibl(e) | impossible | असम्भव
le t[im]br(e) | the stamp | हुलाक टिकट
gr[im]·pe(r) | to climb | चढ्नु
l'[im]·pô(t) | the tax | कर`),
    ]),
    sign('ain', 'ain', t('ain, ein = एँ too', 'ain, ein = एँ नै'), [
      pat('ain-word', t('ain, and aim in faim', 'ain, र faim मा aim'), t('Three letters, one sound. Do not say आइन: pain = पेँ.', 'तीन अक्षर, एउटै आवाज। आइन नभन्नुहोस्: pain = पेँ।'), `
le p[ain] | the bread | पाउरोटी
la m[ain] | the hand | हात
le b[ain] | the bath | नुहाइ
le tr[ain] | the train | रेल
de·m[ain] | tomorrow | भोलि
pro·ch[ain] | next | अर्को
la f[aim] | hunger | भोक`),
      pat('ein-word', t('ein', 'ein'), t('Only a few words, but you need plein every day.', 'थोरै शब्द, तर plein दिनहुँ चाहिन्छ।'), `
pl[ein] | full | भरिएको
le fr[ein] | the brake | ब्रेक
la p[ein]·tur(e) | the paint, painting | रङ, चित्र
la c[ein]·tur(e) | the belt | पेटी`),
    ]),
    sign('ym', 'yn, ym', t('y works like i', 'y ले i जस्तै काम गर्छ'), [
      pat('ym-word', t('yn, ym', 'yn, ym'), t('y is the sister of i, so yn and ym say एँ too.', 'y भनेको i की बहिनी हो, त्यसैले yn र ym पनि एँ।'), `
s[ym]·pa | nice, friendly (short form) | मिलनसार (छोटो रूप)
s[ym]·pa·thiqu(e) | nice, friendly | मिलनसार
le s[ym]·bol(e) | the symbol | चिन्ह
le s[yn]·di·ca(t) | the workers' union | मजदुर संगठन`),
    ]),
    sign('x', '✕', t('no nose sound', 'नाके आवाज छैन'), [
      pat('x-in-vowel', t('a vowel comes next', 'पछाडि स्वर'), t('The n or m starts the next syllable or stands before a silent e: say ई or ए, then a real न or म.', 'n वा m ले अर्को खण्ड सुरु गर्छ, वा मौन e अघि आउँछ: ई वा ए, अनि साँचो न वा म।'), `
la cui·si[n](e) | the kitchen | भान्छा
l'u·si[n](e) | the factory | कारखाना
la voi·si[n](e) | the neighbour (woman) | छिमेकी (महिला)
la se·mai[n](e) | the week | हप्ता
la rei[n](e) | the queen | रानी
l'i·[m]ag(e) | the picture | चित्र
fi·[n]ir | to finish | सक्नु
la fa·ri[n](e) | the flour | पिठो`),
      pat('x-in-double', t('mm or nn', 'mm वा nn'), t('Double letter: a clear ई and a real म or न. You need these words for your papers.', 'दुई अक्षर: स्पष्ट ई र साँचो म वा न। कागजपत्रमा यी शब्द चाहिन्छन्।'), `
i·[mm]i·gre(r) | to immigrate | बसाइँ सर्नु
l'i·[mm]eubl(e) | the building | भवन
i·[mm]é·dia·t(e)·men(t) | immediately | तुरुन्तै
i·[nn]o·cen(t) | innocent | निर्दोष`),
    ]),
  ],
  faces: faces(`lait = e = milk = दूध ; lin = in = linen = लिनेन कपडा ; laine = n = wool = ऊन
paix = e = peace = शान्ति ; pain = in = bread = पाउरोटी ; peine = n = sorrow, trouble = दुःख
bon = on = good = राम्रो ; banc = an = bench = बेन्च ; bain = in = bath = नुहाइ
mais = e = but = तर ; main = in = hand = हात
frais = e = fresh, cool = ताजा, चिसो ; frein = in = brake = ब्रेक`),
  next: next(`b | t[im]bre | in | stamp | हुलाक टिकट
p | s[im]ple | in | simple | सरल
t | [in]téressant | in | interesting | रोचक
v | [in]viter | in | to invite | निम्तो दिनु
q | c[in]q | in | five | पाँच
m | i[mm]euble | n | building | भवन
n | i[nn]ocent | n | innocent | निर्दोष
e, a, i, o | cuisi[n]e | n | kitchen | भान्छा
⏹ | mat[in] | in | morning | बिहान`),
  flip: flips('e', `voisin = in = neighbour (man) = छिमेकी (पुरुष) ; voisine = n = neighbour (woman) = छिमेकी (महिला)
cousin = in = cousin (boy) = काकाको छोरा ; cousine = n = cousin (girl) = काकाकी छोरी
plein = in = full = भरिएको ; pleine = n = full (feminine) = भरिएकी
américain = in = American (man) = अमेरिकी (पुरुष) ; américaine = n = American (woman) = अमेरिकी (महिला)
prochain = in = next (le mois) = अर्को ; prochaine = n = next (la semaine) = अर्को (स्त्रीलिङ्ग)
marin = in = sailor = नाविक ; marine = n = navy = नौसेना`),
  hear: hear(`vin ; vent ; vont | wine / wind / (they) go | वाइन / हावा / जान्छन्
bain ; banc ; bon | bath / bench / good | नुहाइ / बेन्च / राम्रो
voisin ; voisine | neighbour (man / woman) | छिमेकी (पुरुष / महिला)
cousin ; cousine | cousin (boy / girl) | काकाको छोरा / छोरी
paix ; pain | peace / bread | शान्ति / पाउरोटी
mais ; main | but / hand | तर / हात
cinq ; cent | five / a hundred | पाँच / सय
plein ; plan | full / plan, map | भरिएको / योजना, नक्सा
lin ; lent ; long | linen / slow / long | लिनेन / ढिलो / लामो`),
  gaps: gaps(`s_ple | im | simple | सरल
_portant | im | important | महत्त्वपूर्ण
le t_bre | im | the stamp | हुलाक टिकट
gr_per | im | to climb | चढ्नु
l'_pôt | im | the tax | कर
_possible | im | impossible | असम्भव
c_q | in | five | पाँच
qu_ze | in | fifteen | पन्ध्र
le mat_ | in | the morning | बिहान
le magas_ | in | the shop | पसल
l'_firmière | in | the nurse | नर्स
_viter | in | to invite | निम्तो दिनु
la sem_e | ain | the week: a real n | हप्ता: साँचो न | ain aim
dem_ | ain | tomorrow | भोलि | ain aim
j'ai f_ | aim | I am hungry | मलाई भोक लाग्यो | ain aim`),
  taps: lines(`Dem[ain] mat[in], je prends le tr[ain]. | Tomorrow morning I take the train. | भोलि बिहान म रेल चढ्छु।
J'ai f[aim], je mange du p[ain]. | I am hungry, I am eating bread. | मलाई भोक लाग्यो, म पाउरोटी खाँदै छु।
Mon vois[in] a v[ing]t-c[in]q ans. | My neighbour is twenty-five. | मेरो छिमेकी पच्चीस वर्षको छ।
Ma voisine arrive à l'usine le mat[in]. | My neighbour gets to the factory in the morning. | मेरी छिमेकी बिहान कारखाना पुग्छिन्।
Le médec[in] est très s[ym]pathique. | The doctor is very nice. | डाक्टर एकदम मिलनसार हुनुहुन्छ।
La cuisine est petite mais le jard[in] est grand. | The kitchen is small but the garden is big. | भान्छा सानो छ तर बगैँचा ठूलो छ।
C'est s[im]ple et [im]portant. | It is simple and important. | यो सरल र महत्त्वपूर्ण छ।
Le magas[in] est ple[in] ce mat[in]. | The shop is full this morning. | आज बिहान पसल भरिएको छ।`),
  read: lines(`J'ai rendez-vous chez le médec[in] dem[ain] mat[in]. | I see the doctor tomorrow morning. | भोलि बिहान मेरो डाक्टरसँग भेट छ।
Le proch[ain] tr[ain] est à c[in]q heures. | The next train is at five. | अर्को रेल पाँच बजे छ।
Mon vois[in] a un grand jard[in]. | My neighbour has a big garden. | मेरो छिमेकीको ठूलो बगैँचा छ।
Le p[ain] du magas[in] est s[im]ple et bon. | The bread from the shop is simple and good. | पसलको पाउरोटी सादा र मिठो छ।
L'[in]firmière est très s[ym]pathique. | The nurse is very nice. | नर्स एकदम मिलनसार हुनुहुन्छ।
La semaine prochaine, c'est [im]possible. | Next week is impossible. | अर्को हप्ता असम्भव छ।`),
  story: lines(`Ce mat[in], j'ai f[aim]. | This morning I am hungry. | आज बिहान मलाई भोक लाग्यो।
Je vais au magas[in] avec mon vois[in]. | I go to the shop with my neighbour. | म छिमेकीसँग पसल जान्छु।
J'achète du p[ain] et v[ing]t t[im]bres. | I buy bread and twenty stamps. | म पाउरोटी र बीस वटा हुलाक टिकट किन्छु।
Le proch[ain] tr[ain] est à qu[in]ze heures. | The next train is at 3 p.m. | अर्को रेल दिउँसो तीन बजे छ।
Dem[ain], c'est la f[in] de la semaine ! | Tomorrow is the end of the week! | भोलि हप्ताको अन्त्य!`),
  quiz: [
    ...Q('nose', `How do you say « vin »? | « vin » कसरी भन्ने? | भेँ, with a smile | भिन, with a real n | भाँ, mouth wide open | in = एँ. You smile, and the air goes through your nose. | in = एँ। मुस्काउनुहोस्, सास नाकबाट।`),
    ...Q('read', `Which spellings make the sound एँ? | कुन हिज्जेले एँ आवाज दिन्छन्? | in, im, ain, ein | an, am, en, em | on, om | Many spellings, one sound. yn and ym too. | धेरै हिज्जे, एउटै आवाज। yn र ym पनि।`),
    ...Q('spell', `Why does « timbre » have an m? | « timbre » मा m किन? | b comes next | it is masculine | it ends in e | b and p pull an m. | b र p ले m तान्छन्।`),
    ...Q('nose', `In which word do you hear a real n? | कुन शब्दमा साँचो न सुनिन्छ? | semaine | demain | main | An e comes after the n: सुमेन. | n पछि e छ: सुमेन।`),
    ...Q('ear', `You hear भेँ. Which word is it? | भेँ सुनियो। कुन शब्द? | vin | vent | vont | Smile = vin. vent = भाँ, vont = भोँ. | मुस्कान = vin। vent = भाँ, vont = भोँ।
You hear भ्वाजीन, with a real n. Who is it? | भ्वाजीन सुनियो, साँचो न सहित। को हो? | a woman | a man | you cannot know | voisin = a man, voisine = a woman. The n tells you. | voisin = पुरुष, voisine = महिला। n ले भन्छ।`),
    ...Q('read', `How do you say « j'ai faim »? | « j'ai faim » कसरी? | जे फेँ | जे फाइम | जे फाँ | aim = एँ in faim. The m is not spoken. | faim मा aim = एँ। m बोलिँदैन।`),
    ...Q('spell', `« l'_firmière » (the nurse). Which letters? | « l'_firmière » (नर्स)। कुन अक्षर? | in | im | ain | f is not b or p: write in. | f भनेको b वा p होइन: in।`),
    ...Q('nose', `Why is there no nose sound in « immeuble »? | « immeuble » मा नाके आवाज किन छैन? | the m is double | b comes later | it is long | mm: a clear ई and a real म. | mm: स्पष्ट ई र साँचो म।`),
    ...Q('ear', `« cinq » and « cent »: what is different? | « cinq » र « cent »: के फरक? | cinq smiles, cent is open | nothing | cent has a real n | सेँक is five. साँ is a hundred. Listen well to prices! | सेँक = पाँच। साँ = सय। मूल्यमा ध्यान दिनुहोस्!`),
  ],
}

/* ───────── Lesson 15: un, um ───────── */
export const UN: NoseLesson = {
  id: 'un',
  signs: [
    sign('un', 'un', t('un = अँ', 'un = अँ'), [
      pat('un-word', t('un in a word', 'शब्दमा un'), t('Say अ with loose, slightly round lips, and let the air go through your nose: अँ.', 'ओठ खुकुलो र अलि गोलो पारेर अ भन्नुहोस्, सास नाकबाट: अँ।'), `
[un] | a, one (masculine) | एक (पुलिङ्ग)
l[un]·di | Monday | सोमबार
br[un] | brown | खैरो
cha·c[un] | each one | हरेक
au·c[un] | none, not any | कुनै पनि छैन
quel·qu'[un] | someone | कोही
co·mm[un] | shared, common | साझा
em·pr[un]·te(r) | to borrow | सापट लिनु
à j[eun] | without eating (blood test) | खाली पेट (रगत जाँच)`),
      pat('un-before', t('un before a noun', 'नामअघि un'), t('Before a consonant: only अँ. Before a vowel: अँ and a linking n, un‿ami = अँ नामी.', 'व्यञ्जनअघि: अँ मात्र। स्वरअघि: अँ र जोड्ने न, un‿ami = अँ नामी।'), `
[un] sac | a bag | एउटा झोला
[un] ca·fé | a coffee | एउटा कफी
[un] bus | a bus | एउटा बस
[un]‿a·mi | a friend | एउटा साथी
[un]‿hô·pi·tal | a hospital | एउटा अस्पताल`),
    ]),
    sign('um', 'um', t('um = the same sound', 'um = उही आवाज'), [
      pat('um-word', t('um: two words', 'um: दुई शब्द'), t('Before b, un becomes um. And parfum ends in the nose sound.', 'b अघि un को um हुन्छ। र parfum नाके आवाजमा सकिन्छ।'), `
le par·f[um] | the perfume, flavour | अत्तर, स्वाद
h[um]bl(e) | humble | विनम्र`),
    ]),
    sign('x', '✕', t('no nose sound', 'नाके आवाज छैन'), [
      pat('x-une', t('une and its family', 'une र यसको परिवार'), t('An e after the n switches the nose off: kiss lips यु, then a real न.', 'n पछि e आए नाक बन्द: चुम्बनको ओठले यु, अनि साँचो न।'), `
u[n](e) | a, one (feminine) | एक (स्त्रीलिङ्ग)
la lu[n](e) | the moon | चन्द्रमा
bru[n](e) | brown (feminine) | खैरी
cha·cu[n](e) | each one (feminine) | हरेक (स्त्रीलिङ्ग)
au·cu[n](e) | none (feminine) | कुनै पनि छैन (स्त्रीलिङ्ग)
jau[n](e) | yellow | पहेँलो`),
      pat('x-un-vowel', t('a vowel comes next', 'पछाडि स्वर'), t('The n or m starts the next syllable.', 'n वा m ले अर्को खण्ड सुरु गर्छ।'), `
le nu·[m]é·ro | the number | नम्बर
l'u·[n]i·ver·si·té | the university | विश्वविद्यालय
fu·[m]e(r) | to smoke | चुरोट पिउनु`),
      pat('x-um', t('um that says ओम', 'ओम भन्ने um'), t('Words from Latin end in a full ओम: album, maximum. No nose.', 'ल्याटिनबाट आएका शब्द पूरा ओम मा सकिन्छन्: album, maximum। नाक छैन।'), `
l'al·bu[m] | the album | एल्बम
le ma·xi·mu[m] | the maximum | बढीमा
le mi·ni·mu[m] | the minimum | कम्तीमा
le fo·ru[m] | the forum | मञ्च`),
    ]),
  ],
  faces: faces(`un = un = a, one (masculine) = एक (पुलिङ्ग) ; une = n = a, one (feminine) = एक (स्त्रीलिङ्ग)
brun = un = brown = खैरो ; brin = in = a small piece = सानो टुक्रा
un = un = one = एक ; an = an = year = वर्ष ; on = on = we = हामी
commun = un = shared = साझा ; comme = n = like, as = जस्तै`),
  flip: flips('e', `un = un = a (masculine) = एक (पुलिङ्ग) ; une = n = a (feminine) = एक (स्त्रीलिङ्ग)
brun = un = brown = खैरो ; brune = n = brown (feminine) = खैरी
chacun = un = each one = हरेक ; chacune = n = each one (feminine) = हरेक (स्त्रीलिङ्ग)
aucun = un = none = कुनै छैन ; aucune = n = none (feminine) = कुनै छैन (स्त्रीलिङ्ग)
commun = un = shared = साझा ; commune = n = shared (feminine) = साझा (स्त्रीलिङ्ग)`),
  hear: hear(`un ; une | a (masculine / feminine) | एक (पुलिङ्ग / स्त्रीलिङ्ग)
brun ; brune | brown (masculine / feminine) | खैरो / खैरी
chacun ; chacune | each one (masculine / feminine) | हरेक
aucun ; aucune | none (masculine / feminine) | कुनै छैन
un ; an ; on | one / year / we | एक / वर्ष / हामी
un ami ; une amie | a friend (man / woman) | साथी (पुरुष / महिला)
un élève ; une élève | a pupil (boy / girl) | विद्यार्थी (छात्र / छात्रा)`),
  gaps: gaps(`l_di | un | Monday | सोमबार | un une um
_ café | un | a coffee (le café) | एउटा कफी (le café) | un une um
_ maison | une | a house (la maison) | एउटा घर (la maison) | un une um
un sac br_ | un | a brown bag | खैरो झोला | un une um
une robe br_ | une | a brown dress | खैरो लुगा | un une um
le parf_ | um | the perfume | अत्तर | un une um
empr_ter | un | to borrow | सापट लिनु | un une um
h_ble | um | humble | विनम्र | un une um
auc_ problème | un | no problem at all (le problème) | कुनै समस्या छैन (le problème) | un une um
auc_ idée | une | no idea (une idée) | थाहै छैन (une idée) | un une um`),
  taps: lines(`L[un]di, j'ai [un] rendez-vous. | On Monday I have an appointment. | सोमबार मेरो भेट्ने समय छ।
Quelqu'[un] a [un] sac br[un]. | Someone has a brown bag. | कोहीसँग खैरो झोला छ।
Il y a [un] bus et une voiture. | There is a bus and a car. | एउटा बस र एउटा कार छ।
Je n'ai auc[un] problème et aucune question. | I have no problem and no question. | मलाई कुनै समस्या छैन र कुनै प्रश्न छैन।
Venez à j[eun] l[un]di matin. | Come without eating on Monday morning. | सोमबार बिहान खाली पेट आउनुहोस्।
Chac[un] prend [un] café. | Each one has a coffee. | हरेकले एउटा कफी लिन्छ।`),
  read: lines(`Je voudrais [un] café, s'il vous plaît. | I would like a coffee, please. | मलाई एउटा कफी दिनुहोस्।
L[un]di, je prends [un] bus à huit heures. | On Monday I take a bus at eight. | सोमबार म आठ बजे बस चढ्छु।
Quelqu'[un] cherche [un] sac br[un]. | Someone is looking for a brown bag. | कोही खैरो झोला खोज्दै छ।
Vous devez être à j[eun]. | You must not eat before (the test). | तपाईं खाली पेट हुनुपर्छ।
J'ai [un] ami et une amie à Laval. | I have two friends in Laval, a man and a woman. | लाभालमा मेरा दुई साथी छन्, एक पुरुष र एक महिला।`),
  story: lines(`L[un]di, j'ai [un] rendez-vous à la clinique. | On Monday I have an appointment at the clinic. | सोमबार क्लिनिकमा मेरो भेट्ने समय छ।
Je dois être à j[eun]. | I must not eat before. | म खाली पेट हुनुपर्छ।
Quelqu'[un] oublie [un] sac br[un]. | Someone forgets a brown bag. | कोही खैरो झोला बिर्सन्छ।
Auc[un] problème : une infirmière appelle. | No problem: a nurse calls. | कुनै समस्या छैन: एक नर्सले बोलाउँछिन्।
Après, je prends [un] café avec [un] ami ! | Then I have a coffee with a friend! | त्यसपछि साथीसँग कफी खान्छु!`),
  quiz: [
    ...Q('nose', `How do you say « un »? | « un » कसरी? | अँ, through the nose | उन | यून | u and n are not spoken one by one. Together they say अँ. | u र n छुट्टाछुट्टै बोलिँदैनन्। सँगै अँ।`),
    ...Q('ear', `You hear यून with a real n. Which word is it? | साँचो न सहित « यून » सुनियो। कुन शब्द? | une | un | on | une: kiss lips and a real n. | une: चुम्बनको ओठ र साँचो न।`),
    ...Q('read', `« un ami » sounds like… | « un ami » कस्तो सुनिन्छ? | अँ नामी | अँ आमी | युन आमी | Nose sound, then a linking n before the vowel. | नाके आवाज, अनि स्वरअघि जोड्ने न।`),
    ...Q('nose', `Which word has a real m at the end? | कुन शब्दको अन्त्यमा साँचो म छ? | album | parfum | brun | album = आल्बोम. parfum = पार्फँ. | album = आल्बोम। parfum = पार्फँ।`),
    ...Q('spell', `« __ maison ». Which word fits? | « __ maison »। कुन शब्द? | une | un | um | la maison is feminine: une. | la maison स्त्रीलिङ्ग: une।
Which day is it: « l_di »? | कुन बार: « l_di »? | un | um | in | lundi. d comes next, so n. | lundi। पछाडि d, त्यसैले n।`),
    ...Q('ear', `« un an » means… | « un an » को अर्थ… | one year | one donkey | someone | अँ, then a linking n, then आँ. | अँ, जोड्ने न, अनि आँ।`),
    ...Q('read', `The clinic says: « Venez à jeun ». What must you do? | क्लिनिकले « Venez à jeun » भन्यो। के गर्ने? | come without eating | come on Monday | come early | à jeun = with an empty stomach. The eun says अँ. | à jeun = खाली पेट। eun = अँ।`),
    ...Q('nose', `What do your lips do for « un »? | « un » मा ओठ कस्तो? | loose and a little round | a big smile | wide open | Between the smile of in and the circle of on. | in को मुस्कान र on को गोलोको बीचमा।`),
    ...Q('ear', `In France, many people say « brun » like « brin ». In Canada… | फ्रान्समा धेरैले « brun » लाई « brin » जस्तै भन्छन्। क्यानडामा… | most people keep two sounds | it is the same | nobody says brun | Learn अँ: it is clear everywhere. | अँ सिक्नुहोस्: जहाँ पनि स्पष्ट हुन्छ।`),
  ],
}

/* ───────── Lesson 16: ien ───────── */
export const IEN: NoseLesson = {
  id: 'ien',
  signs: [
    sign('ien', 'ien', t('ien = येँ', 'ien = येँ'), [
      pat('ien-small', t('words for every day', 'दिनहुँका शब्द'), t('A quick य, then एँ: bien = ब्येँ. It is one beat, not बि-एन.', 'छिटो य, अनि एँ: bien = ब्येँ। एकै झट्कामा, बि-एन होइन।'), `
b[ien] | well, good | राम्ररी
r[ien] | nothing | केही होइन
le ch[ien] | the dog | कुकुर
com·b[ien] | how much | कति
b[ien]·tô(t) | soon | चाँडै
le l[ien] | the link | लिङ्क, सम्बन्ध
b[ien]·ve·nu(e) | welcome | स्वागत`),
      pat('ien-who', t('nationality and job', 'नागरिकता र पेसा'), t('Many people words end in -ien. The woman ends in -ienne, with a real n.', 'मानिस जनाउने धेरै शब्द -ien मा सकिन्छन्। महिलाको -ienne, साँचो न।'), `
ca·na·d[ien] | Canadian (man) | क्यानडाली (पुरुष)
in·d[ien] | Indian (man) | भारतीय (पुरुष)
i·ta·l[ien] | Italian (man) | इटालियन (पुरुष)
an·c[ien] | old, former | पुरानो
le phar·ma·c[ien] | the pharmacist (man) | फार्मासिस्ट (पुरुष)
l'é·lec·tri·c[ien] | the electrician | बिजुली मिस्त्री
le tech·ni·c[ien] | the technician | प्राविधिक`),
      pat('ien-verb', t('verbs: viens, vient, tient', 'क्रिया: viens, vient, tient'), t('With je, tu, il and elle: येँ. The s and t are silent.', 'je, tu, il, elle सँग: येँ। s र t मौन।'), `
je v[ien](s) | I come | म आउँछु
il v[ien](t) | he comes | ऊ आउँछ
elle re·v[ien](t) | she comes back | उनी फर्कन्छिन्
il t[ien](t) | he holds | ऊ समात्छ
ça con·v[ien](t) | that suits | त्यो ठिक छ`),
    ]),
    sign('yen', 'yen, éen', t('two more spellings', 'अरू दुई हिज्जे'), [
      pat('yen-word', t('-yen and -éen', '-yen र -éen'), t('Same ending एँ. You will need citoyen when you become a citizen.', 'उही अन्त्य एँ। नागरिक बन्दा citoyen चाहिन्छ।'), `
le ci·toy[en] | the citizen | नागरिक
moy[en] | average, medium | मध्यम
eu·ro·pé[en] | European | युरोपेली`),
    ]),
    sign('x', '✕', t('not this sound', 'यो आवाज होइन'), [
      pat('x-ienne', t('-ienne: a real n', '-ienne: साँचो न'), t('Double n and e: say येन. This is how you hear that it is a woman.', 'दुई n र e: येन भन्नुहोस्। महिला हो भन्ने यसैले थाहा हुन्छ।'), `
la chi·e[nn](e) | the dog (female) | कुकुर्नी
ca·na·di·e[nn](e) | Canadian (woman) | क्यानडाली (महिला)
in·di·e[nn](e) | Indian (woman) | भारतीय (महिला)
an·ci·e[nn](e) | old (feminine) | पुरानी
la phar·ma·ci·e[nn](e) | the pharmacist (woman) | फार्मासिस्ट (महिला)`),
      pat('x-viennent', t('they: viennent, tiennent', 'उनीहरू: viennent, tiennent'), t('il vient = one person. ils viennent = many, with a real n. The rest sounds the same.', 'il vient = एक जना। ils viennent = धेरै, साँचो न। बाँकी उस्तै सुनिन्छ।'), `
il(s) vi·e[nn](ent) | they come | उनीहरू आउँछन्
il(s) ti·e[nn](ent) | they hold | उनीहरू समात्छन्
ell(es) re·vi·e[nn](ent) | they come back | उनीहरू फर्कन्छन्`),
      pat('ient-noun', t('client, patient: याँ', 'client, patient: याँ'), t('In nouns with -ient and -ience, en keeps its आँ: patient = पास्याँ.', '-ient र -ience का नाममा en = आँ नै: patient = पास्याँ।'), `
le cli·[en](t) | the customer | ग्राहक
le pa·ti[en](t) | the patient | बिरामी
la sci[en]c(e) | science | विज्ञान`),
    ]),
  ],
  faces: faces(`chien = in = dog = कुकुर ; chienne = n = female dog = कुकुर्नी
il vient = in = he comes = ऊ आउँछ ; ils viennent = n = they come = उनीहरू आउँछन्
canadien = in = Canadian (man) = क्यानडाली (पुरुष) ; canadienne = n = Canadian (woman) = क्यानडाली (महिला)
patient = an = patient = बिरामी ; ancien = in = old, former = पुरानो`),
  flip: flips('ne', `canadien = in = Canadian (man) = क्यानडाली (पुरुष) ; canadienne = n = Canadian (woman) = क्यानडाली (महिला)
chien = in = dog = कुकुर ; chienne = n = female dog = कुकुर्नी
indien = in = Indian (man) = भारतीय (पुरुष) ; indienne = n = Indian (woman) = भारतीय (महिला)
ancien = in = old = पुरानो ; ancienne = n = old (feminine) = पुरानी
pharmacien = in = pharmacist (man) = फार्मासिस्ट (पुरुष) ; pharmacienne = n = pharmacist (woman) = फार्मासिस्ट (महिला)
citoyen = in = citizen (man) = नागरिक (पुरुष) ; citoyenne = n = citizen (woman) = नागरिक (महिला)`),
  hear: hear(`canadien ; canadienne | Canadian (man / woman) | क्यानडाली (पुरुष / महिला)
il vient ; ils viennent | he comes / they come | ऊ आउँछ / उनीहरू आउँछन्
il tient ; ils tiennent | he holds / they hold | ऊ समात्छ / उनीहरू समात्छन्
chien ; chienne | dog / female dog | कुकुर / कुकुर्नी
indien ; indienne | Indian (man / woman) | भारतीय (पुरुष / महिला)
ancien ; ancienne | old (masculine / feminine) | पुरानो / पुरानी
bien ; bon | well / good | राम्ररी / राम्रो
rien ; rond | nothing / round | केही होइन / गोलो`),
  gaps: gaps(`b_venue | ien | welcome | स्वागत | ien ienne ient
le ch_ | ien | the dog | कुकुर | ien ienne ient
il est canad_ | ien | he is Canadian | ऊ क्यानडाली हो | ien ienne ient
elle est canad_ | ienne | she is Canadian | उनी क्यानडाली हुन् | ien ienne ient
elle est pharmac_ | ienne | she is a pharmacist | उनी फार्मासिस्ट हुन् | ien ienne ient
une anc_ maison | ienne | an old house (la maison) | पुरानो घर (la maison) | ien ienne ient
le bus v_ | ient | the bus is coming (il) | बस आउँदै छ (il) | ien ienne ient
elle rev_ demain | ient | she comes back tomorrow | उनी भोलि फर्कन्छिन् | ien ienne ient
je n'ai r_ | ien | I have nothing | मसँग केही छैन | ien ienne ient
ça conv_ | ient | that suits (me) | त्यो ठिक छ | ien ienne ient`),
  taps: lines(`Mon ch[ien] va b[ien]. | My dog is well. | मेरो कुकुर सन्चै छ।
Il v[ien]t mais elles viennent demain. | He is coming, but they are coming tomorrow. | ऊ आउँछ तर उनीहरू भोलि आउँछन्।
Comb[ien] coûte ce l[ien] ? R[ien] ! | How much is this link? Nothing! | यो लिङ्कको कति? केही पर्दैन!
B[ien]venue ! Je rev[ien]s b[ien]tôt. | Welcome! I will be back soon. | स्वागत छ! म चाँडै फर्कन्छु।
Le pharmac[ien] est ital[ien]. | The pharmacist is Italian. | फार्मासिस्ट इटालियन हुन्।
La pharmacienne aide un anc[ien] client. | The pharmacist helps a former customer. | फार्मासिस्टले पुरानो ग्राहकलाई मद्दत गर्छिन्।`),
  read: lines(`Je v[ien]s du Népal et je vais b[ien]. | I come from Nepal and I am well. | म नेपालबाट आएको हुँ र सन्चै छु।
C'est comb[ien] pour le ch[ien] ? | How much is it for the dog? | कुकुरको कति हो?
Mon voisin est canad[ien], sa femme est canadienne. | My neighbour is Canadian, and so is his wife. | मेरो छिमेकी क्यानडाली हो, उसकी श्रीमती पनि।
Le technic[ien] rev[ien]t b[ien]tôt. | The technician comes back soon. | प्राविधिक चाँडै फर्कन्छ।
Je ne comprends r[ien] ! | I understand nothing! | म केही बुझ्दिनँ!`),
  story: lines(`B[ien]venue à la pharmacie ! | Welcome to the pharmacy! | फार्मेसीमा स्वागत छ!
Le pharmac[ien] v[ien]t du Maroc. | The pharmacist comes from Morocco. | फार्मासिस्ट मोरोक्कोबाट आउनुभएको हो।
« Comb[ien] ? » demande un anc[ien] client. | "How much?" asks a former customer. | "कति?" एक पुराना ग्राहक सोध्छन्।
« R[ien] aujourd'hui, c'est gratuit. » | "Nothing today, it is free." | "आज केही पर्दैन, सित्तैमा छ।"
Le ch[ien] attend dehors. Tout va b[ien] ! | The dog waits outside. All is well! | कुकुर बाहिर पर्खन्छ। सबै ठिक छ!`),
  quiz: [
    ...Q('nose', `How do you say « bien »? | « bien » कसरी? | ब्येँ | बिएन | ब्याँ | A quick य, then एँ. The n is not spoken. | छिटो य, अनि एँ। n बोलिँदैन।`),
    ...Q('ear', `You hear कानाद्येन, with a real n. Who is it? | कानाद्येन सुनियो, साँचो न सहित। को हो? | a woman | a man | a group of men | canadien = a man, canadienne = a woman. | canadien = पुरुष, canadienne = महिला।
« ils viennent »: how do you know it is many people? | « ils viennent »: धेरै जना हुन् भनेर कसरी थाहा? | you hear a real n | you hear -ent | you hear the s | il vient = भ्येँ, ils viennent = भ्येन. The -ent is silent. | il vient = भ्येँ, ils viennent = भ्येन। -ent मौन।`),
    ...Q('read', `How do you say « patient »? | « patient » कसरी? | पास्याँ | पास्येँ | पाटिएन्ट | In nouns with -ient, en says आँ, and ti says स्य. | -ient का नाममा en = आँ, ti = स्य।
How do you say « citoyen »? | « citoyen » कसरी? | सीत्वायेँ | सीतोयाँ | सीतोयेन | -yen = येँ. | -yen = येँ।`),
    ...Q('spell', `Elle est canad___. | उनी क्यानडाली हुन्: Elle est canad___. | ienne | ien | ient | A woman: double n and e. | महिला: दुई n र e।
Le bus v___. | बस आउँदै छ: Le bus v___. | ient | ien | ienne | il vient: the t is written, but silent. | il vient: t लेखिन्छ, तर मौन।`),
    ...Q('nose', `Which one has a real n at the end? | कुनको अन्त्यमा साँचो न छ? | ils tiennent | il tient | rien | Double n, then a silent -ent. | दुई n, अनि मौन -ent।`),
    ...Q('ear', `You hear र्येँ. What does it mean? | र्येँ सुनियो। अर्थ? | nothing | round | king | rien = nothing. rond = रोँ, round. | rien = केही होइन। rond = रोँ, गोलो।`),
    ...Q('read', `« Je viens du Népal ». What is silent? | « Je viens du Népal »। के मौन छ? | the s of viens | the v | the l of Népal | जु भ्येँ: the s is only written. | जु भ्येँ: s लेखिन्छ मात्र।`),
    ...Q('spell', `The woman of « pharmacien » is… | « pharmacien » को स्त्रीलिङ्ग… | pharmacienne | pharmaciene | pharmacien | Double the n and add e. | n दोहोरो पारेर e थप्नुहोस्।`),
  ],
}

/* ───────── Lesson 17: oin ───────── */
export const OIN: NoseLesson = {
  id: 'oin',
  signs: [
    sign('oin', 'oin', t('oin = वेँ', 'oin = वेँ'), [
      pat('oin-end', t('oin in a word', 'शब्दमा oin'), t('Start with round lips for व, then smile through your nose: loin = ल्वेँ.', 'गोलो ओठले व सुरु गर्नुहोस्, अनि मुस्काएर नाकबाट: loin = ल्वेँ।'), `
l[oin] | far | टाढा
le c[oin] | the corner | कुनो
le be·s[oin] | the need | आवश्यकता
le s[oin] | the care | हेरचाह
le té·m[oin] | the witness | साक्षी
m[oin](s) | less | कम
le p[oin](t) | the point, full stop | बिन्दु`),
      pat('oin-use', t('ready-made groups', 'तयारी समूह'), t('Learn them whole. You will hear them at the clinic, in the street and in the TEF.', 'पूरै सिक्नुहोस्। क्लिनिक, सडक र TEF मा सुनिन्छन्।'), `
au m[oin](s) | at least | कम्तीमा
m[oin](s) cher | cheaper | सस्तो
j'ai be·s[oin] de | I need | मलाई चाहिन्छ
au c[oin] de la ru(e) | at the corner of the street | सडकको कुनामा
le ron(d)-p[oin](t) | the roundabout | गोलचक्कर
les s[oin](s) | the medical care | उपचार`),
      pat('oin-verb', t('joindre and its family', 'joindre र यसको परिवार'), t('joindre = to reach someone. You see it in every work email.', 'joindre = सम्पर्क गर्नु। कामको हरेक इमेलमा देखिन्छ।'), `
j[oin]dr(e) | to reach, to attach | सम्पर्क गर्नु, जोड्नु
re·j[oin]dr(e) | to meet up with, to join | भेट्न जानु, जोडिनु
la p[oin]t(e) | the tip | टुप्पो`),
    ]),
    sign('x', '✕', t('not this sound', 'यो आवाज होइन'), [
      pat('oi-word', t('oi without n: वा', 'n बिनाको oi: वा'), t('No n, no nose: moi = म्वा. With n: moins = म्वेँ.', 'n छैन, नाक छैन: moi = म्वा। n सहित: moins = म्वेँ।'), `
m[oi] | me | म, मलाई
la l[oi] | the law | कानुन
tr[oi](s) | three | तीन
le s[oi]r | the evening | साँझ
la v[oi](x) | the voice | आवाज`),
      pat('x-oine', t('oine: a real n', 'oine: साँचो न'), t('An e after the n: वान, with a real न.', 'n पछि e: वान, साँचो न।'), `
l'a·voi[n](e) | the oats | जई
le pa·tri·moi[n](e) | the heritage | सम्पदा
le moi[n](e) | the monk | भिक्षु
la pi·voi[n](e) | the peony (flower) | पियोनी फूल
An·toi[n](e) | Antoine (a man's name) | Antoine (पुरुषको नाम)`),
    ]),
  ],
  faces: faces(`moi = a = me = म, मलाई ; moins = in = less = कम ; moine = n = monk = भिक्षु
loi = a = law = कानुन ; loin = in = far = टाढा
soi = a = oneself = आफू ; soin = in = care = हेरचाह
quoi = a = what = के ; coin = in = corner = कुनो`),
  flip: flips('n', `loi = a = law = कानुन ; loin = in = far = टाढा
soi = a = oneself = आफू ; soin = in = care = हेरचाह
moi = a = me = म, मलाई ; moins = in = less = कम
foi = a = faith = विश्वास ; foin = in = hay = पराल`),
  hear: hear(`loi ; loin | law / far | कानुन / टाढा
moi ; moins | me / less | मलाई / कम
soi ; soin | oneself / care | आफू / हेरचाह
quoi ; coin | what / corner | के / कुनो
moins ; moine | less / monk | कम / भिक्षु
loin ; lin | far / linen | टाढा / लिनेन
point ; pain | point / bread | बिन्दु / पाउरोटी
coin ; quand | corner / when | कुनो / कहिले`),
  gaps: gaps(`c'est l_ d'ici | oin | it is far from here | यहाँबाट टाढा छ | oi oin oine
la l_ | oi | the law | कानुन | oi oin oine
j'ai bes_ d'aide | oin | I need help | मलाई मद्दत चाहिन्छ | oi oin oine
au c_ de la rue | oin | at the corner of the street | सडकको कुनामा | oi oin oine
tr_s heures | oi | three o'clock | तीन बजे | oi oin oine
m_s cher | oin | cheaper | सस्तो | oi oin oine
avec m_ | oi | with me | मसँग | oi oin oine
le patrim_ | oine | the heritage | सम्पदा | oi oin oine
de l'av_ | oine | oats | जई | oi oin oine
je vais vous rej_dre | oin | I am going to join you | म तपाईंलाई भेट्न आउँछु | oi oin oine`),
  taps: lines(`La banque est l[oin], au c[oin] de la rue. | The bank is far, at the corner of the street. | बैंक टाढा, सडकको कुनामा छ।
J'ai bes[oin] de toi, c'est m[oin]s difficile à deux. | I need you, it is less hard with two. | मलाई तिमी चाहिन्छ, दुई जनाले कम गाह्रो हुन्छ।
Au m[oin]s trois personnes attendent. | At least three people are waiting. | कम्तीमा तीन जना पर्खिरहेका छन्।
Le rond-p[oin]t n'est pas l[oin]. | The roundabout is not far. | गोलचक्कर टाढा छैन।
Tu peux me rej[oin]dre ce soir ? | Can you meet me this evening? | आज साँझ मलाई भेट्न सक्छौ?
Antoine a bes[oin] de s[oin]s. | Antoine needs medical care. | Antoine लाई उपचार चाहिन्छ।`),
  read: lines(`J'ai bes[oin] d'un médecin. | I need a doctor. | मलाई डाक्टर चाहिन्छ।
C'est l[oin] ? Non, c'est au c[oin] de la rue. | Is it far? No, it is at the corner. | टाढा छ? होइन, सडकको कुनामै छ।
Le bus est m[oin]s cher que le taxi. | The bus is cheaper than the taxi. | बस ट्याक्सीभन्दा सस्तो छ।
Il faut au m[oin]s trois photos. | You need at least three photos. | कम्तीमा तीन फोटो चाहिन्छ।
Je vous rej[oin]s à trois heures. | I will join you at three. | म तीन बजे तपाईंलाई भेट्छु।`),
  story: lines(`J'ai bes[oin] de s[oin]s pour ma main. | I need care for my hand. | मेरो हातको उपचार चाहिन्छ।
La clinique est l[oin] ? Non, au c[oin] ! | Is the clinic far? No, at the corner! | क्लिनिक टाढा छ? होइन, कुनामै!
Après le rond-p[oin]t, tournez à gauche. | After the roundabout, turn left. | गोलचक्करपछि बायाँ मोड्नुहोस्।
J'attends au m[oin]s trois heures. | I wait at least three hours. | म कम्तीमा तीन घण्टा पर्खन्छु।
Un ami vient me rej[oin]dre. Merci ! | A friend comes to join me. Thank you! | एक साथी मलाई भेट्न आउँछ। धन्यवाद!`),
  quiz: [
    ...Q('nose', `How do you say « loin »? | « loin » कसरी? | ल्वेँ | लोइन | ल्वाँ | A quick व, then the smile sound एँ. | छिटो व, अनि मुस्कानको एँ।`),
    ...Q('ear', `You hear म्वा. Which word is it? | म्वा सुनियो। कुन शब्द? | moi | moins | moine | No nose sound, no n: moi. | नाके आवाज छैन, न छैन: moi।
You hear « म्वेँ शेर ». What is it? | « म्वेँ शेर » सुनियो। के हो? | cheaper | my dear | more expensive | moins cher = less expensive. | moins cher = कम महँगो, सस्तो।`),
    ...Q('read', `« J'ai besoin d'aide » means… | « J'ai besoin d'aide » को अर्थ… | I need help | I am far | I have less help | avoir besoin de = to need. | avoir besoin de = चाहिनु।`),
    ...Q('nose', `In which word do you hear a real n? | कुन शब्दमा साँचो न सुनिन्छ? | patrimoine | témoin | besoin | An e comes after the n. | n पछि e छ।
Which two movements make oin? | oin मा कुन दुई चाल छन्? | round lips, then a smile | a smile, then round lips | open mouth, then closed | व + एँ: kiss, then smile. | व + एँ: गोलो ओठ, अनि मुस्कान।`),
    ...Q('spell', `« au c__ de la rue » (corner). Which letters? | « au c__ de la rue » (कुनो)। कुन अक्षर? | oin | oi | oine | coin has the nose sound. | coin मा नाके आवाज छ।
« la l__ » (the law). Which letters? | « la l__ » (कानुन)। कुन अक्षर? | oi | oin | oine | loi = ल्वा. loin = far. | loi = ल्वा। loin = टाढा।`),
    ...Q('read', `What is silent in « moins » and « point »? | « moins » र « point » मा के मौन छ? | the last letter | the m and the p | nothing | म्वेँ, प्वेँ: s and t are only written. | म्वेँ, प्वेँ: s र t लेखिन्छन् मात्र।`),
    ...Q('ear', `« Il faut au moins trois photos. » How many do you need? | « Il faut au moins trois photos. » कति चाहिन्छ? | three or more | fewer than three | exactly two | au moins = at least. A classic TEF trap! | au moins = कम्तीमा। TEF को चलाखी!`),
  ],
}
