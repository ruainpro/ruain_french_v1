// Ready-made content for the nine starter sections of "My learning" (/my). Their links and lessons come from tutorialLinks.ts.
import { LINK_TOPICS } from './tutorialLinks'
import { rows, texts, type Row, type Text } from './levels/types'

/** Level topics that belong to a section other than Grammar. A finished topic appears there by itself. */
const PLACE: Record<string, string> = {}
const put = (section: string, ids: string) => ids.split(' ').forEach((id) => { PLACE[id] = section })
put('pronunciation', 'alphabet voyelles les-e nasales consonnes graphies sons')
put('spoken', 'rythme')
put('speaking', 'saluer tu-vous survie questions mots-questions conditionnel imperatif')
put('vocabulary', 'nombres heure date meteo pays nationalite avoir-expressions faire')
put('writing', 'connecteurs adverbes')
export const sectionOfTopic = (id: string) => PLACE[id] ?? 'grammar'

export interface Starter { tips: Text[]; remember: Text[]; ex: Row[] }
const s = (tips: string, remember: string, ex: string): Starter => ({ tips: texts(tips), remember: texts(remember), ex: rows(ex) })

export const STARTERS: Record<string, Starter> = {
  pronunciation: s(
    `Listen first, then speak. Your mouth cannot make a sound your ear does not hear. | पहिले सुन्नुहोस्, अनि बोल्नुहोस्। कानले नसुनेको आवाज मुखले बनाउन सक्दैन।
For u, say "ee" and round your lips as if to whistle. | u का लागि "ई" भन्दै ओठ सिट्ठी बजाएजस्तो गोलो पार्नुहोस्।
Record one sentence every week and compare it with the first one. | हरेक हप्ता एउटा वाक्य रेकर्ड गरी पहिलोसँग तुलना गर्नुहोस्।`,
    `Most final consonants are silent: petit, grand, trop. | धेरैजसो अन्तिम व्यञ्जन बोलिँदैन: petit, grand, trop।
Final C, R, F and L are often spoken: avec, hiver, neuf, avril. | अन्तिम C, R, F, L प्रायः बोलिन्छ: avec, hiver, neuf, avril।
A silent letter can wake up before a vowel: les‿amis. | स्वरअघि मौन अक्षर ब्युँझिन सक्छ: les‿amis।`,
    `tu | you (friend) | तिमी
tout | all, everything | सबै
le vent | the wind | हावा
le vin | the wine | वाइन
les amis | the friends | साथीहरू
la rue | the street | सडक`),
  spoken: s(
    `Listen to the same one-minute clip three times: once for the idea, once for words, once with the text. | एक मिनेटको एउटै क्लिप तीनपटक सुन्नुहोस्: विचार, शब्द, अनि पाठसहित।
Repeat aloud half a second behind the speaker. This is called shadowing. | बोल्नेभन्दा आधा सेकेन्ड पछि दोहोर्‍याउनुहोस्। यसलाई shadowing भनिन्छ।
Do not stop at an unknown word. Catch who, where and when first. | नजानेको शब्दमा नरोकिनुहोस्। पहिले को, कहाँ, कहिले समात्नुहोस्।`,
    `In speech, "ne" often disappears: je sais pas. | बोल्दा "ne" प्रायः हराउँछ: je sais pas।
"On" usually means "we" in conversation. | कुराकानीमा "on" को अर्थ प्रायः "हामी" हुन्छ।
Understand the short forms, but write the full forms in the exam. | छोटो रूप बुझ्नुहोस्, तर परीक्षामा पूरा रूप लेख्नुहोस्।`,
    `On y va ? | Shall we go? | जाऔँ?
Ça marche. | OK, that works. | हुन्छ।
Pas de problème. | No problem. | केही समस्या छैन।
Je ne sais pas. | I don't know. | मलाई थाहा छैन।
À tout à l'heure ! | See you in a while! | एकछिनमा भेटौँला!
Vous pouvez répéter ? | Can you repeat? | दोहोर्‍याउन सक्नुहुन्छ?`),
  grammar: s(
    `Learn a rule from one short sentence you can say about yourself. | आफ्नोबारे भन्न मिल्ने एउटा छोटो वाक्यबाट नियम सिक्नुहोस्।
Learn être, avoir, aller and faire first. They are inside most sentences. | पहिले être, avoir, aller, faire सिक्नुहोस्। धेरै वाक्यमा यिनै हुन्छन्।
Keep a list of your own mistakes here and read it before you write. | आफ्ना गल्तीको सूची यहीँ राख्नुहोस् र लेख्नुअघि पढ्नुहोस्।`,
    `The verb comes after the subject, not at the end as in Nepali. | क्रिया कर्तापछि आउँछ, नेपालीमा जस्तो अन्त्यमा होइन।
Age, hunger, cold and fear use avoir, not être. | उमेर, भोक, जाडो र डरमा être होइन avoir लाग्छ।
After pas, un / une / des / du become de: je n'ai pas de voiture. | pas पछि un / une / des / du, de हुन्छ: je n'ai pas de voiture।`,
    `J'ai trente ans. | I am thirty years old. | म तीस वर्षको भएँ।
Je suis fatigué. | I am tired. | म थाकेको छु।
Je n'ai pas de voiture. | I don't have a car. | मसँग गाडी छैन।
Nous allons au travail. | We are going to work. | हामी काममा जाँदै छौँ।
Elle est arrivée hier. | She arrived yesterday. | उनी हिजो आइपुगिन्।
Il fait froid aujourd'hui. | It is cold today. | आज जाडो छ।`),
  vocabulary: s(
    `Always save a noun with its article: la table, not table. | नाम सधैँ article सहित राख्नुहोस्: table होइन, la table।
Save small groups of words from one place: the bank, the clinic, the bus. | एउटै ठाउँका शब्द सँगै राख्नुहोस्: बैंक, क्लिनिक, बस।
Ten words you can use are better than fifty you only recognise. | चिनेका पचासभन्दा प्रयोग गर्न सक्ने दश शब्द राम्रा।`,
    `Words ending in -tion are almost always feminine: la question. | -tion मा सकिने शब्द प्रायः सधैँ स्त्रीलिङ्गी: la question।
False friends: "la librairie" is a bookshop, not a library. | झुक्याउने शब्द: "la librairie" पुस्तक पसल हो, पुस्तकालय होइन।
Test yourself before you look at the answer. | उत्तर हेर्नुअघि आफैँलाई जाँच्नुहोस्।`,
    `le rendez-vous | the appointment | भेट्ने समय
la caisse | the checkout | पैसा तिर्ने ठाउँ
l'horaire | the schedule | समयतालिका
le loyer | the rent | घरभाडा
la facture | the bill | बिल
l'arrêt d'autobus | the bus stop | बस बिसौनी`),
  reading: s(
    `Read the title, picture and numbers first. Then guess the subject. | पहिले शीर्षक, चित्र र अंक हेर्नुहोस्। अनि विषय अनुमान गर्नुहोस्।
Read the question before the text in an exam. | परीक्षामा पाठभन्दा पहिले प्रश्न पढ्नुहोस्।
Read once without a dictionary. Look up only words that appear twice. | पहिले शब्दकोशबिना पढ्नुहोस्। दुईपटक आएका शब्द मात्र खोज्नुहोस्।`,
    `Many words look like English: information, important, possible. | धेरै शब्द अंग्रेजीजस्तै देखिन्छन्: information, important, possible।
"Mais", "pourtant" and "cependant" announce the opposite idea. | "mais", "pourtant", "cependant" पछि उल्टो विचार आउँछ।
An answer that copies the text word for word can be a trap. | पाठबाट हुबहु सारिएको उत्तर जाल हुन सक्छ।`,
    `ouvert | open | खुला
fermé | closed | बन्द
interdit | forbidden | निषेध
gratuit | free of charge | निःशुल्क
l'entrée | the entrance | प्रवेशद्वार
la sortie | the exit | निकास`),
  writing: s(
    `Write five short correct sentences before you try a long one. | लामो वाक्यअघि पाँच छोटा सही वाक्य लेख्नुहोस्।
Check in this order: verbs, then articles, then accents. | यो क्रममा जाँच्नुहोस्: क्रिया, article, अनि accent।
Copy one good model letter here and change the details. | एउटा राम्रो नमुना पत्र यहाँ राखेर विवरण फेर्नुहोस्।`,
    `Plan: greeting, reason, details, thanks, closing. | योजना: अभिवादन, कारण, विवरण, धन्यवाद, अन्त्य।
Use "vous" for an office, "tu" for a friend. Never mix them. | कार्यालयलाई "vous", साथीलाई "tu"। कहिल्यै नमिसाउनुहोस्।
Link ideas with d'abord, ensuite, mais, donc, enfin. | विचार d'abord, ensuite, mais, donc, enfin ले जोड्नुहोस्।`,
    `Je vous écris pour demander un rendez-vous. | I am writing to ask for an appointment. | भेट्ने समय माग्न म तपाईंलाई लेख्दै छु।
Merci de votre aide. | Thank you for your help. | सहयोगका लागि धन्यवाद।
Cordialement, | Kind regards, | सादर,
D'abord, je travaille. | First, I work. | पहिला, म काम गर्छु।
Ensuite, je prépare le repas. | Then I prepare the meal. | त्यसपछि म खाना बनाउँछु।
J'attends votre réponse. | I am waiting for your reply. | म तपाईंको जवाफ पर्खिरहेको छु।`),
  speaking: s(
    `Learn whole sentences, then change one word. | पूरै वाक्य सिक्नुहोस्, अनि एउटा शब्द फेर्नुहोस्।
Talk to yourself for one minute a day about what you are doing. | दिनमा एक मिनेट आफूले गर्दै गरेको कामबारे आफैँसँग बोल्नुहोस्।
Slow and clear is better than fast and broken. | छिटो र अस्पष्टभन्दा बिस्तारै र स्पष्ट राम्रो।`,
    `Start with "Bonjour" before any question in a shop or office. | पसल वा कार्यालयमा प्रश्नअघि "Bonjour" भन्नुहोस्।
"Je voudrais" is polite. "Je veux" can sound rude. | "Je voudrais" विनम्र हो। "Je veux" रुखो सुनिन सक्छ।
When you need time, say "Alors…" or "Voyons…". | सोच्न समय चाहिँदा "Alors…" वा "Voyons…" भन्नुहोस्।`,
    `Je voudrais prendre rendez-vous. | I would like to make an appointment. | म भेट्ने समय लिन चाहन्छु।
Est-ce que je peux payer par carte ? | Can I pay by card? | के म कार्डले तिर्न सक्छु?
Pouvez-vous parler plus lentement ? | Can you speak more slowly? | अलि बिस्तारै बोल्न सक्नुहुन्छ?
Je ne comprends pas. | I don't understand. | मैले बुझिनँ।
À mon avis, c'est une bonne idée. | In my opinion, it is a good idea. | मेरो विचारमा यो राम्रो हो।
Où est la station de métro ? | Where is the metro station? | मेट्रो स्टेसन कहाँ छ?`),
  exam: s(
    `Practise with a clock, not only with a book. | किताबले मात्र होइन, घडी राखेर अभ्यास गर्नुहोस्।
After each test, save here the three mistakes that cost you most. | हरेक परीक्षापछि सबैभन्दा महँगा तीन गल्ती यहाँ राख्नुहोस्।
Check the official TEF or TCF site for the rules before you book. | दर्ता गर्नुअघि TEF वा TCF को आधिकारिक साइटमा नियम हेर्नुहोस्।`,
    `The four skills count separately: listening, reading, writing, speaking. | चारै सीप छुट्टाछुट्टै गनिन्छ: सुनाइ, पढाइ, लेखाइ, बोलाइ।
Answer the task that is asked, not the one you prepared. | तयार गरेको होइन, सोधिएको कुराको उत्तर दिनुहोस्।
Keep two minutes at the end to check your writing. | लेखाइ जाँच्न अन्त्यमा दुई मिनेट राख्नुहोस्।`,
    `Je suis d'accord avec cette idée. | I agree with this idea. | म यो विचारसँग सहमत छु।
Je ne suis pas d'accord. | I don't agree. | म सहमत छैन।
Par exemple, | For example, | उदाहरणका लागि,
En conclusion, | In conclusion, | अन्त्यमा,
D'un côté, c'est pratique. | On one hand, it is practical. | एकातिर, यो सजिलो छ।
De l'autre, c'est cher. | On the other hand, it is expensive. | अर्कोतिर, यो महँगो छ।`),
  canada: s(
    `Change your phone or bank app to French for one week. | एक हप्ता फोन वा बैंकको एप फ्रेन्चमा राख्नुहोस्।
Read the French side of food boxes and signs. | खानेकुराका बट्टा र सूचनाको फ्रेन्च भाग पढ्नुहोस्।
Save here the real sentences you hear at work or in an office. | काम वा कार्यालयमा सुनेका साँचा वाक्य यहाँ राख्नुहोस्।`,
    `Québec: déjeuner is breakfast, dîner is lunch, souper is the evening meal. | क्युबेक: déjeuner बिहानको, dîner दिउँसोको, souper बेलुकाको खाना।
In Québec, "Bienvenue" can also answer "Merci". | क्युबेकमा "Merci" को जवाफमा पनि "Bienvenue" भनिन्छ।
Weekend is "la fin de semaine" in Québec and "le week-end" in France. | सप्ताहान्त क्युबेकमा "la fin de semaine", फ्रान्समा "le week-end"।`,
    `la fin de semaine | the weekend (Québec) | सप्ताहान्त
le dépanneur | the corner store (Québec) | नजिकको पसल
le courriel | the email | इमेल
la résidence permanente | permanent residence | स्थायी बसोबास
la carte d'assurance maladie | the health card | स्वास्थ्य कार्ड
le permis de conduire | the driver's licence | सवारी चालक अनुमति`),
}

export const READY = LINK_TOPICS
