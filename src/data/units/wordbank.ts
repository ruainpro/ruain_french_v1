// Word bank of Unit 0.1: many words for every accent and letter, grouped by the pattern that explains them.
// Word line: French | English | Nepali.   é·col(e) → · separates syllables, ( ) = written but not spoken, ‿ = the two words are linked, [on] = the letters to colour (hot = '[').
import { t, type Text } from '../levels/types'

export interface BankWord { fr: string; syl: string; en: string; np: string }
export interface Pattern { id: string; name: Text; rule: Text; words: BankWord[] }
export interface Sign {
  id: string
  /** Shown on the card */
  sign: string
  /** Letters to colour in the words */
  hot: string
  kind: 'accent' | 'letter'
  name: Text
  /** How to say it, in steps */
  how: Text[]
  patterns: Pattern[]
}

const words = (s: string): BankWord[] => s.trim().split('\n').map((l) => {
  const [syl, en, np] = l.split('|').map((c) => c.trim())
  return { syl, fr: syl.replace(/[·()[\]]/g, '').replaceAll('‿', ' '), en, np }
})
export const pat = (id: string, name: Text, rule: Text, w: string): Pattern => ({ id, name, rule, words: words(w) })

const ACCENTS: Sign[] = [
  {
    id: 'e-aigu', sign: 'é', hot: 'é', kind: 'accent', name: t('accent aigu', 'accent aigu'),
    how: [t('Smile.', 'मुस्कुराउनुहोस्।'), t('Keep the mouth almost closed.', 'मुख झन्डै बन्द राख्नुहोस्।'), t('Say a short ए and stop. No "ee" at the end.', 'छोटो ए भनेर रोक्नुहोस्। अन्त्यमा "ई" नल्याउनुहोस्।')],
    patterns: [
      pat('start', t('é at the start: an old "s"', 'सुरुमा é: पुरानो "s"'), t('Put s in place of é and English often appears: école → school, état → state.', 'é को ठाउँमा s राख्दा प्रायः अंग्रेजी देखिन्छ: école → school, état → state।'), `
l'é·col(e) | school | विद्यालय
l'é·tu·dian(t) | the student | विद्यार्थी
l'é·ta(t) | the state, condition | राज्य, अवस्था
l'é·pic(e) | the spice | मसला
l'é·pong(e) | the sponge | स्पन्ज
l'é·toil(e) | the star | तारा
é·trang(e) | strange | अनौठो
l'é·tag(e) | the floor, storey | तला`),
      pat('mid', t('é in the middle', 'बीचमा é'), t('The sound never changes. Say every é clearly: té-lé-phone.', 'आवाज कहिल्यै बदलिँदैन। हरेक é स्पष्ट भन्नुहोस्: té-lé-phone।'), `
le mé·d(e)cin | the doctor | डाक्टर
le té·lé·phon(e) | the telephone | फोन
le mé·tro | the metro | मेट्रो
le vé·lo | the bicycle | साइकल
le nu·mé·ro | the number | नम्बर
la sé·cu·ri·té | safety, security | सुरक्षा
le dé·par(t) | the departure | प्रस्थान
ré·pé·te(r) | to repeat | दोहोर्‍याउनु`),
      pat('te', t('words in -té', '-té मा सकिने शब्द'), t('French -té is often English -ty, and the noun is usually feminine: la qualité → quality.', 'फ्रेन्च -té प्रायः अंग्रेजी -ty हो, र नाम प्रायः स्त्रीलिङ्गी: la qualité → quality।'), `
la san·té | health | स्वास्थ्य
la li·ber·té | freedom, liberty | स्वतन्त्रता
la qua·li·té | quality | गुणस्तर
l'u·ni·ver·si·té | the university | विश्वविद्यालय
l'i·den·ti·té | identity | पहिचान
la beau·té | beauty | सुन्दरता
la so·cié·té | society, company | समाज, कम्पनी
l'é·lec·tri·ci·té | electricity | बिजुली`),
      pat('past', t('the past: j’ai … é', 'भूतकाल: j’ai … é'), t('Take the -er verb, remove -er, add é: parler → parlé. Both sound the same.', '-er क्रियाबाट -er हटाई é थप्नुहोस्: parler → parlé। दुवै उस्तै सुनिन्छन्।'), `
j'ai par·lé | I spoke | मैले बोलेँ
j'ai man·gé | I ate | मैले खाएँ
j'ai tra·vail·lé | I worked | मैले काम गरेँ
j'ai é·cou·té | I listened | मैले सुनेँ
j'ai pa·yé | I paid | मैले पैसा तिरेँ
j'ai é·tu·dié | I studied | मैले पढेँ`),
      pat('ee', t('words in -ée', '-ée मा सकिने शब्द'), t('The last e is silent: -ée sounds exactly like é. Most are feminine, but le musée and le lycée are masculine.', 'अन्तिम e बोलिँदैन: -ée र é उस्तै सुनिन्छन्। धेरै स्त्रीलिङ्गी हुन्, तर le musée र le lycée पुलिङ्गी।'), `
l'an·né(e) | the year | वर्ष
la jour·né(e) | the day(time) | दिनभर
l'en·tré(e) | the entrance | प्रवेशद्वार
l'i·dé(e) | the idea | विचार
l'ar·ri·vé(e) | the arrival | आगमन
le mu·sé(e) | the museum | सङ्ग्रहालय
le ly·cé(e) | the high school (France) | उच्च मावि`),
    ],
  },
  {
    id: 'e-grave', sign: 'è', hot: 'è', kind: 'accent', name: t('accent grave on e', 'e मा accent grave'),
    how: [t('Drop your jaw.', 'बङ्गारा तल झार्नुहोस्।'), t('Say the e of English "bet".', 'अंग्रेजी "bet" को e भन्नुहोस्।'), t('Compare: é (smile) then è (open).', 'तुलना गर्नुहोस्: é (मुस्कान), अनि è (खुला)।')],
    patterns: [
      pat('silent', t('è + consonant + silent e', 'è + व्यञ्जन + मौन e'), t('The last e is silent, so the e before it opens and takes è: père, problème.', 'अन्तिम e मौन, त्यसैले अघिल्लो e खुलेर è हुन्छ: père, problème।'), `
le pèr(e) | the father | बुबा
la mèr(e) | the mother | आमा
le frèr(e) | the brother | भाइ, दाइ
l'é·lèv(e) | the pupil | विद्यार्थी
le pro·blèm(e) | the problem | समस्या
la pièc(e) | the room, the coin | कोठा, सिक्का
la bi·blio·thèqu(e) | the library | पुस्तकालय
la ri·vièr(e) | the river | नदी
le mo·dèl(e) | the model | नमुना`),
      pat('fem', t('feminine -ière, -ère', 'स्त्रीलिङ्गी -ière, -ère'), t('Masculine -er sounds like é. Add e for a woman and it opens: premier → première.', 'पुलिङ्गी -er को आवाज é। स्त्रीलिङ्गी e थप्दा खुल्छ: premier → première।'), `
pre·mièr(e) | first (feminine) | पहिलो
der·nièr(e) | last (feminine) | अन्तिम
l'in·fir·mièr(e) | the nurse (woman) | नर्स
la cui·si·nièr(e) | the cook (woman) | भान्से
é·tran·gèr(e) | foreign (feminine) | विदेशी
chèr(e) | dear, expensive (feminine) | प्रिय, महँगो`),
      pat('verb', t('verbs that switch é / e → è', 'é / e → è हुने क्रिया'), t('With je, tu, il, ils the ending is silent, so è appears. With nous and vous it goes back: nous préférons.', 'je, tu, il, ils मा अन्त्य मौन हुन्छ, त्यसैले è आउँछ। nous र vous मा फर्कन्छ: nous préférons।'), `
je pré·fèr(e) | I prefer | म मन पराउँछु (बढी)
j'a·chèt(e) | I buy | म किन्छु
je me lèv(e) | I get up | म उठ्छु
j'es·pèr(e) | I hope | म आशा गर्छु
je ré·pèt(e) | I repeat | म दोहोर्‍याउँछु
je me pro·mèn(e) | I go for a walk | म घुम्छु`),
      pat('es', t('words in -ès', '-ès मा सकिने शब्द'), t('The s is silent, but è stays open: très = त्रे.', 's बोलिँदैन, तर è खुला नै रहन्छ: très = त्रे।'), `
trè(s) | very | धेरै
a·prè(s) | after | पछि
prè(s) | near | नजिक
le suc·cè(s) | success | सफलता
l'ac·cè(s) | access | पहुँच
le pro·grè(s) | progress | प्रगति`),
      pat('cluster', t('è before -gle, -cle, -tre, -vre', '-gle, -cle, -tre, -vre अघि è'), t('Consonant + l or r stays together, so the e before it is still open: rè-gle.', 'व्यञ्जन + l वा r सँगै रहन्छ, त्यसैले अघिल्लो e खुला: rè-gle।'), `
la règl(e) | the rule | नियम
le siècl(e) | the century | शताब्दी
le mètr(e) | the metre | मिटर
la fièvr(e) | the fever | ज्वरो
la chèvr(e) | the goat | बाख्रा`),
    ],
  },
  {
    id: 'a-u-grave', sign: 'à ù', hot: 'àù', kind: 'accent', name: t('accent grave on a and u', 'a र u मा accent grave'),
    how: [t('Say à exactly like a.', 'à लाई a जस्तै भन्नुहोस्।'), t('Say où exactly like ou.', 'où लाई ou जस्तै भन्नुहोस्।'), t('The accent is only for the eye: it separates two words.', 'accent आँखाका लागि मात्र: दुई शब्द छुट्याउँछ।')],
    patterns: [
      pat('a', t('à: in, at, to', 'à: मा, लाई'), t('à comes before a place or a time. Test: put « avait ». If the sentence breaks, write à.', 'à ठाउँ वा समयअघि आउँछ। « avait » राखेर हेर्नुहोस्: वाक्य बिग्रे à लेख्नुहोस्।'), `
à Mon·tré·al | in Montréal | मोन्ट्रियलमा
à la mai·son | at home | घरमा
à mi·di | at noon | मध्याह्नमा
à pie(d) | on foot | हिँडेर
à cô·té | next to, beside | छेउमा
à bien·tô(t) | see you soon | चाँडै भेटौँला
à de·main | see you tomorrow | भोलि भेटौँला`),
      pat('la', t('là, voilà, déjà', 'là, voilà, déjà'), t('la = the, là = there. The accent on là shows a place.', 'la = the, là = त्यहाँ। là को accent ले ठाउँ जनाउँछ।'), `
là | there | त्यहाँ
là-ba(s) | over there | पर त्यहाँ
voi·là | here it is | यी लिनुहोस्
dé·jà | already | पहिल्यै
jus·qu'à | until, up to | सम्म`),
      pat('ou', t('où: the only word with ù', 'où: ù भएको एक मात्र शब्द'), t('où = where, ou = or.', 'où = कहाँ, ou = वा।'), `
où | where | कहाँ
d'où | from where | कहाँबाट
où es(t) la gar(e) ? | where is the station? | स्टेसन कहाँ छ?`),
    ],
  },
  {
    id: 'e-circ', sign: 'ê', hot: 'ê', kind: 'accent', name: t('circumflex on e', 'e मा टोपी'),
    how: [t('Open your mouth, as for è.', 'è जस्तै मुख खोल्नुहोस्।'), t('Hold it a little longer.', 'अलि लामो भन्नुहोस्।'), t('Look for an old s after it.', 'त्यसपछि पुरानो s खोज्नुहोस्।')],
    patterns: [
      pat('s', t('add an s and find English', 's थपेर अंग्रेजी भेट्नुहोस्'), t('ê + s: forêt → forest, honnête → honest, intérêt → interest.', 'ê + s: forêt → forest, honnête → honest, intérêt → interest।'), `
la fo·rê(t) | the forest | जंगल
la fêt(e) | the party (feast) | उत्सव
la bêt(e) | the animal (beast) | जनावर
l'ar·rê(t) | the stop (arrest) | बिसौनी
l'in·té·rê(t) | the interest | रुचि, ब्याज
hon·nêt(e) | honest | इमानदार
la tem·pêt(e) | the storm (tempest) | आँधी
l'en·quêt(e) | the inquiry (inquest) | छानबिन`),
      pat('day', t('words of every day', 'दैनिक शब्द'), t('Learn these by sight, always with the hat.', 'यी हेरेरै चिन्नुहोस्, सधैँ टोपीसहित।'), `
êtr(e) | to be | हुनु
vous êt(es) | you are | तपाईं हुनुहुन्छ
mêm(e) | same, even | उही, पनि
prê(t) | ready | तयार
la têt(e) | the head | टाउको
la fe·nêtr(e) | the window | झ्याल
le rêv(e) | the dream | सपना
la crêp(e) | the pancake | क्रेप
peu·t-êtr(e) | maybe | सायद`),
    ],
  },
  {
    id: 'other-circ', sign: 'â î ô û', hot: 'âîôû', kind: 'accent', name: t('circumflex on a, i, o, u', 'a, i, o, u मा टोपी'),
    how: [t('î and û: say plain i and u.', 'î र û: साधारण i र u भन्नुहोस्।'), t('ô: round your lips and say a closed ओ.', 'ô: ओठ गोलो पारी बन्द ओ भन्नुहोस्।'), t('â: say आ, a little longer in Québec.', 'â: आ, क्युबेकमा अलि लामो।')],
    patterns: [
      pat('s', t('the hidden s', 'लुकेको s'), t('Put the s back: côte → coast, île → isle, coût → cost.', 's फर्काउनुहोस्: côte → coast, île → isle, coût → cost।'), `
l'hô·pi·tal | the hospital | अस्पताल
l'hô·tel | the hotel (hostel) | होटल
la côt(e) | the coast | समुद्र किनार
l'îl(e) | the island (isle) | टापु
le châ·teau | the castle | दरबार
le coû(t) | the cost | लागत
la croût(e) | the crust | पाउरोटीको बोक्रा
le maîtr(e) | the master | मालिक, गुरु
août | August | अगस्ट`),
      pat('o', t('ô = round "oh"', 'ô = गोलो "ओ"'), t('ô is normally the closed "oh", not the open o of « porte ».', 'ô सामान्यतया बन्द "ओ" हो, « porte » को खुला o होइन।'), `
bien·tô(t) | soon | चाँडै
plu·tô(t) | rather | बरु
le cô·té | the side | पट्टि
drôl(e) | funny | रमाइलो
le di·plôm(e) | the diploma | प्रमाणपत्र
le con·trôl(e) | the check, the test | जाँच`),
      pat('more', t('more useful words', 'थप उपयोगी शब्द'), t('The hat does not always hide an s. Just learn it with the word.', 'टोपीले सधैँ s लुकाउँदैन। शब्दसँगै सम्झनुहोस्।'), `
l'âg(e) | the age | उमेर
le thé·âtr(e) | the theatre | नाटकघर
le gâ·teau | the cake | केक
le dî·ne(r) | dinner (lunch in Québec) | खाना
la boît(e) | the box | बट्टा
le goû(t) | the taste | स्वाद
sûr | sure | पक्का
mûr | ripe | पाकेको`),
    ],
  },
  {
    id: 'trema', sign: 'ë ï', hot: 'ëï', kind: 'accent', name: t('tréma', 'tréma'),
    how: [t('Find the vowel before the dots.', 'थोप्लाअघिको स्वर हेर्नुहोस्।'), t('Say that vowel alone.', 'त्यो स्वर एक्लै भन्नुहोस्।'), t('Then say the vowel with dots: Jo-ël.', 'अनि थोप्लावाला स्वर भन्नुहोस्: Jo-ël।')],
    patterns: [
      pat('e', t('ë: new beat', 'ë: नयाँ ताल'), t('ë starts a new syllable: No-ël, not "nœl".', 'ë ले नयाँ अक्षरखण्ड सुरु गर्छ: No-ël।'), `
No·ël | Christmas | क्रिसमस
Jo·ël | Joël (a first name) | Joël (नाम)
le ca·no·ë | the canoe | डुङ्गा
Is·ra·ël | Israel | इजरायल`),
      pat('i', t('ï: not "ai", not "oi"', 'ï: "ai" होइन, "oi" होइन'), t('ai = ए and oi = वा. The dots cancel that: ma-ïs, é-go-ïste.', 'ai = ए, oi = वा। थोप्लाले त्यो रोक्छ: ma-ïs, é-go-ïste।'), `
le ma·ïs | corn | मकै
na·ïf | naive | सोझो
Ha·ï·ti | Haiti | हाइटी
é·go·ïst(e) | selfish | स्वार्थी
la mo·sa·ïqu(e) | the mosaic | मोजाइक
la co·ïn·ci·denc(e) | the coincidence | संयोग`),
    ],
  },
  {
    id: 'cedille', sign: 'ç', hot: 'ç', kind: 'accent', name: t('cédille', 'cédille'),
    how: [t('Look at the letter after c.', 'c पछिको अक्षर हेर्नुहोस्।'), t('Is it a, o or u? A plain c says क.', 'a, o वा u हो? साधारण c = क।'), t('You want स? Hang the hook: ç.', 'स चाहियो? अंकुसे झुन्ड्याउनुहोस्: ç।')],
    patterns: [
      pat('a', t('ça = सा', 'ça = सा'), t('c + a = क, ç + a = स.', 'c + a = क, ç + a = स।'), `
ça | that, it | त्यो, यो
ça va ? | how is it going? | सन्चै हो?
fran·çai(s) | French | फ्रेन्च
la fa·çad(e) | the front of a building | भवनको अगाडि
le rem·pla·çan(t) | the replacement (person) | सट्टामा काम गर्ने`),
      pat('o', t('ço = सो', 'ço = सो'), t('Also in verbs with nous: commencer → nous commençons.', 'nous सँगका क्रियामा पनि: commencer → nous commençons।'), `
le gar·çon | the boy | केटा
la le·çon | the lesson | पाठ
la fa·çon | the way, manner | तरिका
le gla·çon | the ice cube | बरफको टुक्रा
le ma·çon | the bricklayer | डकर्मी
nous com·men·çon(s) | we start | हामी सुरु गर्छौँ`),
      pat('u', t('çu = स्यु', 'çu = स्यु'), t('Many past forms of -cevoir verbs end in -çu: recevoir → reçu.', '-cevoir क्रियाको भूतकाल -çu मा सकिन्छ: recevoir → reçu।'), `
le re·çu | the receipt | रसिद
dé·çu | disappointed | निराश
j'ai re·çu | I received | मैले पाएँ
l'a·per·çu | the preview, overview | झलक`),
      pat('no', t('no hook before e, i, y', 'e, i, y अघि अंकुसे छैन'), t('Here c already says स, so ç would be a mistake.', 'यहाँ c आफैँ स हो, ç लेख्नु गल्ती हुन्छ।'), `
mer·ci | thank you | धन्यवाद
i·ci | here | यहाँ
cen(t) | hundred | सय
le ci·né·ma | the cinema | सिनेमा
la Franc(e) | France | फ्रान्स
la glac(e) | ice, ice cream | बरफ, आइसक्रिम`),
    ],
  },
]

/** One letter: rule | rule in Nepali, then its words */
const letter = (c: string, en: string, np: string, w: string): Sign => ({
  id: `letter-${c.toLowerCase()}`, sign: c, hot: c.toLowerCase() + c, kind: 'letter', name: t(`letter ${c}`, `अक्षर ${c}`), how: [],
  patterns: [pat('all', t(`${c} in words`, `शब्दमा ${c}`), t(en, np), w)],
})
const ALPHABET: Sign[] = [
  letter('A', 'A says आ. Before i or u it changes: ai = ए, au = ओ.', 'A = आ। i वा u अघि बदलिन्छ: ai = ए, au = ओ।', `
l'a·mi | the friend | साथी
l'a·dress(e) | the address | ठेगाना
l'ar·gen(t) | money | पैसा
l'ap·par·te·men(t) | the apartment | अपार्टमेन्ट
a·vril | April | अप्रिल`),
  letter('B', 'B is like English b. It is almost always spoken.', 'B अंग्रेजी b जस्तै। झन्डै सधैँ बोलिन्छ।', `
la banqu(e) | the bank | बैंक
le bus | the bus | बस
le bu·reau | the office, the desk | कार्यालय, डेस्क
bon·jour | hello | नमस्ते
bien | well, good | राम्रो`),
  letter('C', 'C has two sounds: क before a, o, u and स before e, i, y.', 'C का दुई आवाज: a, o, u अघि क, e, i, y अघि स।', `
la cart(e) | the card | कार्ड
le ca·fé | coffee | कफी
la cui·sin(e) | the kitchen | भान्सा
cen(t) | hundred | सय
le ci·né·ma | the cinema | सिनेमा`),
  letter('D', 'D touches the teeth, like द. At the end of a word it is usually silent.', 'D मा जिब्रोले दाँत छुन्छ, द जस्तै। अन्त्यमा प्रायः बोलिँदैन।', `
le doc·teur | the doctor | डाक्टर
de·main | tomorrow | भोलि
di·manch(e) | Sunday | आइतबार
gran(d) | big, tall | ठूलो, अग्लो
froi(d) | cold | चिसो`),
  letter('E', 'E without an accent is weak (उ), open before two consonants (merci), and silent at the end (rue).', 'accent बिनाको E कमजोर (उ), दुई व्यञ्जनअघि खुला (merci), अन्त्यमा मौन (rue)।', `
le me·nu | the menu | मेनु
pe·ti(t) | small | सानो
mer·ci | thank you | धन्यवाद
la ru(e) | the street | सडक
la tabl(e) | the table | टेबल`),
  letter('F', 'F is like English f, and it is spoken at the end: neuf.', 'F अंग्रेजी f जस्तै, अन्त्यमा पनि बोलिन्छ: neuf।', `
la fa·mill(e) | the family | परिवार
la femm(e) | the woman, the wife | महिला, श्रीमती
froi(d) | cold | चिसो
neuf | nine, new | नौ, नयाँ
ac·tif | active | सक्रिय`),
  letter('G', 'G has two sounds: ग before a, o, u and a soft ज before e, i, y.', 'G का दुई आवाज: a, o, u अघि ग, e, i, y अघि नरम ज।', `
la gar(e) | the station | रेल स्टेसन
le gâ·teau | the cake | केक
gran(d) | big, tall | ठूलो, अग्लो
le ga·rag(e) | the garage | ग्यारेज
man·ge(r) | to eat | खानु`),
  letter('H', 'H is never spoken. Start with the vowel: l’hôpital = लोपिताल.', 'H कहिल्यै बोलिँदैन। स्वरबाट सुरु गर्नुहोस्: l’hôpital = लोपिताल।', `
l'(h)ô·pi·tal | the hospital | अस्पताल
l'(h)eur(e) | the hour, the time | घण्टा, समय
l'(h)omm(e) | the man | पुरुष
l'(h)i·ver | winter | जाडो
(h)a·bi·te(r) | to live (somewhere) | बस्नु`),
  letter('I', 'I says ई, never "eye".', 'I = ई, "आई" कहिल्यै होइन।', `
i·ci | here | यहाँ
mi·di | noon | मध्याह्न
sa·m(e)·di | Saturday | शनिबार
la vi(e) | life | जीवन
le pri(x) | the price | मूल्य`),
  letter('J', 'J is a soft ज, like the s in English "measure".', 'J नरम ज हो, अंग्रेजी "measure" को s जस्तै।', `
le jour | the day | दिन
jeu·di | Thursday | बिहीबार
jan·vie(r) | January | जनवरी
jeun(e) | young | जवान
bon·jour | hello | नमस्ते`),
  letter('K', 'K is rare. It comes in words from other languages and sounds like क.', 'K कम आउँछ। अरू भाषाका शब्दमा हुन्छ, आवाज क।', `
le ki·lo | the kilo | किलो
le ki·lo·mètr(e) | the kilometre | किलोमिटर
le ski | skiing | स्की
le ki·osqu(e) | the kiosk | किओस्क`),
  letter('L', 'L is light, like ल. After i, -ill is often य: famille.', 'L हलुका, ल जस्तै। i पछि -ill प्रायः य: famille।', `
le lo·ye(r) | the rent | घरभाडा
le li(t) | the bed | ओछ्यान
le lai(t) | milk | दूध
lun·di | Monday | सोमबार
la fa·mill(e) | the family | परिवार`),
  letter('M', 'M is like म. After a vowel at the end it goes into the nose: le nom.', 'M = म। अन्त्यमा स्वरपछि नाकबाट: le nom।', `
la mai·son | the house | घर
le ma·tin | the morning | बिहान
mar·di | Tuesday | मङ्गलबार
la main | the hand | हात
le nom | the name | नाम`),
  letter('N', 'N is like न. After a vowel it often goes into the nose: non.', 'N = न। स्वरपछि प्रायः नाकबाट: non।', `
la nui(t) | the night | रात
neuf | nine, new | नौ, नयाँ
no·vembr(e) | November | नोभेम्बर
non | no | होइन
le pain | bread | रोटी`),
  letter('O', 'O says ओ. ou = ऊ and oi = वा.', 'O = ओ। ou = ऊ, oi = वा।', `
l'or·di·na·teur | the computer | कम्प्युटर
oc·tobr(e) | October | अक्टोबर
le mo(t) | the word | शब्द
l'o·rang(e) | the orange | सुन्तला
moi | me | म, मलाई`),
  letter('P', 'P has no puff of air. At the end it is silent, and ph = f.', 'P मा हावाको धक्का छैन। अन्त्यमा मौन, र ph = फ।', `
la port(e) | the door | ढोका
le pain | bread | रोटी
beau·cou(p) | a lot | धेरै
la phar·ma·ci(e) | the pharmacy | औषधि पसल
la pho·to | the photo | फोटो`),
  letter('Q', 'Q comes with u, and qu = क. The u is not heard.', 'Q सधैँजसो u सँग, qu = क। u सुनिँदैन।', `
le quar·tie(r) | the neighbourhood | टोल
quatr(e) | four | चार
qui | who | को
quinz(e) | fifteen | पन्ध्र
la ques·tion | the question | प्रश्न`),
  letter('R', 'R is made at the back of the throat, like a soft ग़. It is spoken in « jour » but silent in the verb ending -er.', 'R घाँटीको पछाडिबाट, नरम ग़ जस्तै। « jour » मा बोलिन्छ, क्रियाको -er मा बोलिँदैन।', `
la ru(e) | the street | सडक
roug(e) | red | रातो
le tra·vail | work | काम
Pa·ri(s) | Paris | पेरिस
par·le(r) | to speak | बोल्नु`),
  letter('S', 'S says स, but z between two vowels: maison. At the end it is usually silent.', 'S = स, तर दुई स्वरबीच z: maison। अन्त्यमा प्रायः मौन।', `
la san·té | health | स्वास्थ्य
le sac | the bag | झोला
la mai·son | the house (s = z) | घर
la chais(e) | the chair (s = z) | कुर्सी
le ba(s) | the bottom | तल`),
  letter('T', 'T touches the teeth, like त. Silent at the end, and -tion = स्योँ.', 'T मा जिब्रोले दाँत छुन्छ, त जस्तै। अन्त्यमा मौन, -tion = स्योँ।', `
la tabl(e) | the table | टेबल
le thé | tea | चिया
pe·ti(t) | small | सानो
la toi·lett(e) | the toilet | शौचालय
la na·tion | the nation (t = s) | राष्ट्र`),
  letter('U', 'U: say ई with round lips. It is not ऊ. Compare tu and tout.', 'U: गोलो ओठले ई भन्नुहोस्। ऊ होइन। tu र tout तुलना गर्नुहोस्।', `
tu | you (friend) | तिमी
la ru(e) | the street | सडक
le bus | the bus | बस
la voi·tur(e) | the car | गाडी
la mi·nut(e) | the minute | मिनेट`),
  letter('V', 'V: upper teeth on the lower lip. It is not भ and not b.', 'V: माथिल्लो दाँत तल्लो ओठमा। भ होइन, b पनि होइन।', `
la vill(e) | the city | सहर
le vé·lo | the bicycle | साइकल
ven·dre·di | Friday | शुक्रबार
vin(gt) | twenty | बीस
vrai | true | साँचो`),
  letter('W', 'W comes only in borrowed words. It is v in « wagon » and w in « week-end ».', 'W बाहिरबाट आएका शब्दमा मात्र। « wagon » मा v, « week-end » मा w।', `
le wa·gon | the train car | रेलको डिब्बा
le week-end | the weekend | सप्ताहान्त
le sand·wich | the sandwich | स्यान्डविच
le wi·fi | the wifi | वाइफाइ`),
  letter('X', 'X has several sounds: ks in « taxi », gz in « examen », s in « dix », silent in « prix ».', 'X का धेरै आवाज: « taxi » मा ks, « examen » मा gz, « dix » मा स, « prix » मा मौन।', `
le ta·xi | the taxi | ट्याक्सी
l'e·xa·men | the exam | परीक्षा
dix | ten | दश
deu(x) | two | दुई
le pri(x) | the price | मूल्य`),
  letter('Y', 'Y says ई between consonants and य before a vowel.', 'Y व्यञ्जनबीच ई, स्वरअघि य।', `
le yo·gour(t) | the yogurt (Québec) | दही
le sty·lo | the pen | कलम
le py·ja·ma | the pyjamas | पाइजामा
le styl(e) | the style | शैली
les yeu(x) | the eyes | आँखा`),
  letter('Z', 'Z is a buzzing z, as in "zoo". At the end of -ez it is silent: chez, vous parlez.', 'Z "zoo" को z जस्तै। -ez को अन्त्यमा मौन: chez, vous parlez।', `
le zé·ro | the zero | शून्य
onz(e) | eleven | एघार
douz(e) | twelve | बाह्र
che(z) | at someone's place | (कसैको) मा
vous par·le(z) | you speak | तपाईं बोल्नुहुन्छ`),
]

export const SIGNS: Sign[] = [...ACCENTS, ...ALPHABET]
export const signWords = (s: Sign) => s.patterns.flatMap((p) => p.words)
/** Accent signs taught by each lesson of Unit 0.1 ('letter' = the whole alphabet) */
export const LESSON_SIGNS: Record<string, string[]> = {
  alphabet: ALPHABET.map((s) => s.id), aigu: ['e-aigu'], grave: ['e-grave', 'a-u-grave'], circonflexe: ['e-circ', 'other-circ'], 'trema-cedille': ['trema', 'cedille'],
}
