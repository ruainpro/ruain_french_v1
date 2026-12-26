// A2: telling the past, planning the future, replacing words, being polite
import { lines, quiz, rows, t, texts, wrong, type TopicGroup } from './types'

export const a2: TopicGroup[] = [
  {
    id: 'passe', emoji: '⏪', en: 'Tell what happened', np: 'के भयो भन्ने',
    topics: [
      {
        id: 'pc-avoir', emoji: '✅', fr: 'Le passé composé avec avoir', en: 'Past tense with avoir', np: 'avoir सँग भूतकाल',
        what: t('Use it for a finished action: I worked, I called, I paid. Most verbs use avoir.', 'सकिएको काम भन्न: काम गरेँ, फोन गरेँ, तिरेँ। धेरैजसो क्रियाले avoir लिन्छन्।'),
        formula: lines(`J'#s + ai#v + travaillé#a
parler#v → parlé#a
finir#v → fini#a
attendre#v → attendu#a`),
        how: texts(`Put avoir in the present: j'ai, tu as, il a, nous avons, vous avez, ils ont. | avoir वर्तमानमा राख्नुहोस्: j'ai, tu as, il a, nous avons, vous avez, ils ont।
Add the past participle: -er → é, -ir → i, -re → u. | past participle थप्नुहोस्: -er → é, -ir → i, -re → u।
Learn the irregular ones by heart: fait, pris, mis, vu, lu, eu, été, pu, voulu, dû, écrit. | अनियमित कण्ठ गर्नुहोस्: fait, pris, mis, vu, lu, eu, été, pu, voulu, dû, écrit।
Negation goes around avoir: je n'ai pas travaillé. | नकारात्मक avoir को वरिपरि: je n'ai pas travaillé।`),
        why: t('The sentence began as "I have a letter, written". The result is in your hands, so French uses avoir. English did the same: I have written.', 'वाक्य सुरुमा "मसँग लेखिएको चिठी छ" थियो। नतिजा हातमा छ, त्यसैले avoir। अङ्ग्रेजीमा पनि: I have written।'),
        table: rows(`faire → fait | done, made | गरेको
prendre → pris | taken | लिएको
voir → vu | seen | देखेको
lire → lu | read | पढेको
écrire → écrit | written | लेखेको
être → été | been | भएको
avoir → eu | had | पाएको`),
        ex: rows(`J'ai travaillé toute la journée. | I worked all day. | मैले दिनभर काम गरेँ।
Vous avez reçu mon courriel ? | Did you get my email? | तपाईंले मेरो इमेल पाउनुभयो?
Nous avons signé le bail hier. | We signed the lease yesterday. | हामीले हिजो घरभाडा सम्झौतामा हस्ताक्षर गर्‍यौँ।
Je n'ai pas compris la question. | I did not understand the question. | मैले प्रश्न बुझिनँ।`),
        pic: { k: 'machine', rows: [["j'ai", 'parl + é', "j'ai parlé"], ["j'ai", 'fin + i', "j'ai fini"], ["j'ai", 'attend + u', "j'ai attendu"]] },
        memo: t('Two feet to walk into the past: one foot is avoir, the other is the participle. With one foot you fall: "je travaillé" is not a sentence.', 'भूतकालमा हिँड्न दुई खुट्टा चाहिन्छ: एउटा avoir, अर्को participle। एउटा खुट्टाले लडिन्छ: "je travaillé" वाक्य होइन।'),
        tips: texts(`Sing the irregulars in rhyme: pris, mis, appris, compris / vu, lu, bu, su, pu, voulu. | अनियमित रूप लयमा गाउनुहोस्: pris, mis, appris, compris / vu, lu, bu, su, pu, voulu।
Every evening say three things you did today with j'ai. | हरेक साँझ आज गरेका तीन कुरा j'ai बाट भन्नुहोस्।`),
        wrong: wrong(`Je travaillé hier. | J'ai travaillé hier. | The helper avoir is missing. | सहायक क्रिया avoir छुट्यो।
J'ai prendu le bus. | J'ai pris le bus. | prendre is irregular: pris. | prendre अनियमित: pris।`),
        quiz: quiz(`Hier, nous ___ un film. | = | avons vu | avons voir | sommes vu | voir → vu, with avoir. | voir → vu, avoir सँग।
The past participle of "finir" is… | "finir" को past participle? | fini | finé | finu | -ir verbs lose the r. | -ir को r हट्छ।
Which one is correct? | कुन सही हो? | Je n'ai pas payé. | Je ne pas ai payé. | J'ai ne pas payé. | ne … pas goes around avoir. | ne … pas avoir को वरिपरि।`),
      },
      {
        id: 'pc-etre', emoji: '🚪', fr: 'Le passé composé avec être', en: 'Past tense with être', np: 'être सँग भूतकाल',
        what: t('A small group of verbs of movement and change uses être, and so do all reflexive verbs. The participle then agrees with the subject.', 'आउने-जाने र अवस्था बदल्ने केही क्रिया र सबै reflexive क्रियाले être लिन्छन्। participle कर्तासँग मिल्छ।'),
        formula: lines(`Je#s + suis#v + allé(e)#a
Elle#s + est#v + arrivée#a
Je#s + me#x + suis#v + levé(e)#a`),
        how: texts(`Learn the group in pairs: aller / venir, arriver / partir, entrer / sortir, monter / descendre, naître / mourir. Add rester, tomber, retourner, devenir. | जोडीमा सिक्नुहोस्: aller / venir, arriver / partir, entrer / sortir, monter / descendre, naître / mourir। थप: rester, tomber, retourner, devenir।
Put être in the present and add the participle. | être वर्तमानमा + participle।
Match the subject: + e for a woman, + s for many, + es for many women. | कर्तासँग मिलाउनुहोस्: महिला + e, धेरै + s, धेरै महिला + es।
Reflexive verbs also take être: je me suis levé, elle s'est couchée. | reflexive क्रिया पनि être सँग: je me suis levé, elle s'est couchée।`),
        why: t('With these verbs nothing is "held" in your hands: you yourself changed place or state. So French describes you, with être, like an adjective. That is why it agrees. Nepali does the same: ऊ गएकी छे.', 'यी क्रियामा हातमा केही हुँदैन: तपाईं आफैँको ठाउँ वा अवस्था बदलियो। त्यसैले être ले तपाईंको वर्णन गर्छ, विशेषणजस्तै, र मिल्छ। नेपालीमा पनि: ऊ गएकी छे।'),
        table: rows(`venir → venu | came | आएको
partir → parti | left | गएको
naître → né | was born | जन्मेको
mourir → mort | died | मरेको
descendre → descendu | went down, got off | ओर्लेको
devenir → devenu | became | बनेको`),
        ex: rows(`Je suis arrivé au Canada en mars. | I arrived in Canada in March (man). | म मार्चमा क्यानडा आइपुगेँ।
Ma fille est née à Ottawa. | My daughter was born in Ottawa. | मेरी छोरी ओटावामा जन्मी।
Nous sommes restés à la maison. | We stayed at home. | हामी घरमै बस्यौँ।
Elle s'est levée à cinq heures. | She got up at five. | ऊ पाँच बजे उठी।`),
        pic: { k: 'icons', items: [['🚪➡️', 'entrer', 'go in', 'पस्नु'], ['🚪⬅️', 'sortir', 'go out', 'निस्कनु'], ['⬆️', 'monter', 'go up', 'उक्लनु'], ['⬇️', 'descendre', 'go down', 'ओर्लनु'], ['👶', 'naître', 'be born', 'जन्मनु'], ['🪦', 'mourir', 'die', 'मर्नु'], ['🛋️', 'rester', 'stay', 'बस्नु'], ['🤕', 'tomber', 'fall', 'लड्नु']] },
        memo: t('Think of one house: you arrive, enter, go up, come down, fall, stay, go out and leave. Everything you do with your body around this house takes être.', 'एउटा घर सम्झनुहोस्: आउने, पस्ने, उक्लने, ओर्लने, लड्ने, बस्ने, निस्कने, जाने। यो घर वरिपरि शरीरले गर्ने सबैमा être।'),
        tips: texts(`If you do the action to a thing, use avoir: j'ai monté la valise (I took the suitcase up). | कुनै वस्तुमाथि काम गरे avoir: j'ai monté la valise (सुटकेस माथि लगेँ)।
marcher, courir and voyager move, but they take avoir: they describe an activity, not a change of place. | marcher, courir, voyager ले avoir लिन्छन्: यी गतिविधि हुन्, ठाउँ बदल्ने होइनन्।`),
        wrong: wrong(`J'ai allé à la banque. | Je suis allé à la banque. | aller always takes être. | aller सधैँ être सँग।
Elle est parti. | Elle est partie. | With être, add e for a woman. | être सँग महिलाका लागि e थप्नुहोस्।`),
        quiz: quiz(`Maya ___ hier soir. | = | est rentrée | a rentré | est rentré | être + e, because Maya is a woman here. | être + e, किनभने माया महिला हुन्।
Which verb takes avoir? | कुन क्रियाले avoir लिन्छ? | marcher | partir | naître | marcher is an activity. | marcher गतिविधि हो।
Ils ___ à huit heures. | = | se sont levés | ont levés | se sont levé | Reflexive = être, and + s for many. | reflexive = être, धेरै भएकाले s।`),
      },
      {
        id: 'imparfait', emoji: '🎞️', fr: "L'imparfait", en: 'Describing the past', np: 'विगतको वर्णन (-थेँ)',
        what: t('Use it for how things were and what you used to do: I was tired, it was cold, I used to live in Pokhara.', 'पहिले कस्तो थियो र के गर्ने गर्थें भन्न: थाकेको थिएँ, जाडो थियो, पोखरामा बस्थेँ।'),
        formula: lines(`nous parlons#v → parl#v
parl#v + ais#a = je parlais#v
être#v → ét#v + ais#a`),
        how: texts(`Take the nous form of the present and remove -ons: nous avons → av-, nous faisons → fais-. | वर्तमानको nous रूपबाट -ons हटाउनुहोस्: nous avons → av-, nous faisons → fais-।
Add -ais, -ais, -ait, -ions, -iez, -aient. | -ais, -ais, -ait, -ions, -iez, -aient थप्नुहोस्।
Only être is irregular: j'étais, tu étais, il était, nous étions. | être मात्र अनियमित: j'étais, tu étais, il était, nous étions।
-ais, -ait and -aient all sound the same. | -ais, -ait, -aient को आवाज एउटै।`),
        why: t('Imparfait means "not finished". You do not look at the end of the action, only at the scene. Nepali has the same idea with -थेँ, -थ्यो: बस्थेँ, जान्थ्यो.', 'imparfait को अर्थ "नसकिएको"। कामको अन्त्य होइन, दृश्य हेरिन्छ। नेपालीमा -थेँ, -थ्यो उस्तै हो: बस्थेँ, जान्थ्यो।'),
        table: rows(`j'étais | I was | म थिएँ
tu avais | you had | तिमीसँग थियो
il faisait | he was doing, used to do | ऊ गर्थ्यो
nous habitions | we used to live | हामी बस्थ्यौँ
vous travailliez | you used to work | तपाईं काम गर्नुहुन्थ्यो
ils étaient | they were | उनीहरू थिए`),
        ex: rows(`Avant, j'habitais à Katmandou. | Before, I lived in Kathmandu. | पहिले म काठमाडौँमा बस्थेँ।
Il faisait très froid ce matin. | It was very cold this morning. | आज बिहान धेरै जाडो थियो।
Quand j'étais petit, je jouais au cricket. | When I was little, I played cricket. | सानो छँदा म क्रिकेट खेल्थेँ।
Nous étions fatigués après le voyage. | We were tired after the trip. | यात्रापछि हामी थाकेका थियौँ।`),
        pic: { k: 'boot', forms: ["j'étais", 'tu étais', 'il était', 'nous étions', 'vous étiez', 'ils étaient'], boot: true },
        memo: t('The passé composé is a photo 📷, the imparfait is a video 🎥. If you want to film the scene, use imparfait.', 'passé composé फोटो हो 📷, imparfait भिडियो हो 🎥। दृश्य खिच्न imparfait।'),
        tips: texts(`Signal words: avant, quand j'étais…, tous les jours, souvent, d'habitude. | चिन्ह शब्द: avant, quand j'étais…, tous les jours, souvent, d'habitude।
For weather, age, feelings and time in the past, imparfait is nearly always right: il était six heures. | विगतको मौसम, उमेर, भावना र समयमा प्रायः imparfait: il était six heures।`),
        wrong: wrong(`Quand j'ai été petit | Quand j'étais petit | Childhood is a scene, not one event. | बाल्यकाल दृश्य हो, एउटा घटना होइन।
je mangais | je mangeais | Keep the e so g stays soft. | g नरम राख्न e चाहिन्छ।`),
        quiz: quiz(`Avant, elle ___ dans une école. | = | travaillait | travaillera | travaille | A habit before now = imparfait. | पहिलेको बानी = imparfait।
The stem for "nous faisons" is… | "nous faisons" को मूल? | fais- | fait- | fer- | Remove -ons from the nous form. | nous रूपबाट -ons हटाउनुहोस्।
Il ___ froid hier matin. | = | faisait | faisais | font | Weather in the past: il faisait. | विगतको मौसम: il faisait।`),
      },
      {
        id: 'pc-ou-imparfait', emoji: '📷', fr: 'Passé composé ou imparfait ?', en: 'Which past should I use?', np: 'कुन भूतकाल प्रयोग गर्ने?',
        what: t('A story needs both: the imparfait paints the scene and the passé composé tells the events.', 'कथामा दुवै चाहिन्छ: imparfait ले दृश्य बनाउँछ, passé composé ले घटना भन्छ।'),
        formula: lines(`Je dormais#v + quand#x + tu as appelé#a
scene#v + quand#x + event#a`),
        how: texts(`Ask: did it happen once and finish? → passé composé. | सोध्नुहोस्: एक पटक भएर सकियो? → passé composé।
Was it already going on, or a habit? → imparfait. | पहिल्यै भइरहेको वा बानी? → imparfait।
In one sentence, the long action is imparfait and the action that cuts it is passé composé. | एउटै वाक्यमा लामो काम imparfait, काट्ने काम passé composé।
Two events one after the other are both passé composé: je suis entré et j'ai payé. | एकपछि अर्को घटना दुवै passé composé: je suis entré et j'ai payé।`),
        why: t('It is not about how long the action was. It is about how you look at it: from inside, with no end in view (imparfait), or from outside, as one complete thing (passé composé).', 'कुरा कति लामो थियो भन्ने होइन। कसरी हेर्ने भन्ने हो: भित्रबाट, अन्त्य नदेखी (imparfait), वा बाहिरबाट, एउटा पूरा कुरा (passé composé)।'),
        table: rows(`Il pleuvait. | It was raining. (scene) | पानी परिरहेको थियो।
Il a plu. | It rained. (finished) | पानी पर्‍यो।
J'avais peur. | I was afraid. (state) | मलाई डर लागिरहेको थियो।
J'ai eu peur. | I got scared. (that moment) | म झस्किएँ।
Je savais. | I knew. | मलाई थाहा थियो।
J'ai su. | I found out. | मैले थाहा पाएँ।`),
        ex: rows(`Je dormais quand le téléphone a sonné. | I was sleeping when the phone rang. | फोन बज्दा म सुतिरहेको थिएँ।
Il pleuvait, alors j'ai pris un taxi. | It was raining, so I took a taxi. | पानी परिरहेको थियो, त्यसैले मैले ट्याक्सी लिएँ।
Nous attendions le bus et il est arrivé. | We were waiting for the bus and it came. | हामी बस पर्खिरहेका थियौँ र बस आयो।
Avant, je travaillais la nuit ; j'ai changé d'emploi. | I used to work nights; I changed jobs. | पहिले म राति काम गर्थेँ; मैले काम फेरेँ।`),
        pic: { k: 'timeline', past: 'Je dormais ～～～', now: "📞 ça a sonné", future: 'je me suis levé' },
        memo: t('Draw a wavy line ～～～ for imparfait and a dot ● for passé composé. The dot falls on the line.', 'imparfait का लागि छाल ～～～ र passé composé का लागि थोप्लो ● कोर्नुहोस्। थोप्लो रेखामाथि पर्छ।'),
        tips: texts(`"was …-ing" or "used to" in English → imparfait. "-ed" for one event → passé composé. | "-इरहेको थियो" वा "-थ्यो" → imparfait। "-यो" एउटा घटना → passé composé।
soudain, tout à coup, puis, ensuite → passé composé. pendant que, tous les jours → imparfait. | soudain, tout à coup, puis, ensuite → passé composé। pendant que, tous les jours → imparfait।
In the TEF news-story task, begin with one or two imparfait sentences for the scene. | TEF को समाचार कथामा दृश्यका लागि एक-दुई imparfait वाक्यबाट सुरु गर्नुहोस्।`),
        wrong: wrong(`J'ai dormi quand tu as appelé. | Je dormais quand tu as appelé. | The sleep was going on: it is the line. | निद्रा भइरहेको थियो: रेखा।
Soudain, il arrivait. | Soudain, il est arrivé. | "Suddenly" is a dot. | "अचानक" थोप्लो हो।`),
        quiz: quiz(`Je ___ la télé quand Paul est entré. | = | regardais | ai regardé | regarde | The TV was already on: scene. | टिभी चलिरहेको थियो: दृश्य।
Hier, j'___ trois courriels. | = | ai envoyé | envoyais | envoie | Three emails: counted and finished. | तीन इमेल: गनिएको र सकिएको।
"J'ai su" means… | "J'ai su" को अर्थ? | I found out | I used to know | I will know | The moment the knowledge arrived. | थाहा पाएको क्षण।`),
      },
      {
        id: 'passe-recent', emoji: '⏱️', fr: 'Le passé récent : venir de', en: 'I have just…', np: 'भर्खरै…',
        what: t('To say that something happened a moment ago, use venir in the present + de + the verb.', 'भर्खरै केही भयो भन्न: venir (वर्तमान) + de + क्रिया।'),
        formula: lines(`Je#s + viens#v + de#x + manger#o
Elle#s + vient#v + d'#x + arriver#o`),
        how: texts(`Conjugate venir: je viens, tu viens, il vient, nous venons, vous venez, ils viennent. | venir चलाउनुहोस्: je viens, tu viens, il vient, nous venons, vous venez, ils viennent।
Add de, or d' before a vowel. | de थप्नुहोस्, स्वरअगाडि d'।
Finish with the verb in its dictionary form. | अन्त्यमा क्रिया मूल रूपमै।`),
        why: t('French sees time as a road. aller (go) looks ahead: je vais manger. venir de (come from) looks back: you are still walking away from the action.', 'फ्रेन्चले समयलाई बाटो मान्छ। aller (जानु) अगाडि: je vais manger। venir de (बाट आउनु) पछाडि: कामबाट भर्खर निस्किएको।'),
        table: rows(`Je viens de finir. | I have just finished. | मैले भर्खर सकेँ।
Tu viens d'arriver ? | Have you just arrived? | तिमी भर्खर आयौ?
Il vient de partir. | He has just left. | ऊ भर्खर गयो।
Nous venons de payer. | We have just paid. | हामीले भर्खर तिर्‍यौँ।
Ils viennent de manger. | They have just eaten. | उनीहरूले भर्खर खाए।`),
        ex: rows(`Le bus vient de passer. | The bus has just gone by. | बस भर्खर गयो।
Je viens de parler au médecin. | I have just spoken to the doctor. | मैले भर्खर डाक्टरसँग कुरा गरेँ।
Nous venons d'acheter une maison. | We have just bought a house. | हामीले भर्खर घर किन्यौँ।
Ils viennent de déménager à Moncton. | They have just moved to Moncton. | उनीहरू भर्खर मोन्क्टन सरेका छन्।`),
        pic: { k: 'timeline', past: 'Je viens de manger', now: 'Je mange', future: 'Je vais manger' },
        memo: t('venir de ⬅️ now ➡️ aller. Two little verbs, no new endings, and you can already talk about the near past and the near future.', 'venir de ⬅️ अहिले ➡️ aller। दुई साना क्रियाले नजिकको भूत र भविष्यत् दुवै।'),
        tips: texts(`Do not add juste in writing: "je viens de" already means just. | लेख्दा juste नथप्नुहोस्: "je viens de" मै "भर्खर" छ।
Je viens du Népal is a place. Je viens de manger is an action. | Je viens du Népal = ठाउँ। Je viens de manger = काम।`),
        wrong: wrong(`Je viens de mangé. | Je viens de manger. | After de, use the dictionary form. | de पछि मूल रूप।
J'ai venu de manger. | Je viens de manger. | venir stays in the present. | venir वर्तमानमै रहन्छ।`),
        quiz: quiz(`Elle vient ___ arriver. | = | d' | de | à | de becomes d' before a vowel. | स्वरअगाडि de → d'।
"Nous venons de finir" means… | "Nous venons de finir" को अर्थ? | We have just finished | We are coming to finish | We will finish | venir de = just done. | venir de = भर्खरै।
Je viens de ___ mes clés. | = | perdre | perdu | perds | The second verb rests in its dictionary form. | दोस्रो क्रिया मूल रूपमा।`),
      },
    ],
  },
  {
    id: 'avenir', emoji: '🔮', en: 'Future, wishes and time', np: 'भविष्य, इच्छा र अवधि',
    topics: [
      {
        id: 'futur-simple', emoji: '🚀', fr: 'Le futur simple', en: 'The future: I will…', np: 'भविष्यत् काल',
        what: t('One word that means "will + verb". Use it for promises, plans, forecasts and formal texts.', '"-नेछु" भन्ने एउटै शब्द। वाचा, योजना, मौसम र औपचारिक लेखमा।'),
        formula: lines(`parler#v + ai#a = je parlerai#v
être#v → ser#v + ai#a = je serai#v`),
        how: texts(`Keep the whole verb: parler-, finir-. For -re verbs drop the e: attendr-. | पूरा क्रिया राख्नुहोस्: parler-, finir-। -re को e हटाउनुहोस्: attendr-।
Add -ai, -as, -a, -ons, -ez, -ont. | -ai, -as, -a, -ons, -ez, -ont थप्नुहोस्।
Learn the irregular stems: ser- (être), aur- (avoir), ir- (aller), fer- (faire), viendr-, pourr-, devr-, voudr-, verr-. | अनियमित मूल: ser- (être), aur- (avoir), ir- (aller), fer- (faire), viendr-, pourr-, devr-, voudr-, verr-।`),
        why: t('Long ago people said "to speak I have" for "I must speak later". The two words joined: parler + ai. So the endings are simply avoir.', 'पहिले "बोल्नु मसँग छ" (पछि बोल्नुपर्छ) भनिन्थ्यो। दुई शब्द जोडिए: parler + ai। त्यसैले अन्त्य avoir नै हो।'),
        table: rows(`je serai | I will be | म हुनेछु
tu auras | you will have | तिमीसँग हुनेछ
il ira | he will go | ऊ जानेछ
nous ferons | we will do | हामी गर्नेछौँ
vous pourrez | you will be able to | तपाईं सक्नुहुनेछ
ils viendront | they will come | उनीहरू आउनेछन्`),
        ex: rows(`Je vous appellerai demain. | I will call you tomorrow. | म भोलि तपाईंलाई फोन गर्नेछु।
Il neigera ce soir à Québec. | It will snow tonight in Québec. | आज साँझ क्युबेकमा हिउँ पर्नेछ।
Quand j'aurai mon diplôme, je chercherai un emploi. | When I have my diploma, I will look for a job. | डिप्लोमा पाएपछि म काम खोज्नेछु।
Un jour, nous serons citoyens canadiens. | One day we will be Canadian citizens. | एक दिन हामी क्यानडाका नागरिक हुनेछौँ।`),
        pic: { k: 'machine', rows: [['parler', 'ai', 'je parlerai'], ['finir', 'as', 'tu finiras'], ['ser-', 'a', 'il sera'], ['ir-', 'ons', 'nous irons']] },
        memo: t('There is always an R before the ending: R for "Rocket" 🚀. No r, no future.', 'अन्त्यअघि सधैँ R हुन्छ: "Rocket" 🚀 को R। r छैन भने भविष्य छैन।'),
        tips: texts(`Near and sure → je vais partir. Later, a promise or a text → je partirai. | नजिक र पक्का → je vais partir। पछि, वाचा वा लेख → je partirai।
After quand about the future, French uses the future too: quand tu arriveras (English: when you arrive). | भविष्यका कुरामा quand पछि पनि भविष्यत्: quand tu arriveras।
After si, never the future: si tu viens, je cuisinerai. | si पछि कहिल्यै भविष्यत् होइन: si tu viens, je cuisinerai।`),
        wrong: wrong(`Je serai aller | J'irai | One verb is enough: the future is one word. | एउटै शब्द पुग्छ।
Si tu viendras | Si tu viens | si + present, then the future. | si + वर्तमान, अनि भविष्यत्।`),
        quiz: quiz(`Demain, il ___ beau. | = | fera | faira | faire | faire → fer-. | faire → fer-।
Which letter comes before every future ending? | हरेक भविष्यत् अन्त्यअघि कुन अक्षर? | r | s | t | parleRai, seRai, iRai. | parleRai, seRai, iRai सबैमा r।
S'il pleut, je ___ à la maison. | = | resterai | restais | rester | si + present → future. | si + वर्तमान → भविष्यत्।`),
      },
      {
        id: 'conditionnel', emoji: '🎩', fr: 'Le conditionnel de politesse', en: 'Polite requests: I would like…', np: 'शिष्ट अनुरोध',
        what: t('je voudrais, je pourrais, vous devriez: the forms that make a request or advice polite.', 'je voudrais, je pourrais, vous devriez: अनुरोध वा सल्लाह शिष्ट बनाउने रूप।'),
        formula: lines(`voudr#v + ais#a = je voudrais#v
pourr#v + iez#a = vous pourriez#v
future stem#v + imparfait ending#a`),
        how: texts(`Take the future stem: voudr-, pourr-, devr-, aimer-, ser-, aur-. | भविष्यत्को मूल लिनुहोस्: voudr-, pourr-, devr-, aimer-, ser-, aur-।
Add the imparfait endings: -ais, -ais, -ait, -ions, -iez, -aient. | imparfait का अन्त्य थप्नुहोस्: -ais, -ais, -ait, -ions, -iez, -aient।
Ask: Pourriez-vous… ? Wish: Je voudrais… Advise: Vous devriez… | अनुरोध: Pourriez-vous… ? इच्छा: Je voudrais… सल्लाह: Vous devriez…`),
        why: t('It is half future, half past, so it is not quite real. This distance leaves the other person free to say no, and that feels polite. English does the same: can → could, will → would.', 'आधा भविष्यत्, आधा भूत, त्यसैले पूरै वास्तविक होइन। यो दूरीले अर्कोलाई "हुँदैन" भन्ने छुट दिन्छ, त्यसैले शिष्ट लाग्छ। अङ्ग्रेजी: can → could।'),
        table: rows(`je voudrais | I would like | मलाई … चाहिएको थियो
j'aimerais | I would love to | म … चाहन्थेँ
vous pourriez | you could | तपाईं सक्नुहुन्थ्यो कि
tu devrais | you should | तिमीले … गर्नुपर्छ
il faudrait | it would be necessary | … गर्नुपर्ने थियो
ce serait | it would be | … हुने थियो`),
        ex: rows(`Je voudrais prendre rendez-vous, s'il vous plaît. | I would like to make an appointment, please. | मलाई समय लिनु थियो।
Pourriez-vous m'aider ? | Could you help me? | मलाई मद्दत गर्न सक्नुहुन्छ कि?
Vous devriez voir un médecin. | You should see a doctor. | तपाईंले डाक्टरलाई देखाउनुपर्छ।
J'aimerais travailler à temps plein. | I would like to work full time. | म पूरा समय काम गर्न चाहन्छु।`),
        pic: { k: 'scale', rows: [['+', 'Pourriez-vous m\'aider ?', 'very polite', 'धेरै शिष्ट'], ['=', "Vous pouvez m'aider ?", 'normal', 'सामान्य'], ['−', 'Aidez-moi !', 'direct', 'सीधा']] },
        memo: t('Conditional = future engine 🚀 + past wheels 🎞️. The r from the future, the -ais from the imparfait: voudR + AIS.', 'conditionnel = भविष्यत्को इन्जिन 🚀 + भूतको पाङ्ग्रा 🎞️: voudR + AIS।'),
        tips: texts(`Three sentences cover most offices: Je voudrais…, Pourriez-vous…, Est-ce qu'il serait possible de… | कार्यालयमा तीन वाक्य पुग्छ: Je voudrais…, Pourriez-vous…, Est-ce qu'il serait possible de…
In the TEF speaking and writing tasks, use at least two of these. | TEF बोल्ने र लेख्ने काममा कम्तीमा दुईटा प्रयोग गर्नुहोस्।`),
        wrong: wrong(`Je veux un rendez-vous. | Je voudrais un rendez-vous. | je veux sounds like a child's demand. | je veux जिद्दीजस्तो सुनिन्छ।
je voudrai | je voudrais | With s it is polite; without s it is the future. | s सहित शिष्ट; s बिना भविष्यत्।`),
        quiz: quiz(`The most polite question is… | सबैभन्दा शिष्ट प्रश्न? | Pourriez-vous répéter ? | Répétez ! | Tu répètes ? | pourriez = could you. | pourriez = सक्नुहुन्थ्यो कि।
Tu ___ te reposer. (advice) | = | devrais | devait | devez | devrais = you should. | devrais = गर्नुपर्छ (सल्लाह)।
The conditional uses the stem of the… | conditionnel मा कुन कालको मूल? | future | present | past participle | Future stem + imparfait endings. | भविष्यत्को मूल + imparfait का अन्त्य।`),
      },
      {
        id: 'durees', emoji: '⏳', fr: 'Depuis, pendant, il y a', en: 'Since, for, ago', np: 'देखि, सम्म, अघि',
        what: t('Three small words place an action in time: still going on, finished with a length, or some time ago.', 'तीन साना शब्दले समय बताउँछन्: अझै चलिरहेको, यति समयसम्म, यति अघि।'),
        formula: lines(`J'habite ici#v + depuis#x + deux ans#n
J'ai habité là#v + pendant#x + deux ans#n
Je suis arrivé#v + il y a#x + deux ans#n`),
        how: texts(`depuis + present: it started before and it is still true. | depuis + वर्तमान: पहिले सुरु, अझै जारी।
pendant + passé composé: it lasted, and it is finished. | pendant + passé composé: यति समय चल्यो, सकियो।
il y a + passé composé: a point in the past, "ago". | il y a + passé composé: विगतको बिन्दु, "अघि"।
dans + future: a point ahead, "in two days". | dans + भविष्यत्: अगाडिको बिन्दु, "दुई दिनमा"।`),
        why: t('French asks one question: is it still true now? If yes, the verb stays in the present, even when English says "have lived". Nepali agrees: दुई वर्षदेखि बस्छु / बस्दै छु.', 'फ्रेन्चले एउटै प्रश्न सोध्छ: अहिले पनि साँचो हो? हो भने क्रिया वर्तमानमै रहन्छ। नेपालीमा पनि: दुई वर्षदेखि बस्दै छु।'),
        table: rows(`depuis lundi | since Monday | सोमबारदेखि
depuis trois mois | for three months (still) | तीन महिनादेखि
pendant une heure | for an hour (finished) | एक घण्टासम्म
il y a cinq ans | five years ago | पाँच वर्षअघि
dans dix minutes | in ten minutes | दस मिनेटमा`),
        ex: rows(`J'apprends le français depuis six mois. | I have been learning French for six months. | म छ महिनादेखि फ्रेन्च सिक्दै छु।
J'ai travaillé à Dubaï pendant trois ans. | I worked in Dubai for three years. | मैले तीन वर्षसम्म दुबईमा काम गरेँ।
Je suis arrivée il y a deux ans. | I arrived two years ago (woman). | म दुई वर्षअघि आएँ।
Le train part dans cinq minutes. | The train leaves in five minutes. | रेल पाँच मिनेटमा छुट्छ।`),
        pic: { k: 'icons', items: [['➡️', 'depuis', 'starts, still going', 'सुरु भयो, जारी'], ['↔️', 'pendant', 'start and end', 'सुरु र अन्त्य'], ['📍⬅️', 'il y a', 'a point behind', 'पछाडिको बिन्दु'], ['➡️📍', 'dans', 'a point ahead', 'अगाडिको बिन्दु']] },
        memo: t('depuis is an arrow →, pendant is a box ▭, il y a is a pin 📍.', 'depuis तीर →, pendant बाकस ▭, il y a पिन 📍।'),
        tips: texts(`The interview question "Depuis quand êtes-vous au Canada ?" needs the present: Je suis au Canada depuis 2023. | "Depuis quand êtes-vous au Canada ?" को जवाफ वर्तमानमा: Je suis au Canada depuis 2023।
Do not use pour for past time: say pendant deux ans. | विगतको अवधिमा pour होइन: pendant deux ans।`),
        wrong: wrong(`J'ai habité ici depuis 2020. | J'habite ici depuis 2020. | You still live here, so use the present. | अझै बस्नुहुन्छ, त्यसैले वर्तमान।
Je suis arrivé deux ans il y a. | Je suis arrivé il y a deux ans. | il y a comes before the time. Nepali puts अघि after. | il y a समयअगाडि आउँछ, नेपालीको "अघि" पछाडि।`),
        quiz: quiz(`Je travaille ici ___ janvier. | = | depuis | pendant | il y a | Present tense and still true. | वर्तमान र अझै जारी।
J'ai étudié ___ deux heures, puis j'ai dormi. | = | pendant | depuis | dans | It lasted two hours and finished. | दुई घण्टा चलेर सकियो।
"Three weeks ago" = | "तीन हप्ताअघि" = | il y a trois semaines | trois semaines il y a | depuis trois semaines | il y a goes first. | il y a पहिले आउँछ।`),
      },
    ],
  },
  {
    id: 'remplacer', emoji: '🔁', en: 'Replace words and join sentences', np: 'शब्द बदल्ने र वाक्य जोड्ने',
    topics: [
      {
        id: 'cod', emoji: '🎯', fr: 'Le, la, les : les pronoms directs', en: 'Him, her, it, them', np: 'उसलाई, त्यसलाई (direct)',
        what: t('To avoid repeating a person or thing, replace it with me, te, le, la, nous, vous, les, placed before the verb.', 'व्यक्ति वा वस्तु नदोहोर्याउन me, te, le, la, nous, vous, les राखिन्छ, क्रियाअगाडि।'),
        formula: lines(`Je#s + vois#v + Paul#n → Je#s + le#x + vois#v
Je#s + ne#x + le#x + vois#v + pas#x`),
        how: texts(`Find the noun that comes right after the verb with no preposition: je vois Paul. | क्रियापछि preposition बिना आउने नाम खोज्नुहोस्: je vois Paul।
Choose le (m), la (f), les (many), or l' before a vowel. | le (पु.), la (स्त्री.), les (धेरै), स्वरअगाडि l'।
Move it just before the verb: je le vois. | क्रियाको ठीक अगाडि सार्नुहोस्: je le vois।
With two verbs, put it before the second: je vais le voir. | दुई क्रिया भए दोस्रोअगाडि: je vais le voir।`),
        why: t('What is already known is light, and French puts light words before the verb. The new, heavy information stays at the end. Nepali order helps you: म उसलाई देख्छु also has the object before the verb.', 'थाहा भइसकेको कुरा हलुका हुन्छ, र फ्रेन्चले हलुका शब्द क्रियाअगाडि राख्छ। नेपाली क्रम मिल्छ: म उसलाई देख्छु।'),
        table: rows(`Tu me vois ? | Do you see me? | तिमी मलाई देख्छौ?
Je t'appelle. | I'll call you. | म तिमीलाई फोन गर्छु।
Je le connais. | I know him / it. | म उसलाई चिन्छु।
Je la prends. | I'll take it (feminine). | म यो लिन्छु।
Il nous invite. | He invites us. | ऊ हामीलाई बोलाउँछ।
Je les achète. | I'll buy them. | म ती किन्छु।`),
        ex: rows(`Ce manteau est beau, je le prends. | This coat is nice, I'll take it. | यो कोट राम्रो छ, म लिन्छु।
Tes clés ? Je ne les trouve pas. | Your keys? I can't find them. | तिम्रा साँचा? मैले भेटिनँ।
Votre dossier, nous l'avons reçu. | Your file, we have received it. | तपाईंको फाइल हामीले पायौँ।
Je vais la voir demain. | I am going to see her tomorrow. | म भोलि उसलाई भेट्न जान्छु।`),
        pic: { k: 'machine', rows: [['Je prends', 'le manteau', 'Je le prends'], ['Je connais', 'Maya', 'Je la connais'], ['J\'achète', 'les pommes', 'Je les achète']] },
        memo: t('The pronoun is a small child: it always wants to sit in front, next to the driver (the verb).', 'सर्वनाम सानो बच्चाजस्तै हो: सधैँ अगाडि, चालक (क्रिया) को छेउमा बस्न चाहन्छ।'),
        tips: texts(`Same words as the articles: le, la, les. Before a noun they are articles, before a verb they are pronouns. | article कै शब्द: नामअगाडि article, क्रियाअगाडि सर्वनाम।
In a shop, "Je le prends" or "Je la prends" is all you need to buy. | पसलमा किन्न "Je le prends" वा "Je la prends" पुग्छ।`),
        wrong: wrong(`Je vois le. | Je le vois. | The pronoun goes before the verb. | सर्वनाम क्रियाअगाडि।
Je le vais voir. | Je vais le voir. | With two verbs, it sits before the one it belongs to. | दुई क्रिया भए आफ्नो क्रियाअगाडि।`),
        quiz: quiz(`Tu connais Sara ? Oui, je ___ connais. | = | la | le | les | Sara is a woman here: la. | Sara महिला: la।
Which order is right? | कुन क्रम सही? | Je ne le vois pas. | Je le ne vois pas. | Je ne vois le pas. | ne + pronoun + verb + pas. | ne + सर्वनाम + क्रिया + pas।
Les billets ? Je vais ___ acheter. | = | les | le | lui | Several tickets: les. | धेरै टिकट: les।`),
      },
      {
        id: 'coi', emoji: '📨', fr: 'Lui et leur : les pronoms indirects', en: 'To him, to her, to them', np: 'उसलाई, उनीहरूलाई (à सँग)',
        what: t('When the verb needs à + a person (parler à, téléphoner à, donner à), replace it with lui (one) or leur (many).', 'क्रियालाई à + व्यक्ति चाहिए (parler à, téléphoner à, donner à) lui (एक) वा leur (धेरै) राखिन्छ।'),
        formula: lines(`Je#s + parle#v + à Maya#n → Je#s + lui#x + parle#v
Je#s + parle#v + à mes parents#n → Je#s + leur#x + parle#v`),
        how: texts(`Look for à + a person after the verb. | क्रियापछि à + व्यक्ति खोज्नुहोस्।
One person, man or woman → lui. Several people → leur. | एक जना, पुरुष वा महिला → lui। धेरै → leur।
me, te, nous, vous do not change: il me parle. | me, te, nous, vous बदलिँदैनन्: il me parle।
Place it before the verb, like le and la. | le, la जस्तै क्रियाअगाडि।`),
        why: t('In "to Maya", the à is a delivery sign: something goes to Maya. lui and leur already have this à inside, so you never say it again.', '"Maya लाई" को à डेलिभरी चिन्ह हो: केही कुरा मायातिर जान्छ। lui र leur भित्रै à छ, फेरि भन्नु पर्दैन।'),
        table: rows(`parler à → Je lui parle. | I speak to him / her. | म उसँग बोल्छु।
téléphoner à → Je lui téléphone. | I phone him / her. | म उसलाई फोन गर्छु।
donner à → Je leur donne… | I give them… | म उनीहरूलाई … दिन्छु।
répondre à → Il me répond. | He answers me. | ऊ मलाई जवाफ दिन्छ।
demander à → Je vous demande… | I ask you… | म तपाईंलाई … सोध्छु।`),
        ex: rows(`Je lui ai envoyé un message. | I sent him / her a message. | मैले उसलाई सन्देश पठाएँ।
Nous leur écrivons chaque mois. | We write to them every month. | हामी उनीहरूलाई हरेक महिना लेख्छौँ।
Le propriétaire ne m'a pas répondu. | The landlord did not answer me. | घरधनीले मलाई जवाफ दिएनन्।
Tu peux lui expliquer le problème ? | Can you explain the problem to him / her? | तिमी उसलाई समस्या बुझाउन सक्छौ?`),
        pic: { k: 'tree', q: { en: 'Is there à before the person?', np: 'व्यक्तिअगाडि à छ?' }, branches: [{ on: { en: 'No → le, la, les', np: 'छैन → le, la, les' }, fr: 'Je la vois.', ex: 'voir Maya' }, { on: { en: 'Yes → lui, leur', np: 'छ → lui, leur' }, fr: 'Je lui parle.', ex: 'parler à Maya' }] },
        memo: t('📨 = à. If you could post something to the person, use lui / leur. If you only look at them, use le / la.', '📨 = à। व्यक्तितिर केही "पठाइन्छ" भने lui / leur। हेरिन्छ मात्र भने le / la।'),
        tips: texts(`Be careful: Nepali uses -लाई for both. The French verb decides, so learn it with its à: téléphoner à, répondre à, demander à. | होस गर्नुहोस्: नेपालीमा दुवै "-लाई"। फ्रेन्च क्रियाले तय गर्छ, त्यसैले à सँगै सिक्नुहोस्।
leur before a verb never takes s: je leur parle. leurs with s is "their" before a noun. | क्रियाअगाडि leur मा s लाग्दैन। leurs (s सहित) नामअगाडि "उनीहरूका"।`),
        wrong: wrong(`Je la téléphone. | Je lui téléphone. | It is téléphoner à. | téléphoner à हो।
Je leurs parle. | Je leur parle. | No s before a verb. | क्रियाअगाडि s हुँदैन।`),
        quiz: quiz(`Tu parles à tes voisins ? Oui, je ___ parle. | = | leur | les | lui | à + several people. | à + धेरै व्यक्ति।
Je vois Maya → Je ___ vois. | = | la | lui | leur | voir has no à. | voir मा à छैन।
Je téléphone au médecin → Je ___ téléphone. | = | lui | le | leur | téléphoner à, one person. | téléphoner à, एक जना।`),
      },
      {
        id: 'y-en', emoji: '🪄', fr: 'Y et en', en: 'The pronouns y and en', np: 'सर्वनाम y र en',
        what: t('y replaces a place or à + a thing ("there"). en replaces de + a thing or a quantity ("some, of it").', 'y ले ठाउँ वा à + वस्तु ("त्यहाँ") र en ले de + वस्तु वा मात्रा ("त्यसको, केही") जनाउँछ।'),
        formula: lines(`Je vais#v + à la banque#n → J'#s + y#x + vais#v
Je veux#v + du café#n → J'#s + en#x + veux#v
J'ai#v + deux enfants#n → J'#s + en#x + ai deux#v`),
        how: texts(`See à, en, dans, chez + a place? Use y: j'y vais. | à, en, dans, chez + ठाउँ? y: j'y vais।
See du, de la, des, de? Use en: j'en veux. | du, de la, des, de? en: j'en veux।
See a number? Use en and keep the number: j'en ai deux. | सङ्ख्या छ? en राखेर सङ्ख्या पनि राख्नुहोस्: j'en ai deux।
Both go before the verb: je n'y vais pas, je n'en veux pas. | दुवै क्रियाअगाडि: je n'y vais pas, je n'en veux pas।`),
        why: t('Le and la can only replace a naked noun. When a noun wears à or de, French needs a word that swallows both. y swallows à + thing, en swallows de + thing.', 'le र la ले एक्लो नाम मात्र बदल्छन्। नामसँग à वा de भए दुवै निल्ने शब्द चाहिन्छ। y ले à + वस्तु, en ले de + वस्तु निल्छ।'),
        table: rows(`J'y vais. | I am going there. | म त्यहाँ जान्छु।
J'y pense. | I am thinking about it. | म त्यसबारे सोच्छु।
J'en veux. | I want some. | मलाई चाहिन्छ (केही)।
J'en ai trois. | I have three (of them). | मसँग तीनवटा छन्।
Il n'y en a plus. | There is none left. | अब बाँकी छैन।`),
        ex: rows(`Tu vas au travail en métro ? Non, j'y vais à pied. | Do you go to work by metro? No, I walk there. | तिमी मेट्रोमा काममा जान्छौ? होइन, हिँडेर जान्छु।
Vous avez des enfants ? Oui, j'en ai deux. | Do you have children? Yes, I have two. | तपाईंका छोराछोरी छन्? छन्, दुई जना।
Du lait ? Il n'y en a plus. | Milk? There is none left. | दूध? सकियो।
J'habite à Laval et j'y travaille aussi. | I live in Laval and I work there too. | म लाभालमा बस्छु र त्यहीँ काम पनि गर्छु।`),
        pic: { k: 'machine', rows: [['à + 🏦', '🪄', "y : J'y vais"], ['du + ☕', '🪄', "en : J'en veux"], ['2 + 👧', '🪄', "en : J'en ai deux"]] },
        memo: t('Y looks like a road that splits: a place. EN is a basket: quantities go in it.', 'Y बाटो छुट्टिने चिन्हजस्तो: ठाउँ। EN टोकरी हो: मात्रा त्यसमा।'),
        tips: texts(`You already know both: il y a and "je m'en vais" (I am leaving). | दुवै चिनिसक्नुभयो: il y a र "je m'en vais" (म जान्छु)।
For people after à, use lui / leur, not y. | à पछि व्यक्ति भए y होइन lui / leur।`),
        wrong: wrong(`J'ai deux. | J'en ai deux. | A number cannot stand alone after the verb. | क्रियापछि सङ्ख्या एक्लै बस्दैन।
Je vais y. | J'y vais. | y goes before the verb. | y क्रियाअगाडि।`),
        quiz: quiz(`Tu vas à Montréal ? Oui, j'___ vais samedi. | = | y | en | la | à + place = y. | à + ठाउँ = y।
Tu veux du thé ? Oui, j'___ veux bien. | = | en | y | le | du = de + le, so en. | du = de + le, त्यसैले en।
Combien de frères as-tu ? | "तिम्रा कति दाजुभाइ?" को सही जवाफ: | J'en ai trois. | J'ai trois. | J'y ai trois. | en + number. | en + सङ्ख्या।`),
      },
      {
        id: 'relatifs', emoji: '🔗', fr: 'Qui, que, où', en: 'Who, that, where: joining sentences', np: 'जो, जसलाई, जहाँ',
        what: t('qui, que and où glue two short sentences into one longer, better sentence.', 'qui, que, où ले दुई छोटा वाक्यलाई एउटा राम्रो लामो वाक्य बनाउँछन्।'),
        formula: lines(`l'ami#n + qui#x + parle#v
l'ami#n + que#x + je#s + vois#v
la ville#n + où#x + j'#s + habite#v`),
        how: texts(`qui is followed by a verb: it is the subject. L'homme qui travaille ici. | qui पछि क्रिया: कर्ता हो। L'homme qui travaille ici।
que is followed by a subject + verb: it is the object. Le film que j'aime. | que पछि कर्ता + क्रिया: कर्म हो। Le film que j'aime।
où is for a place or a moment: la ville où j'habite, le jour où je suis arrivé. | où ठाउँ वा समयका लागि: la ville où j'habite, le jour où je suis arrivé।
que becomes qu' before a vowel. qui never changes. | स्वरअगाडि que → qu'। qui कहिल्यै बदलिँदैन।`),
        why: t('Nepali puts the description before the noun: यहाँ काम गर्ने मानिस. French puts the noun first and hooks the description behind it, so it needs a hook. The shape of the hook shows who does the action.', 'नेपालीमा वर्णन नामअगाडि आउँछ: यहाँ काम गर्ने मानिस। फ्रेन्चमा नाम पहिले, वर्णन पछाडि झुन्डिन्छ, त्यसैले अङ्कुश चाहिन्छ। अङ्कुशको रूपले काम कसले गर्‍यो देखाउँछ।'),
        table: rows(`la femme qui parle | the woman who is speaking | बोल्दै गरेकी महिला
la femme que je connais | the woman I know | मैले चिनेकी महिला
le quartier où j'habite | the area where I live | म बस्ने टोल
le jour où il est né | the day he was born | ऊ जन्मेको दिन
le livre qu'elle lit | the book she is reading | उसले पढ्दै गरेको किताब`),
        ex: rows(`J'ai un collègue qui parle népalais. | I have a colleague who speaks Nepali. | मेरो नेपाली बोल्ने सहकर्मी छ।
Le logement que nous visitons est petit. | The flat we are visiting is small. | हामीले हेर्दै गरेको घर सानो छ।
C'est la clinique où travaille ma sœur. | It is the clinic where my sister works. | यो मेरी दिदीबहिनीले काम गर्ने क्लिनिक हो।
Le français est une langue que j'adore. | French is a language that I love. | फ्रेन्च मलाई मन पर्ने भाषा हो।`),
        pic: { k: 'tree', q: { en: 'What comes after the gap?', np: 'खाली ठाउँपछि के आउँछ?' }, branches: [{ on: { en: 'a verb → qui', np: 'क्रिया → qui' }, fr: 'qui parle', ex: "l'ami qui parle" }, { on: { en: 'a subject → que', np: 'कर्ता → que' }, fr: 'que je vois', ex: "l'ami que je vois" }, { on: { en: 'a place or time → où', np: 'ठाउँ वा समय → où' }, fr: "où j'habite", ex: "la ville où j'habite" }] },
        memo: t('quI is followed by an actIon (verb). quE is followed by somebody Else (a subject).', 'quI पछि काम (क्रिया)। quE पछि अर्को मान्छे (कर्ता)।'),
        tips: texts(`qui can be a thing too: le bus qui arrive. Do not think "qui = who". | qui वस्तु पनि हुन सक्छ: le bus qui arrive। "qui = को" मात्र नसोच्नुहोस्।
English can drop "that" (the film I like). French never can: le film que j'aime. | अङ्ग्रेजीले that हटाउन सक्छ, फ्रेन्चले que हटाउँदैन।`),
        wrong: wrong(`Le film je regarde | Le film que je regarde | que is obligatory. | que अनिवार्य छ।
La ville qui j'habite | La ville où j'habite | A place where something happens = où. | कुनै काम हुने ठाउँ = où।`),
        quiz: quiz(`Voici le bus ___ va à l'aéroport. | = | qui | que | où | A verb (va) follows. | पछि क्रिया (va) छ।
Le café ___ je bois est froid. | = | que | qui | où | A subject (je) follows. | पछि कर्ता (je) छ।
Le pays ___ je suis né est le Népal. | = | où | que | qui | A place where I was born. | जन्मेको ठाउँ।`),
        more: '/lesson/a1-relatifs',
      },
    ],
  },
  {
    id: 'preciser', emoji: '🔍', en: 'Say it more precisely', np: 'अझ प्रस्ट भन्ने',
    topics: [
      {
        id: 'superlatif', emoji: '🏆', fr: 'Le superlatif', en: 'The most, the least, the best', np: 'सबैभन्दा',
        what: t('Add le, la or les before plus or moins to say "the most" or "the least".', 'plus वा moins अगाडि le, la, les थपेर "सबैभन्दा" भनिन्छ।'),
        formula: lines(`le#x + plus#x + grand#a
la ville#n + la#x + plus#x + chère#a + du Canada#n`),
        how: texts(`Take the comparison: plus grand. | तुलना लिनुहोस्: plus grand।
Add the article that fits the noun: le plus grand, la plus grande, les plus grands. | नामसँग मिल्ने article थप्नुहोस्: le plus grand, la plus grande, les plus grands।
Long adjectives stay after the noun, and the article comes twice: la ville la plus chère. | लामा विशेषण नामपछि, article दुई पटक: la ville la plus chère।
"In" a group is de: du Canada, de la classe. | समूहमा "मा" = de: du Canada, de la classe।
Irregular: bon → le meilleur, bien → le mieux, mauvais → le pire. | अनियमित: bon → le meilleur, bien → le mieux, mauvais → le pire।`),
        why: t('le points to one known thing. "plus grand" only compares; "LE plus grand" points at the single winner. So French needs no new word like English "-est".', 'le ले एउटा निश्चित कुरा देखाउँछ। "plus grand" तुलना मात्र; "LE plus grand" ले विजेतालाई देखाउँछ। त्यसैले नयाँ शब्द चाहिँदैन।'),
        table: rows(`le plus haut | the highest | सबैभन्दा अग्लो
la moins chère | the cheapest (feminine) | सबैभन्दा सस्तो
le meilleur | the best (adjective) | सबैभन्दा राम्रो
le mieux | the best (adverb) | सबैभन्दा राम्ररी
le pire | the worst | सबैभन्दा खराब`),
        ex: rows(`Le mont Everest est le plus haut sommet du monde. | Mount Everest is the highest peak in the world. | सगरमाथा संसारको सबैभन्दा अग्लो शिखर हो।
Toronto est la ville la plus grande du Canada. | Toronto is the biggest city in Canada. | टोरन्टो क्यानडाको सबैभन्दा ठूलो शहर हो।
C'est le forfait le moins cher. | It is the cheapest plan. | यो सबैभन्दा सस्तो प्याकेज हो।
C'est le meilleur restaurant du quartier. | It is the best restaurant in the area. | यो टोलको सबैभन्दा राम्रो रेस्टुरेन्ट हो।`),
        pic: { k: 'scale', rows: [['🥇', 'le plus grand', 'the biggest', 'सबैभन्दा ठूलो'], ['🥈', 'plus grand', 'bigger', 'अझ ठूलो'], ['🥉', 'grand', 'big', 'ठूलो']] },
        memo: t('le is the crown 👑. Put it on plus and it becomes the king: le plus.', 'le मुकुट हो 👑। plus को टाउकोमा राख्दा राजा बन्छ: le plus।'),
        tips: texts(`meilleur goes with a noun, mieux goes with a verb: le meilleur café; il chante le mieux. | meilleur नामसँग, mieux क्रियासँग: le meilleur café; il chante le mieux।
In a TEF opinion, "le plus important, c'est…" is a strong start. | TEF को राय लेख्दा "le plus important, c'est…" राम्रो सुरुवात हो।`),
        wrong: wrong(`le plus bon | le meilleur | bon has its own form. | bon को छुट्टै रूप छ।
la plus grande ville dans le Canada | la plus grande ville du Canada | Use de after a superlative. | superlatif पछि de।`),
        quiz: quiz(`C'est ___ pizza de Montréal. | = | la meilleure | la plus bonne | le mieux | pizza is feminine: la meilleure. | pizza स्त्रीलिङ्ग: la meilleure।
le plus grand pays ___ monde | = | du | dans le | au | Superlative + de: de + le = du. | superlatif + de: du।
"The least expensive" (masculine) = | "सबैभन्दा कम महँगो" (पु.) = | le moins cher | le plus cher | moins cher que | le + moins. | le + moins।`),
      },
      {
        id: 'adverbes', emoji: '🐢', fr: 'Les adverbes : -ment, déjà, encore', en: 'How, how often: adverbs', np: 'क्रियाविशेषण',
        what: t('Adverbs tell how or how often you do something: slowly, often, already. They never change.', 'कसरी वा कति पटक भन्ने शब्द: बिस्तारै, प्रायः, पहिल्यै। कहिल्यै बदलिँदैनन्।'),
        formula: lines(`lent#a → lente#a + ment#x = lentement#o
Je#s + parle#v + souvent#o + français#n`),
        how: texts(`Take the feminine adjective and add -ment: lente → lentement, sérieuse → sérieusement. | स्त्रीलिङ्ग विशेषण + -ment: lente → lentement, sérieuse → sérieusement।
If the masculine ends in a vowel, add -ment to it: vrai → vraiment, facile → facilement. | पुलिङ्ग स्वरमा सकिए त्यसमै: vrai → vraiment, facile → facilement।
-ant and -ent become -amment and -emment, both said "amã": constamment, récemment. | -ant, -ent → -amment, -emment, दुवै "आमाँ": constamment, récemment।
Put the adverb after the verb. In the past, short ones go in the middle: j'ai déjà mangé. | क्रियापछि राख्नुहोस्। भूतकालमा छोटा बीचमा: j'ai déjà mangé।`),
        why: t('-ment comes from Latin mente, "with a … mind". mente was a feminine noun, so the adjective before it had to be feminine too. This is why you start from lente, not lent.', '-ment ल्याटिन mente ("… मनले") बाट आयो। mente स्त्रीलिङ्ग थियो, त्यसैले विशेषण पनि स्त्रीलिङ्ग। त्यसैले lente बाट सुरु हुन्छ, lent बाट होइन।'),
        table: rows(`toujours | always, still | सधैँ, अझै
souvent | often | प्रायः
parfois | sometimes | कहिलेकाहीँ
déjà | already | पहिल्यै
encore | again, still | फेरि, अझै
bien / mal | well / badly | राम्ररी / नराम्ररी
vraiment | really | साँच्चै`),
        ex: rows(`Parlez plus lentement, s'il vous plaît. | Speak more slowly, please. | अलि बिस्तारै बोल्नुहोस्।
J'ai déjà rempli le formulaire. | I have already filled in the form. | मैले फारम भरिसकेँ।
Elle parle bien français. | She speaks French well. | ऊ राम्ररी फ्रेन्च बोल्छे।
Je prends souvent le bus. | I often take the bus. | म प्रायः बस चढ्छु।`),
        pic: { k: 'machine', rows: [['lente', 'ment', 'lentement'], ['facile', 'ment', 'facilement'], ['heureuse', 'ment', 'heureusement']] },
        memo: t('-ment is "-ly" in English and "- री" in Nepali: राम्रो → राम्ररी, bon → bien, lent → lentement.', '-ment = अङ्ग्रेजी -ly = नेपाली "-री": राम्रो → राम्ररी, lent → lentement।'),
        tips: texts(`bon describes a thing, bien describes an action: un bon café; je dors bien. | bon ले वस्तु, bien ले काम: un bon café; je dors bien।
Frequency words raise your writing score fast: toujours, souvent, parfois, rarement, jamais. | बारम्बारता शब्दले लेखाइ चाँडै सुधार्छ: toujours, souvent, parfois, rarement, jamais।`),
        wrong: wrong(`Je souvent mange ici. | Je mange souvent ici. | The adverb comes after the verb, not before as in English. | क्रियाविशेषण क्रियापछि, अङ्ग्रेजीजस्तो अगाडि होइन।
Il parle bon français. | Il parle bien français. | Speaking is an action: bien. | बोल्नु काम हो: bien।`),
        quiz: quiz(`sérieux → | = | sérieusement | sérieuxment | sérieument | Feminine sérieuse + ment. | स्त्रीलिङ्ग sérieuse + ment।
How do you say "I have already eaten"? | "मैले खाइसकेँ" कसरी भन्ने? | J'ai déjà mangé. | J'ai mangé pas. | Je déjà ai mangé. | déjà sits between avoir and the participle. | déjà avoir र participle को बीचमा।
Elle cuisine très ___. | = | bien | bon | bonne | cuisiner is an action. | cuisiner काम हो।`),
      },
      {
        id: 'quelquun-personne', emoji: '👻', fr: "Quelqu'un, personne, rien, jamais", en: 'Someone, nobody, nothing, never', np: 'कोही, कोही पनि, केही, कहिल्यै',
        what: t('Positive and negative pairs: quelqu\'un / personne, quelque chose / rien, toujours / jamais, encore / plus.', 'सकारात्मक र नकारात्मक जोडी: quelqu\'un / personne, quelque chose / rien, toujours / jamais, encore / plus।'),
        formula: lines(`Je#s + ne#x + vois#v + personne#n
Personne#n + ne#x + répond#v
Je#s + n'#x + ai#v + rien#n + vu#a`),
        how: texts(`Keep ne before the verb and change pas to the word you need: je ne mange rien. | क्रियाअगाडि ne राखेर pas को ठाउँमा चाहिने शब्द: je ne mange rien।
personne and rien can also be the subject: Personne ne parle. Rien ne marche. | personne र rien कर्ता पनि हुन्छन्: Personne ne parle। Rien ne marche।
In the past, rien, jamais and plus go in the middle, but personne goes at the end: je n'ai rien vu, je n'ai vu personne. | भूतकालमा rien, jamais, plus बीचमा, personne अन्त्यमा: je n'ai rien vu, je n'ai vu personne।`),
        why: t('Like pas (a step), these words were once positive: personne was "a person" and rien was "a thing". "I do not see a person" slowly became "I see nobody". That is why ne is still needed.', 'pas (पाइला) जस्तै यी शब्द पहिले सकारात्मक थिए: personne = व्यक्ति, rien = वस्तु। "व्यक्ति देख्दिनँ" बाट "कसैलाई देख्दिनँ" भयो। त्यसैले ne अझै चाहिन्छ।'),
        table: rows(`quelqu'un ≠ ne … personne | someone ≠ nobody | कोही ≠ कोही पनि
quelque chose ≠ ne … rien | something ≠ nothing | केही ≠ केही पनि
toujours ≠ ne … jamais | always ≠ never | सधैँ ≠ कहिल्यै
encore ≠ ne … plus | still ≠ no longer | अझै ≠ अब
quelque part ≠ nulle part | somewhere ≠ nowhere | कतै ≠ कतै पनि`),
        ex: rows(`Il y a quelqu'un à la porte. | There is someone at the door. | ढोकामा कोही छ।
Personne ne répond au téléphone. | Nobody answers the phone. | फोन कसैले उठाउँदैन।
Je n'ai rien compris. | I understood nothing. | मैले केही बुझिनँ।
Elle ne travaille plus ici. | She does not work here any more. | ऊ अब यहाँ काम गर्दिन।`),
        pic: { k: 'sandwich', top: 'ne', mid: 'vois', bottom: 'personne / rien' },
        memo: t('Same negation sandwich, new bottom bread: pas, rien, personne, jamais, plus. One slice at a time.', 'उही नकारात्मक स्यान्डविच, तलको पाउरोटी मात्र फरक: pas, rien, personne, jamais, plus। एक पटकमा एउटै।'),
        tips: texts(`Nepali works the same way: केही पनि … -दिनँ uses two parts too. | नेपालीमा पनि दुई भाग हुन्छ: केही पनि … -दिनँ।
Add de + adjective: quelque chose de bon, rien de grave. | de + विशेषण: quelque chose de bon, rien de grave।`),
        wrong: wrong(`Je ne vois pas personne. | Je ne vois personne. | personne replaces pas. | personne ले pas को ठाउँ लिन्छ।
Je n'ai personne vu. | Je n'ai vu personne. | personne goes after the participle. | personne participle पछि।`),
        quiz: quiz(`Je suis seul, il n'y a ___. | = | personne | quelqu'un | pas personne | Alone = nobody. | एक्लै = कोही छैन।
Il ne fume ___. (any more) | Il ne fume ___. (अब) | plus | encore | pas jamais | ne … plus = no longer. | ne … plus = अब उप्रान्त छैन।
Tu as acheté quelque chose ? Non, je n'ai ___ acheté. | = | rien | personne | pas rien | rien sits before the participle. | rien participle अगाडि।`),
      },
    ],
  },
]
