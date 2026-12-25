// TEF / TCF exam simulator content: listening (CO) and reading (CE) items in the real exam style
// (French question, 4 French answers, difficulty rising A1 → C1), plus writing (EE) and speaking (EO) tasks.
// Every item explains WHY the answer is right and WHICH trap the wrong answers set: that is how you learn from a mock.
import type { Text } from './syllabus'

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1'
export type TestId = 'tcf' | 'tef'

/** One multiple-choice exam item (listening or reading). */
export interface McqItem {
  id: string
  level: Cefr
  /** Where you are / what you hear or read (shown in English / Nepali). */
  context: Text
  /** Listening: lines read aloud one after another ("— " marks a new speaker). */
  audio?: string[]
  /** Reading: the document. */
  doc?: { kind: 'notice' | 'sms' | 'ad' | 'email' | 'article' | 'letter' | 'forum'; title?: string; body: string; from?: string }
  question: string
  questionT: Text
  options: string[]
  answer: number
  why: Text
  trap: Text
}

export const CO_ITEMS: McqItem[] = [
  {
    id: 'co1', level: 'A1',
    context: { en: 'A voicemail from a friend.', np: 'साथीको भ्वाइसमेल।' },
    audio: ['Bonjour, c’est Marie. Je t’appelle pour ce soir. Le restaurant, c’est à vingt heures, pas à dix-neuf heures. À ce soir !'],
    question: 'À quelle heure est le rendez-vous ?', questionT: { en: 'At what time is the meeting?', np: 'भेट कति बजे हो?' },
    options: ['À 19 h', 'À 20 h', 'À 21 h', 'À 10 h'], answer: 1,
    why: { en: '« à vingt heures, pas à dix-neuf heures »: 20 h is confirmed.', np: '« vingt heures, pas dix-neuf heures »: २० बजे पक्का।' },
    trap: { en: 'Negation trap: 19 h is also said, but with « pas ». Always listen for what is cancelled.', np: 'नकारात्मक जाल: १९ बजे पनि भनिन्छ, तर « pas » सँग। के रद्द भयो सधैं सुन्नुहोस्।' },
  },
  {
    id: 'co2', level: 'A1',
    context: { en: 'An announcement at a train station.', np: 'रेल स्टेसनको सूचना।' },
    audio: ['Mesdames et messieurs, le train numéro quatre mille cinq cent douze, à destination de Lyon, partira de la voie sept. Je répète : voie sept.'],
    question: 'De quelle voie part le train ?', questionT: { en: 'From which platform does the train leave?', np: 'रेल कुन प्लेटफर्मबाट छुट्छ?' },
    options: ['Voie 4', 'Voie 5', 'Voie 7', 'Voie 12'], answer: 2,
    why: { en: '« partira de la voie sept », repeated at the end.', np: '« voie sept », अन्त्यमा फेरि दोहोर्याइएको।' },
    trap: { en: 'Number trap: the train number (4512) contains 4, 5 and 12. Know WHICH number the question asks for before you listen.', np: 'संख्या जाल: रेल नम्बर (4512) मा 4, 5 र 12 छन्। सुन्नुअघि कुन संख्या सोधिएको हो थाहा पाउनुहोस्।' },
  },
  {
    id: 'co3', level: 'A2',
    context: { en: 'At the market.', np: 'बजारमा।' },
    audio: ['— Bonjour, je voudrais un kilo de pommes, s’il vous plaît.', '— Voilà. Avec ceci ?', '— Non, c’est tout. Ça fait combien ?', '— Trois euros cinquante.'],
    question: 'Combien paie la cliente ?', questionT: { en: 'How much does the customer pay?', np: 'ग्राहकले कति तिर्छिन्?' },
    options: ['3,15 €', '3,50 €', '5,30 €', '13,50 €'], answer: 1,
    why: { en: '« trois euros cinquante » = 3 € 50.', np: '« trois euros cinquante » = ३ यूरो ५०।' },
    trap: { en: 'Close numbers: cinquante (50) vs quinze (15) vs treize (13). Train numbers daily in the Number lab.', np: 'मिल्दाजुल्दा संख्या: cinquante (५०), quinze (१५), treize (१३)। संख्या प्रयोगशालामा दिनहुँ अभ्यास गर्नुहोस्।' },
  },
  {
    id: 'co4', level: 'A2',
    context: { en: 'A weather forecast on the radio.', np: 'रेडियोमा मौसम पूर्वानुमान।' },
    audio: ['Demain, à Montréal, il va pleuvoir le matin, mais le soleil reviendra l’après-midi. Les températures seront douces : quinze degrés.'],
    question: 'Quel temps fera-t-il demain après-midi ?', questionT: { en: 'What will the weather be tomorrow afternoon?', np: 'भोलि दिउँसो मौसम कस्तो हुन्छ?' },
    options: ['Il pleuvra.', 'Il fera beau.', 'Il neigera.', 'Il fera très froid.'], answer: 1,
    why: { en: '« le soleil reviendra l’après-midi »: sun = il fera beau (synonym, not the same words).', np: '« le soleil reviendra l’après-midi »: घाम = il fera beau (समानार्थी)।' },
    trap: { en: '« mais » signals a change. Rain is the MORNING. The question asks about the afternoon.', np: '« mais » ले परिवर्तन देखाउँछ। पानी बिहान हो; प्रश्न दिउँसोको हो।' },
  },
  {
    id: 'co5', level: 'A2',
    context: { en: 'A message from a medical clinic.', np: 'क्लिनिकबाट सन्देश।' },
    audio: ['Bonjour madame Sharma, ici le cabinet du docteur Tremblay. Votre rendez-vous de jeudi est annulé. Le docteur vous propose vendredi à onze heures. Merci de nous rappeler pour confirmer.'],
    question: 'Que doit faire madame Sharma ?', questionT: { en: 'What must Mrs Sharma do?', np: 'श्रीमती शर्माले के गर्नुपर्छ?' },
    options: ['Aller chez le médecin jeudi.', 'Rappeler le cabinet.', 'Envoyer un courriel.', 'Attendre un autre appel.'], answer: 1,
    why: { en: '« Merci de nous rappeler pour confirmer » = please call us back to confirm.', np: '« Merci de nous rappeler » = कृपया फेरि फोन गर्नुहोस्।' },
    trap: { en: 'Thursday is mentioned, but « annulé » (cancelled). A word you hear is not automatically the answer.', np: 'बिहीबार भनिन्छ, तर « annulé » (रद्द)। सुनिएको शब्द नै उत्तर हुँदैन।' },
  },
  {
    id: 'co6', level: 'B1',
    context: { en: 'Two colleagues talking at work.', np: 'कामको ठाउँमा दुई सहकर्मीको कुरा।' },
    audio: ['— Tu as vu le courriel du directeur ? La réunion d’équipe est déplacée.', '— Encore ? Elle n’est plus lundi ?', '— Non, elle aura lieu mercredi, parce que lundi, c’est férié.'],
    question: 'Pourquoi la réunion a-t-elle changé de jour ?', questionT: { en: 'Why did the meeting change day?', np: 'बैठकको दिन किन बदलियो?' },
    options: ['Le directeur est malade.', 'Lundi est un jour férié.', 'L’équipe est en vacances.', 'La salle n’est pas libre.'], answer: 1,
    why: { en: 'The reason comes after « parce que »: « lundi, c’est férié » (public holiday).', np: 'कारण « parce que » पछि आउँछ: सोमबार बिदा।' },
    trap: { en: '« Encore ? » shows surprise, not a reason. For "Pourquoi" questions, wait for parce que / car / à cause de.', np: '« Encore ? » आश्चर्य हो, कारण होइन। "Pourquoi" प्रश्नमा parce que / car / à cause de पर्खनुहोस्।' },
  },
  {
    id: 'co7', level: 'B1',
    context: { en: 'A local radio report.', np: 'स्थानीय रेडियो रिपोर्ट।' },
    audio: ['Depuis l’ouverture de la nouvelle piste cyclable, le nombre de cyclistes a doublé dans le quartier. Les commerçants, qui avaient peur de perdre des clients, constatent au contraire une hausse de leurs ventes.'],
    question: 'Quelle est la situation des commerçants aujourd’hui ?', questionT: { en: 'What is the shopkeepers’ situation today?', np: 'आज पसलेहरूको अवस्था कस्तो छ?' },
    options: ['Ils ont peur de perdre des clients.', 'Ils vendent plus qu’avant.', 'Ils veulent fermer la piste.', 'Ils ont doublé leurs prix.'], answer: 1,
    why: { en: '« une hausse de leurs ventes » = their sales went up → they sell more.', np: '« une hausse de leurs ventes » = बिक्री बढ्यो।' },
    trap: { en: 'Tense trap: « avaient peur » is the PAST fear; « au contraire » says the opposite happened. "Doublé" is about cyclists, not prices.', np: 'काल जाल: « avaient peur » पहिलेको डर हो; « au contraire » ले उल्टो भयो भन्छ। "Doublé" साइकलको हो, मूल्यको होइन।' },
  },
  {
    id: 'co8', level: 'B1',
    context: { en: 'An announcement at the public library.', np: 'सार्वजनिक पुस्तकालयको सूचना।' },
    audio: ['La bibliothèque sera exceptionnellement fermée samedi pour des travaux. Les livres empruntés peuvent être déposés dans la boîte de retour située à l’entrée, vingt-quatre heures sur vingt-quatre.'],
    question: 'Que peut-on faire samedi ?', questionT: { en: 'What can you do on Saturday?', np: 'शनिबार के गर्न सकिन्छ?' },
    options: ['Emprunter des livres.', 'Rendre des livres dans la boîte.', 'Participer aux travaux.', 'Lire sur place.'], answer: 1,
    why: { en: 'The return box works « 24 heures sur 24 », even when the library is closed. Déposer = rendre.', np: 'फिर्ता बाकस २४ घण्टा खुला। Déposer = rendre (फिर्ता गर्नु)।' },
    trap: { en: '« empruntés » (borrowed) appears in the audio, so option A looks familiar. But the library is closed: you cannot borrow.', np: '« empruntés » अडियोमा छ, त्यसैले A चिनेजस्तो लाग्छ। तर पुस्तकालय बन्द छ।' },
  },
  {
    id: 'co9', level: 'B2',
    context: { en: 'A woman gives her opinion in a radio debate.', np: 'रेडियो बहसमा एक महिलाको विचार।' },
    audio: ['Le télétravail, je n’y suis pas opposée, loin de là. Mais il faut reconnaître qu’à force de travailler seul chez soi, on perd ce contact informel avec les collègues, ces petites discussions à la machine à café où naissent souvent les meilleures idées.'],
    question: 'Quelle est sa position sur le télétravail ?', questionT: { en: 'What is her position on remote work?', np: 'घरबाट काममा उनको धारणा के हो?' },
    options: ['Elle le rejette complètement.', 'Elle l’apprécie, mais voit un inconvénient.', 'Elle le trouve parfait.', 'Elle n’a pas d’opinion.'], answer: 1,
    why: { en: '« je n’y suis pas opposée, loin de là » = I’m not against it at all. Then « Mais… » = one drawback.', np: '« pas opposée, loin de là » = म विरोधमा पटक्कै छैन। अनि « Mais… » = एउटा बेफाइदा।' },
    trap: { en: 'Nuance trap: B2 answers are rarely 100 % for or against. Words like « complètement », « parfait », « jamais » are often wrong.', np: 'सूक्ष्मता जाल: B2 उत्तर विरलै पूरै पक्ष वा विपक्ष हुन्छ। « complètement », « parfait » प्रायः गलत।' },
  },
  {
    id: 'co10', level: 'B2',
    context: { en: 'A news report about a study.', np: 'एउटा अध्ययनबारे समाचार।' },
    audio: ['Selon une étude publiée hier, près d’un Canadien sur trois déclare se sentir seul au moins une fois par semaine. Les chercheurs soulignent que ce phénomène touche davantage les jeunes adultes que les personnes âgées, contrairement aux idées reçues.'],
    question: 'Qu’est-ce qui est surprenant dans cette étude ?', questionT: { en: 'What is surprising in this study?', np: 'यो अध्ययनमा अचम्मको कुरा के हो?' },
    options: ['Un tiers des Canadiens se sentent seuls chaque jour.', 'Les jeunes adultes sont plus touchés que les personnes âgées.', 'Les personnes âgées sont les plus seules.', 'La solitude a disparu.'], answer: 1,
    why: { en: '« contrairement aux idées reçues » = contrary to common belief. That is the surprise: young adults are MORE affected.', np: '« contrairement aux idées reçues » = आम धारणाविपरीत। युवा बढी प्रभावित: यही अचम्म।' },
    trap: { en: 'Detail trap: « une fois par semaine », not « chaque jour ». One wrong detail makes the whole answer wrong.', np: 'विवरण जाल: « हप्तामा एक पटक », « हरेक दिन » होइन। एउटा गलत विवरणले पूरै उत्तर गलत।' },
  },
  {
    id: 'co11', level: 'B2',
    context: { en: 'An expert on food waste.', np: 'खाना खेर जाने विषयका विज्ञ।' },
    audio: ['Nous avons beau multiplier les campagnes de sensibilisation, le gaspillage alimentaire ne recule pas. Ce n’est donc pas l’information qui manque, mais plutôt les solutions concrètes, comme des portions adaptées dans les restaurants.'],
    question: 'Selon lui, qu’est-ce qui manque ?', questionT: { en: 'According to him, what is missing?', np: 'उनका अनुसार के कमी छ?' },
    options: ['Des campagnes d’information.', 'Des solutions pratiques.', 'Des restaurants.', 'De la nourriture.'], answer: 1,
    why: { en: '« Ce n’est pas X, mais plutôt Y » → the answer is always Y: solutions concrètes = solutions pratiques.', np: '« Ce n’est pas X, mais plutôt Y » → उत्तर सधैं Y।' },
    trap: { en: '« avoir beau + infinitive » = "even though we…, it doesn’t work". Campaigns exist already; they are not what is missing.', np: '« avoir beau » = "जतिसुकै… गरे पनि"। अभियान छन्, कमी तिनको होइन।' },
  },
  {
    id: 'co12', level: 'C1',
    context: { en: 'A report on a minimum wage increase.', np: 'न्यूनतम ज्याला वृद्धिबारे रिपोर्ट।' },
    audio: ['Si la mesure a été saluée par les associations, certains économistes se montrent plus réservés : à leurs yeux, une hausse aussi brutale du salaire minimum risquerait de freiner les embauches dans les petites entreprises.'],
    question: 'Que pensent certains économistes ?', questionT: { en: 'What do some economists think?', np: 'केही अर्थशास्त्री के सोच्छन्?' },
    options: ['La mesure est excellente.', 'La hausse pourrait réduire les embauches.', 'Les associations ont tort.', 'Le salaire minimum doit baisser.'], answer: 1,
    why: { en: '« risquerait de freiner les embauches » = could slow down hiring.', np: '« freiner les embauches » = भर्ना घटाउन सक्छ।' },
    trap: { en: '« Si… » at the start of a sentence can mean "although". The praise (saluée) is from the associations, not the economists.', np: 'वाक्यको सुरुमा « Si… » को अर्थ "यद्यपि" हुन सक्छ। प्रशंसा संस्थाहरूको हो।' },
  },
]

export const CE_ITEMS: McqItem[] = [
  {
    id: 'ce1', level: 'A1',
    context: { en: 'A sign at the entrance of a swimming pool.', np: 'पौडी पोखरीको ढोकामा सूचना।' },
    doc: { kind: 'notice', title: 'PISCINE MUNICIPALE', body: 'Horaires\nDu lundi au vendredi : 7 h – 21 h\nSamedi : 9 h – 18 h\nFermée le dimanche' },
    question: 'Quel jour la piscine est-elle fermée ?', questionT: { en: 'Which day is the pool closed?', np: 'पोखरी कुन दिन बन्द हुन्छ?' },
    options: ['Le lundi', 'Le samedi', 'Le dimanche', 'Le vendredi'], answer: 2,
    why: { en: '« Fermée le dimanche ».', np: '« Fermée le dimanche » = आइतबार बन्द।' },
    trap: { en: 'Easy questions come first: answer them in under 30 seconds and save time for the hard ones.', np: 'सजिला प्रश्न सुरुमा आउँछन्: ३० सेकेन्डभित्र सकेर गाह्रोका लागि समय बचाउनुहोस्।' },
  },
  {
    id: 'ce2', level: 'A1',
    context: { en: 'A text message.', np: 'एउटा SMS।' },
    doc: { kind: 'sms', from: 'Kevin', body: 'Salut Priya ! Je suis en retard, le bus est en panne 😩 Commence à manger sans moi, j’arrive dans 30 minutes.' },
    question: 'Pourquoi Kevin est-il en retard ?', questionT: { en: 'Why is Kevin late?', np: 'केभिन किन ढिला भयो?' },
    options: ['Il travaille.', 'Son bus a un problème.', 'Il est malade.', 'Il mange au restaurant.'], answer: 1,
    why: { en: '« le bus est en panne » = the bus broke down → a problem with the bus.', np: '« en panne » = बिग्रियो → बसमा समस्या।' },
    trap: { en: '« manger » is in the text, but it is Priya who eats. Check WHO does the action.', np: '« manger » पाठमा छ, तर खाने प्रिया हो। काम कसले गर्छ जाँच्नुहोस्।' },
  },
  {
    id: 'ce3', level: 'A2',
    context: { en: 'An apartment advertisement in Québec.', np: 'क्युबेकको अपार्टमेन्ट विज्ञापन।' },
    doc: { kind: 'ad', title: 'À LOUER – 4 ½ à Laval', body: 'Proche métro Montmorency. 1 250 $/mois, chauffage et eau chaude inclus. Électricité non incluse. Animaux non acceptés. Libre le 1er juillet.\nTél. : 514 555-0198' },
    question: 'Qu’est-ce qui est compris dans le loyer ?', questionT: { en: 'What is included in the rent?', np: 'भाडामा के समावेश छ?' },
    options: ['L’électricité', 'Le chauffage et l’eau chaude', 'Le stationnement', 'Les meubles'], answer: 1,
    why: { en: '« chauffage et eau chaude inclus ». Compris = inclus (synonym).', np: '« inclus » = « compris » (समानार्थी)।' },
    trap: { en: '« Électricité » appears, but with « non incluse ». In Québec, a "4 ½" = 2 bedrooms + living room + kitchen + bathroom (the ½).', np: '« Électricité » छ, तर « non incluse »। क्युबेकमा "4 ½" = २ शयनकक्ष + बैठक + भान्सा + बाथरुम।' },
  },
  {
    id: 'ce4', level: 'A2',
    context: { en: 'An email from a new employer.', np: 'नयाँ रोजगारदाताको इमेल।' },
    doc: { kind: 'email', title: 'Objet : Votre premier jour', from: 'Julie Gagnon, Ressources humaines', body: 'Bonjour Ramesh,\nNous sommes heureux de vous accueillir lundi prochain. Merci de vous présenter à la réception à 8 h 30 avec une pièce d’identité et votre numéro d’assurance sociale (NAS). Le dîner est offert par l’entreprise le premier jour.\nCordialement,' },
    question: 'Que doit apporter Ramesh ?', questionT: { en: 'What must Ramesh bring?', np: 'रमेशले के ल्याउनुपर्छ?' },
    options: ['Son dîner', 'Une pièce d’identité et son NAS', 'Un ordinateur', 'Une lettre de recommandation'], answer: 1,
    why: { en: '« vous présenter… avec une pièce d’identité et votre NAS ».', np: '« पहिचानपत्र र NAS लिएर आउनुहोस् »।' },
    trap: { en: 'In Québec « dîner » = lunch (and here it is offered, so don’t bring it). Déjeuner = breakfast, souper = dinner.', np: 'क्युबेकमा « dîner » = दिउँसोको खाना (यहाँ कम्पनीले दिन्छ)। Déjeuner = बिहानको खाना, souper = बेलुकीको।' },
  },
  {
    id: 'ce5', level: 'A2',
    context: { en: 'A sign at a walk-in clinic.', np: 'वाक-इन क्लिनिकको सूचना।' },
    doc: { kind: 'notice', title: 'CLINIQUE SANS RENDEZ-VOUS', body: 'Ouverte de 8 h à 20 h.\nPrésentez-vous avec votre carte d’assurance maladie.\nLes patients sont vus par ordre de priorité, et non par ordre d’arrivée.' },
    question: 'Comment les patients sont-ils reçus ?', questionT: { en: 'How are patients seen?', np: 'बिरामीलाई कसरी हेरिन्छ?' },
    options: ['Avec un rendez-vous.', 'Selon l’urgence de leur cas.', 'Dans l’ordre d’arrivée.', 'Seulement le matin.'], answer: 1,
    why: { en: '« par ordre de priorité » = the most urgent first.', np: '« ordre de priorité » = सबैभन्दा जरुरी पहिले।' },
    trap: { en: '« et non par ordre d’arrivée » negates option C, which copies the words of the text. Copied words = suspicious.', np: '« et non » ले C लाई अस्वीकार गर्छ, जसले पाठकै शब्द सार्छ। सारिएका शब्द = शंकास्पद।' },
  },
  {
    id: 'ce6', level: 'B1',
    context: { en: 'A notice in an apartment building.', np: 'अपार्टमेन्ट भवनको सूचना।' },
    doc: { kind: 'notice', title: 'Avis aux résidents', body: 'En raison de travaux de peinture, l’utilisation des ascenseurs sera interdite du 3 au 5 mai, de 9 h à 16 h. Nous vous prions de prévoir vos déménagements en dehors de ces périodes.\nMerci de votre compréhension.\nLa gestion' },
    question: 'Que demande la gestion aux résidents ?', questionT: { en: 'What does the management ask residents?', np: 'व्यवस्थापनले बासिन्दालाई के भन्छ?' },
    options: ['De peindre leur appartement.', 'D’éviter de déménager pendant les travaux.', 'D’utiliser l’ascenseur le matin.', 'De quitter l’immeuble.'], answer: 1,
    why: { en: '« prévoir vos déménagements en dehors de ces périodes » = plan your moves outside these times.', np: '« en dehors de ces périodes » = यो समयभन्दा बाहिर।' },
    trap: { en: 'Option C: "the morning" sounds possible, but from 9 h the elevator is forbidden. Check every detail against the text.', np: 'C: "बिहान" सम्भव लाग्छ, तर ९ बजेदेखि लिफ्ट निषेध। हरेक विवरण पाठसँग जाँच्नुहोस्।' },
  },
  {
    id: 'ce7', level: 'B1',
    context: { en: 'A short newspaper article.', np: 'छोटो पत्रिका लेख।' },
    doc: { kind: 'article', title: 'Vacances : le Québec d’abord', body: 'De plus en plus de familles québécoises choisissent de passer leurs vacances près de chez elles. Selon les spécialistes du tourisme, ce choix ne s’explique pas seulement par le prix de l’essence : beaucoup de voyageurs disent aussi vouloir découvrir leur propre région et réduire leur impact sur l’environnement.' },
    question: 'Pourquoi les familles restent-elles près de chez elles ?', questionT: { en: 'Why do families stay close to home?', np: 'परिवारहरू किन घर नजिकै बस्छन्?' },
    options: ['Uniquement à cause du prix de l’essence.', 'Pour plusieurs raisons, dont l’environnement.', 'Parce que les hôtels sont fermés.', 'Parce qu’elles n’aiment pas voyager.'], answer: 1,
    why: { en: '« ne… pas seulement » = not only → several reasons (price, region, environment).', np: '« pas seulement » = मात्र होइन → धेरै कारण।' },
    trap: { en: '« Uniquement » (only) directly contradicts « pas seulement ». Extreme words (uniquement, toujours, jamais) are often traps.', np: '« Uniquement » ले « pas seulement » को विरोध गर्छ। चरम शब्द प्रायः जाल।' },
  },
  {
    id: 'ce8', level: 'B1',
    context: { en: 'A message on a forum about night work.', np: 'राती कामबारे फोरममा सन्देश।' },
    doc: { kind: 'forum', from: 'Aïcha, infirmière', body: 'Je travaille de nuit dans un hôpital depuis cinq ans. Au début, c’était difficile, surtout pour dormir le jour. Aujourd’hui, je ne changerais pour rien au monde : l’ambiance est plus calme et l’équipe est très soudée.' },
    question: 'Que pense Aïcha de son travail de nuit aujourd’hui ?', questionT: { en: 'What does Aïcha think of night work today?', np: 'आइशा आज राती कामबारे के सोच्छिन्?' },
    options: ['Elle veut changer d’horaire.', 'Elle l’aime beaucoup.', 'Elle dort mal.', 'Elle le trouve trop calme.'], answer: 1,
    why: { en: '« je ne changerais pour rien au monde » = I wouldn’t change it for anything.', np: '« pour rien au monde » = संसारमा केही दिए पनि बदल्दिनँ।' },
    trap: { en: 'Time trap: « Au début » (at the beginning) vs « Aujourd’hui ». Sleep problems were in the past.', np: 'समय जाल: « Au début » बनाम « Aujourd’hui »। निद्राको समस्या पहिले थियो।' },
  },
  {
    id: 'ce9', level: 'B2',
    context: { en: 'An article about reading and health.', np: 'पढाइ र स्वास्थ्यबारे लेख।' },
    doc: { kind: 'article', title: 'Lire pour moins stresser ?', body: 'Longtemps considérée comme un simple loisir, la lecture est aujourd’hui étudiée pour ses effets sur la santé mentale. Plusieurs recherches suggèrent qu’une demi-heure de lecture par jour réduirait le stress de manière significative. Les auteurs restent toutefois prudents : ces résultats, obtenus sur de petits groupes, devront être confirmés.' },
    question: 'Comment les chercheurs présentent-ils leurs résultats ?', questionT: { en: 'How do the researchers present their results?', np: 'अनुसन्धानकर्ताले नतिजा कसरी प्रस्तुत गर्छन्?' },
    options: ['Comme définitivement prouvés.', 'Avec prudence : ils doivent être confirmés.', 'Comme faux.', 'Comme sans intérêt.'], answer: 1,
    why: { en: '« restent toutefois prudents… devront être confirmés ».', np: '« prudents… devront être confirmés » = सावधान, पुष्टि हुन बाँकी।' },
    trap: { en: 'The conditional « réduirait » = "might reduce" (not proven). The conditional in news = information not yet certain.', np: 'Conditionnel « réduirait » = "घटाउन सक्छ" (प्रमाणित होइन)।' },
  },
  {
    id: 'ce10', level: 'B2',
    context: { en: 'A reader’s letter to a newspaper.', np: 'पत्रिकालाई पाठकको पत्र।' },
    doc: { kind: 'letter', from: 'Un usager de la ligne 45', body: 'Monsieur le rédacteur,\nVotre article du 12 mars affirmait que les transports en commun de notre ville étaient « parmi les plus efficaces du pays ». Usager quotidien de la ligne 45, je me permets d’en douter : retards répétés, autobus bondés, aucune information en cas d’annulation… J’invite vos journalistes à faire le trajet avec moi un lundi matin.' },
    question: 'Quel est le but de cette lettre ?', questionT: { en: 'What is the purpose of this letter?', np: 'यो पत्रको उद्देश्य के हो?' },
    options: ['Remercier le journal.', 'Contester une affirmation du journal.', 'Demander un emploi de journaliste.', 'Annoncer un nouvel horaire.'], answer: 1,
    why: { en: '« je me permets d’en douter » + a list of problems = he disagrees with (contests) the article.', np: '« je me permets d’en douter » + समस्याको सूची = लेखको विरोध।' },
    trap: { en: 'The final invitation is ironic: "come and see for yourself". Purpose questions: ask "why did the author write this?"', np: 'अन्तिम निम्तो व्यंग्य हो। उद्देश्य प्रश्नमा सोध्नुहोस्: "लेखकले किन लेख्यो?"' },
  },
  {
    id: 'ce11', level: 'B2',
    context: { en: 'A short local news item.', np: 'छोटो स्थानीय समाचार।' },
    doc: { kind: 'article', body: 'Le conseil municipal a finalement renoncé à son projet de stationnement souterrain, jugé trop coûteux par une majorité de citoyens consultés.' },
    question: 'Qu’a fait le conseil municipal ?', questionT: { en: 'What did the city council do?', np: 'नगर परिषद्ले के गर्यो?' },
    options: ['Il a commencé le stationnement.', 'Il a abandonné le projet.', 'Il a augmenté le budget.', 'Il a consulté un architecte.'], answer: 1,
    why: { en: '« renoncer à » = to give up → abandonner.', np: '« renoncer à » = छोड्नु → abandonner।' },
    trap: { en: 'Key verbs decide the answer: renoncer, refuser, reporter (postpone), annuler. Learn them as a group.', np: 'मुख्य क्रियाले उत्तर तय गर्छ: renoncer, refuser, reporter, annuler। समूहमा सिक्नुहोस्।' },
  },
  {
    id: 'ce12', level: 'C1',
    context: { en: 'An opinion article about training.', np: 'तालिमबारे विचार लेख।' },
    doc: { kind: 'article', body: 'Loin d’être un luxe réservé aux grandes entreprises, la formation continue s’impose désormais comme une nécessité pour les PME, contraintes de s’adapter à des technologies qui évoluent plus vite que jamais.' },
    question: 'Selon l’auteur, la formation continue est…', questionT: { en: 'According to the author, ongoing training is…', np: 'लेखकका अनुसार निरन्तर तालिम…' },
    options: ['un luxe pour les grandes entreprises.', 'devenue indispensable, même pour les petites entreprises.', 'inutile pour les PME.', 'moins importante qu’avant.'], answer: 1,
    why: { en: '« s’impose comme une nécessité pour les PME » (PME = small and medium businesses).', np: '« nécessité pour les PME » = साना तथा मझौला उद्योगका लागि आवश्यक।' },
    trap: { en: '« Loin d’être X » = "far from being X" → it is NOT X. Option A copies X word for word.', np: '« Loin d’être X » = X होइन। A ले X शब्दशः सार्छ।' },
  },
]

/* ───────────── Writing (Expression écrite) ───────────── */

export interface WritingChecks {
  /** Message / letter: needs a greeting and a closing */
  letter?: boolean
  register: 'tu' | 'vous' | 'any'
  /** Story in the past (TEF A, TCF task 2) */
  past?: boolean
  /** Must give an opinion */
  opinion?: boolean
  paragraphs: number
  connectors: number
}

export interface WritingTask {
  id: string
  test: TestId
  label: Text
  minutes: number
  min: number
  max: number
  prompt: string
  promptT: Text
  /** Extra documents to read first (TCF task 3) */
  docs?: { from: string; body: string }[]
  plan: Text[]
  checks: WritingChecks
  model: string
}

export const EE_TASKS: WritingTask[] = [
  {
    id: 'tcf-t1-invite', test: 'tcf', label: { en: 'TCF · Task 1 · Message to a friend', np: 'TCF · काम १ · साथीलाई सन्देश' }, minutes: 10, min: 60, max: 120,
    prompt: 'Vous venez d’emménager dans un nouvel appartement. Écrivez un message à votre ami(e) pour l’inviter à une fête chez vous. Décrivez votre appartement et donnez les informations nécessaires (date, heure, adresse, comment venir).',
    promptT: { en: 'You have just moved. Write to a friend inviting them to a party: describe the apartment and give date, time, address and how to get there.', np: 'भर्खर सर्नुभयो। साथीलाई पार्टीमा बोलाउनुहोस्: अपार्टमेन्टको वर्णन, मिति, समय, ठेगाना र कसरी आउने।' },
    plan: [
      { en: 'Greeting for a friend: Salut + name ! (tu all the way).', np: 'साथीलाई अभिवादन: Salut + नाम ! (पूरै tu)।' },
      { en: '2 sentences describing the apartment (size, light, balcony, neighbourhood).', np: 'अपार्टमेन्टबारे २ वाक्य (आकार, उज्यालो, बालकनी, छिमेक)।' },
      { en: 'All 4 facts: date + time + address + how to come. Tick them off.', np: 'चारै तथ्य: मिति + समय + ठेगाना + कसरी आउने।' },
      { en: 'Ask for an answer, then close: À samedi ! / Bises,', np: 'जवाफ माग्नुहोस्, अनि बिदा: À samedi ! / Bises,' },
    ],
    checks: { letter: true, register: 'tu', paragraphs: 3, connectors: 2 },
    model: 'Salut Julie !\n\nÇa y est, j’ai enfin déménagé ! Mon nouvel appartement est au troisième étage, près du parc La Fontaine. Il est petit mais très lumineux, avec un grand salon et un balcon où on peut manger dehors.\n\nPour fêter ça, j’organise une petite fête samedi prochain, le 14 juin, à partir de 19 h. L’adresse : 245, rue Rachel Est, appartement 8. Le plus simple, c’est de prendre le métro jusqu’à la station Mont-Royal, puis de marcher dix minutes.\n\nTu peux venir avec ton copain, bien sûr ! Réponds-moi avant jeudi, s’il te plaît.\n\nÀ samedi !\nAnil',
  },
  {
    id: 'tcf-t1-complaint', test: 'tcf', label: { en: 'TCF · Task 1 · Message to a company', np: 'TCF · काम १ · कम्पनीलाई सन्देश' }, minutes: 10, min: 60, max: 120,
    prompt: 'Vous avez acheté un article en ligne, mais il ne fonctionne pas. Écrivez un message au service client : décrivez le problème et dites ce que vous souhaitez.',
    promptT: { en: 'You bought something online and it doesn’t work. Write to customer service: describe the problem and say what you want.', np: 'अनलाइन किनेको सामान चल्दैन। ग्राहक सेवालाई लेख्नुहोस्: समस्या र तपाईं के चाहनुहुन्छ।' },
    plan: [
      { en: 'Formal greeting: Madame, Monsieur, (vous all the way).', np: 'औपचारिक अभिवादन: Madame, Monsieur, (पूरै vous)।' },
      { en: 'Facts: what, when, order number.', np: 'तथ्य: के, कहिले, अर्डर नम्बर।' },
      { en: 'Describe the problem precisely (2 sentences).', np: 'समस्या ठ्याक्कै बताउनुहोस् (२ वाक्य)।' },
      { en: 'Polite request with the conditional: Je souhaiterais… / Pourriez-vous… ?', np: 'Conditionnel सहित शिष्ट अनुरोध: Je souhaiterais… / Pourriez-vous… ?' },
      { en: 'Formal closing: Je vous remercie par avance… Cordialement,', np: 'औपचारिक बिदा: Je vous remercie par avance… Cordialement,' },
    ],
    checks: { letter: true, register: 'vous', paragraphs: 3, connectors: 2 },
    model: 'Madame, Monsieur,\n\nLe 2 mars, j’ai commandé sur votre site une bouilloire électrique (commande n° 58214). Je l’ai reçue hier, mais elle ne fonctionne pas : quand je la branche, la lumière s’allume, mais l’eau ne chauffe pas.\n\nJe souhaiterais donc être remboursé ou recevoir un nouvel appareil le plus rapidement possible. Pourriez-vous m’indiquer comment vous renvoyer l’article ? J’aimerais aussi savoir si les frais de retour sont à votre charge.\n\nJe vous remercie par avance de votre réponse.\n\nCordialement,\nAnil Thapa',
  },
  {
    id: 'tcf-t2-event', test: 'tcf', label: { en: 'TCF · Task 2 · Blog article (an event)', np: 'TCF · काम २ · ब्लग लेख (घटना)' }, minutes: 20, min: 120, max: 150,
    prompt: 'Vous avez participé à un événement dans votre ville (festival, fête, compétition…). Vous écrivez un article pour le blog de votre quartier : vous racontez cet événement et vous donnez vos impressions.',
    promptT: { en: 'You took part in an event in your city. Write a neighbourhood blog article: tell what happened and give your impressions.', np: 'सहरको कुनै कार्यक्रममा सहभागी हुनुभयो। छिमेकको ब्लगमा लेख्नुहोस्: के भयो र तपाईंको अनुभूति।' },
    plan: [
      { en: 'Paragraph 1 · Set the scene (imparfait): when, where, the weather, the crowd.', np: 'अनुच्छेद १ · दृश्य (imparfait): कहिले, कहाँ, मौसम, भीड।' },
      { en: 'Paragraph 2 · Actions in order (passé composé) with d’abord, ensuite, le soir…', np: 'अनुच्छेद २ · क्रमैसँग घटना (passé composé): d’abord, ensuite, le soir…' },
      { en: 'Paragraph 3 · Impressions: Ce qui m’a le plus marqué, c’est…', np: 'अनुच्छेद ३ · अनुभूति: Ce qui m’a le plus marqué, c’est…' },
      { en: 'End with a recommendation to readers: Je vous conseille…', np: 'पाठकलाई सल्लाहसहित अन्त्य: Je vous conseille…' },
    ],
    checks: { register: 'any', past: true, paragraphs: 3, connectors: 3 },
    model: 'Le week-end dernier, j’ai participé pour la première fois au festival des cultures du monde, au parc Jarry. Il faisait un temps magnifique et il y avait beaucoup de monde : des familles, des étudiants, des personnes âgées…\n\nD’abord, j’ai découvert des stands de cuisine de plus de trente pays. J’ai goûté des plats péruviens et éthiopiens, et j’ai même aidé des amis népalais à préparer des momos ! Ensuite, le soir, un groupe haïtien a joué sur la grande scène et tout le monde dansait.\n\nCe qui m’a le plus marqué, c’est l’ambiance : les gens se parlaient facilement, même sans se connaître. Pour un nouvel arrivant comme moi, c’était une excellente occasion de rencontrer mes voisins.\n\nJe vous conseille vivement d’y aller l’année prochaine. C’est gratuit et vraiment inoubliable !',
  },
  {
    id: 'tcf-t3-remote', test: 'tcf', label: { en: 'TCF · Task 3 · Compare two opinions', np: 'TCF · काम ३ · दुई विचार तुलना' }, minutes: 30, min: 120, max: 180,
    prompt: 'Le télétravail : liberté ou isolement ? Lisez les deux opinions. Présentez-les en quelques lignes (40 à 60 mots), puis donnez votre point de vue (80 à 120 mots).',
    promptT: { en: 'Remote work: freedom or isolation? Summarise both opinions (40–60 words), then give your own view (80–120 words).', np: 'घरबाट काम: स्वतन्त्रता कि एक्लोपन? दुवै विचारको सार (४०–६० शब्द), अनि आफ्नो विचार (८०–१२० शब्द)।' },
    docs: [
      { from: 'Marc, 34 ans', body: 'Le télétravail, c’est la liberté ! Plus de transports, plus de temps pour ma famille, et je suis bien plus concentré à la maison.' },
      { from: 'Sophie, 41 ans', body: 'Depuis que je travaille chez moi, je me sens isolée. Je ne vois plus mes collègues et j’ai du mal à séparer vie privée et vie professionnelle.' },
    ],
    plan: [
      { en: 'Part 1 · Summarise in YOUR words (don’t copy): Pour Marc, … Sophie, au contraire, …', np: 'भाग १ · आफ्नै शब्दमा सार (नसार्नुहोस्): Pour Marc, … Sophie, au contraire, …' },
      { en: 'Part 2 · Clear position in the first sentence: À mon avis, …', np: 'भाग २ · पहिलो वाक्यमै स्पष्ट धारणा: À mon avis, …' },
      { en: '2 arguments, each with a personal example (D’abord… Ensuite…).', np: '२ तर्क, हरेकमा व्यक्तिगत उदाहरण (D’abord… Ensuite…)।' },
      { en: 'Concession + conclusion: Cependant, je comprends… C’est pourquoi…', np: 'स्वीकृति + निष्कर्ष: Cependant, je comprends… C’est pourquoi…' },
    ],
    checks: { register: 'any', opinion: true, paragraphs: 2, connectors: 5 },
    model: 'Le télétravail divise. Pour Marc, c’est une vraie liberté : il ne perd plus de temps dans les transports, il profite davantage de sa famille et se concentre mieux. Sophie, au contraire, se sent seule depuis qu’elle travaille chez elle et a du mal à séparer sa vie privée de sa vie professionnelle.\n\nÀ mon avis, le télétravail est une bonne solution, à condition de ne pas en abuser. D’abord, il permet d’économiser du temps et de l’argent : personnellement, je gagne presque deux heures par jour quand je reste à la maison. Ensuite, on peut mieux organiser sa journée. Cependant, je comprends Sophie : le contact avec les collègues est important pour la motivation. C’est pourquoi je pense que la meilleure formule est hybride, par exemple deux jours au bureau et trois jours à la maison. Ainsi, on garde les avantages des deux.',
  },
  {
    id: 'tef-a-dog', test: 'tef', label: { en: 'TEF · Section A · Continue a news story', np: 'TEF · खण्ड A · समाचार कथा अघि बढाउने' }, minutes: 25, min: 80, max: 140,
    prompt: 'Écrivez la suite de cet article (80 mots minimum) : « Hier matin, un chien a été retrouvé seul dans un autobus de la ligne 80. Le chauffeur, surpris, a immédiatement… »',
    promptT: { en: 'Continue this news article (80 words minimum), like a journalist, in the past tense: “Yesterday morning, a dog was found alone on a bus on line 80. The surprised driver immediately…”', np: 'यो समाचार पत्रकारझैं भूतकालमा अघि बढाउनुहोस् (कम्तीमा ८० शब्द)।' },
    plan: [
      { en: 'Continue the sentence directly (… arrêté son véhicule). Stay in the 3rd person, like a journalist.', np: 'वाक्य सिधै अघि बढाउनुहोस्। पत्रकारझैं तेस्रो पुरुषमा।' },
      { en: 'Passé composé for events, imparfait for descriptions, plus-que-parfait for what happened before.', np: 'घटनामा passé composé, वर्णनमा imparfait, अघि भएकोमा plus-que-parfait।' },
      { en: 'Add 2–3 news details: time, witnesses, a quote, numbers.', np: '२–३ समाचार विवरण: समय, साक्षी, उद्धरण, संख्या।' },
      { en: 'End the story (how it was solved).', np: 'कथा टुंग्याउनुहोस् (कसरी समाधान भयो)।' },
    ],
    checks: { register: 'any', past: true, paragraphs: 2, connectors: 3 },
    model: '… arrêté son véhicule et appelé son responsable. Le chien, un petit labrador très calme, portait un collier, mais aucune médaille avec un numéro de téléphone. Les passagers, amusés, ont partagé des photos de l’animal sur les réseaux sociaux. En moins d’une heure, le message avait été partagé plus de mille fois.\n\nVers midi, une jeune femme s’est présentée au centre de transport. Elle a expliqué que son chien s’était échappé pendant qu’elle sortait les poubelles et qu’il était monté seul dans l’autobus, qui s’arrête devant chez elle. Finalement, très émue, elle a remercié le chauffeur et a promis d’acheter une nouvelle médaille.',
  },
  {
    id: 'tef-b-phones', test: 'tef', label: { en: 'TEF · Section B · Defend an opinion', np: 'TEF · खण्ड B · विचारको बचाउ' }, minutes: 35, min: 200, max: 280,
    prompt: '« Les enfants ne devraient pas avoir de téléphone portable avant 15 ans. » Vous écrivez au journal pour donner votre opinion sur cette affirmation. Présentez au moins trois arguments (200 mots minimum).',
    promptT: { en: '“Children should not have a mobile phone before age 15.” Write to the newspaper with your opinion and at least three arguments (200 words minimum).', np: '“१५ वर्षअघि बच्चालाई मोबाइल दिनु हुँदैन।” पत्रिकालाई कम्तीमा तीन तर्कसहित विचार लेख्नुहोस् (कम्तीमा २०० शब्द)।' },
    plan: [
      { en: 'Intro: the topic + your clear position.', np: 'भूमिका: विषय + तपाईंको स्पष्ट धारणा।' },
      { en: '3 paragraphs: Tout d’abord / Ensuite / Enfin, each argument + example.', np: '३ अनुच्छेद: Tout d’abord / Ensuite / Enfin, हरेक तर्क + उदाहरण।' },
      { en: 'Answer the other side: Certains diront que… C’est vrai, mais…', np: 'अर्को पक्षको जवाफ: Certains diront que… C’est vrai, mais…' },
      { en: 'Conclusion that repeats your position in new words + formal closing.', np: 'नयाँ शब्दमा धारणा दोहोर्याउने निष्कर्ष + औपचारिक बिदा।' },
    ],
    checks: { letter: true, register: 'vous', opinion: true, paragraphs: 5, connectors: 6 },
    model: 'Madame, Monsieur,\n\nJ’ai lu avec intérêt l’article proposant d’interdire le téléphone portable aux enfants de moins de 15 ans. Je partage en grande partie cette opinion, et je voudrais expliquer pourquoi.\n\nTout d’abord, de nombreuses études montrent que les écrans nuisent au sommeil et à la concentration des jeunes. Par exemple, mon neveu de douze ans passait ses soirées sur les réseaux sociaux : il arrivait fatigué à l’école et ses notes ont vite baissé.\n\nEnsuite, le téléphone expose les enfants à des dangers qu’ils ne savent pas encore gérer : le harcèlement en ligne, les contenus violents ou les inconnus mal intentionnés. Les parents, même attentifs, ne peuvent pas tout contrôler.\n\nEnfin, sans téléphone, les enfants jouent davantage dehors, lisent et discutent avec leurs amis face à face. Ce sont des expériences essentielles pour grandir.\n\nCertains diront qu’un téléphone rassure les parents en cas de problème. C’est vrai, mais un simple téléphone sans Internet suffit pour appeler ses parents.\n\nEn conclusion, je pense qu’il est plus sage d’attendre 15 ans pour offrir un smartphone. Protéger nos enfants, ce n’est pas les priver du monde moderne : c’est leur laisser le temps de s’y préparer.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\nAnil Thapa',
  },
]

/* ───────────── Speaking (Expression orale) ───────────── */

export interface SpeakingTask {
  id: string
  test: TestId
  label: Text
  /** Seconds to prepare (0 = none) and to speak */
  prep: number
  talk: number
  prompt: string
  promptT: Text
  /** Advertisement shown for TEF tasks */
  ad?: { title: string; body: string }
  /** Lines the "examiner" says (played with 🔊): questions, objections */
  examiner?: string[]
  examinerLabel?: Text
  /** Things to cover (ticked off while speaking) */
  cover: Text[]
  plan: Text[]
  model: string
}

export const EO_TASKS: SpeakingTask[] = [
  {
    id: 'tcf-eo1', test: 'tcf', label: { en: 'TCF · Task 1 · Guided interview', np: 'TCF · काम १ · निर्देशित अन्तर्वार्ता' }, prep: 0, talk: 120,
    prompt: 'Présentez-vous : parlez de vous, de votre famille, de votre travail, de vos loisirs et de vos projets.',
    promptT: { en: 'Introduce yourself: you, your family, work, hobbies and plans. The examiner asks short questions.', np: 'आफ्नो परिचय: आफू, परिवार, काम, रुचि र योजना। परीक्षकले छोटा प्रश्न सोध्छन्।' },
    examiner: ['Bonjour. Présentez-vous, s’il vous plaît.', 'Qu’est-ce que vous faites dans la vie ?', 'Parlez-moi de votre famille.', 'Qu’est-ce que vous aimez faire le week-end ?', 'Pourquoi apprenez-vous le français ?', 'Quels sont vos projets pour l’avenir ?'],
    examinerLabel: { en: 'Examiner questions (tap to hear one)', np: 'परीक्षकका प्रश्न (एउटा सुन्न थिच्नुहोस्)' },
    cover: [
      { en: 'Name, age, country', np: 'नाम, उमेर, देश' }, { en: 'Where you live and since when (depuis)', np: 'कहाँ र कहिलेदेखि बस्नुहुन्छ (depuis)' },
      { en: 'Work or studies', np: 'काम वा पढाइ' }, { en: 'Family', np: 'परिवार' }, { en: 'Hobbies + why', np: 'रुचि + किन' }, { en: 'Future plans (futur)', np: 'भविष्यका योजना (futur)' },
    ],
    plan: [
      { en: 'Prepare this by heart before the exam: it is the only task you can fully prepare.', np: 'परीक्षाअघि कण्ठ गर्नुहोस्: पूरै तयारी गर्न मिल्ने एउटै काम यही हो।' },
      { en: 'Use 3 tenses: present (now), passé composé (arrived), futur (plans). Examiners notice.', np: '३ काल प्रयोग: वर्तमान, passé composé, futur। परीक्षकले ध्यान दिन्छन्।' },
      { en: 'Answer each question with 2–3 sentences: fact + detail + feeling.', np: 'हरेक प्रश्नमा २–३ वाक्य: तथ्य + विवरण + भावना।' },
    ],
    model: 'Bonjour ! Je m’appelle Anil, j’ai trente-deux ans et je viens du Népal, plus précisément de Pokhara. J’habite à Toronto depuis trois ans avec ma femme et notre fille de cinq ans.\nJe travaille comme technicien informatique dans une entreprise de logistique. J’aime beaucoup mon travail, parce que je résous des problèmes différents chaque jour.\nLe week-end, j’aime faire de la randonnée avec ma famille. Au Népal, je marchais souvent en montagne, alors ça me rappelle mon pays ! Je cuisine aussi des plats népalais pour mes amis canadiens.\nJ’apprends le français parce que je voudrais obtenir la résidence permanente, mais aussi parce que le Canada est un pays bilingue. Plus tard, j’aimerais travailler à Montréal et, pourquoi pas, devenir gestionnaire de projet.',
  },
  {
    id: 'tcf-eo2-gym', test: 'tcf', label: { en: 'TCF · Task 2 · Get information (sports club)', np: 'TCF · काम २ · जानकारी लिने (खेलकुद क्लब)' }, prep: 120, talk: 210,
    prompt: 'Vous voulez vous inscrire dans un club de sport près de chez vous. Vous posez des questions à l’employé(e) pour avoir toutes les informations (prix, horaires, activités, conditions…).',
    promptT: { en: 'You want to join a sports club. Ask the employee (the examiner) questions to get all the information.', np: 'खेलकुद क्लबमा भर्ना हुन चाहनुहुन्छ। कर्मचारी (परीक्षक) लाई सबै जानकारी सोध्नुहोस्।' },
    cover: [
      { en: 'Prices & memberships', np: 'मूल्य र सदस्यता' }, { en: 'Opening hours', np: 'खुला समय' }, { en: 'Activities / classes', np: 'गतिविधि / कक्षा' }, { en: 'Free trial', np: 'निःशुल्क परीक्षण' },
      { en: 'Documents to register', np: 'भर्नाका कागजात' }, { en: 'Discounts (family, student)', np: 'छुट (परिवार, विद्यार्थी)' }, { en: 'Equipment / lockers', np: 'उपकरण / लकर' }, { en: 'Cancelling the contract', np: 'सम्झौता रद्द' },
    ],
    plan: [
      { en: 'Open politely: Bonjour, je voudrais quelques renseignements sur…', np: 'शिष्ट सुरुवात: Bonjour, je voudrais quelques renseignements sur…' },
      { en: 'Vary question forms: Est-ce que… ? / Quel est… ? / Combien… ? / Pourriez-vous… ? / inversion.', np: 'प्रश्नका रूप फेर्नुहोस्: Est-ce que / Quel / Combien / Pourriez-vous / उल्टो क्रम।' },
      { en: 'React to answers (D’accord, et si… ? Ah bon ?) – it is a conversation, not a list.', np: 'जवाफमा प्रतिक्रिया (D’accord, et si… ?) – यो कुराकानी हो, सूची होइन।' },
      { en: 'Close: Merci beaucoup, je vais réfléchir / je m’inscris !', np: 'अन्त्य: Merci beaucoup, je vais réfléchir / je m’inscris !' },
    ],
    model: 'Bonjour, je voudrais quelques renseignements sur votre club, s’il vous plaît.\nQuels sont vos horaires d’ouverture, en semaine et le week-end ?\nCombien coûte l’abonnement mensuel ? Est-ce qu’il existe un tarif pour les familles ?\nQuelles activités proposez-vous ? Y a-t-il des cours de yoga ou de natation ?\nEst-ce qu’on peut faire une séance d’essai gratuite avant de s’inscrire ?\nQuels documents faut-il apporter pour l’inscription ?\nPourriez-vous me dire si les cours sont inclus dans l’abonnement ?\nEt si je veux arrêter, est-ce que je peux résilier le contrat à tout moment ?\nD’accord, merci beaucoup pour toutes ces informations. Je vais en parler à ma femme et je reviens samedi !',
  },
  {
    id: 'tcf-eo3-city', test: 'tcf', label: { en: 'TCF · Task 3 · Give your opinion', np: 'TCF · काम ३ · आफ्नो विचार' }, prep: 0, talk: 270,
    prompt: 'Selon vous, est-il préférable de vivre en ville ou à la campagne ? Pourquoi ?',
    promptT: { en: 'In your opinion, is it better to live in the city or in the countryside? Why?', np: 'तपाईंको विचारमा सहरमा बस्नु राम्रो कि गाउँमा? किन?' },
    cover: [
      { en: 'Clear position in sentence 1', np: 'पहिलो वाक्यमै स्पष्ट धारणा' }, { en: 'Argument 1 + example', np: 'तर्क १ + उदाहरण' }, { en: 'Argument 2 + example', np: 'तर्क २ + उदाहरण' },
      { en: 'The other side (concession)', np: 'अर्को पक्ष (स्वीकृति)' }, { en: 'Conclusion', np: 'निष्कर्ष' },
    ],
    plan: [
      { en: 'No preparation time: use a fixed skeleton you know by heart (position → 2 arguments → concession → conclusion).', np: 'तयारी समय छैन: कण्ठ गरेको ढाँचा प्रयोग (धारणा → २ तर्क → स्वीकृति → निष्कर्ष)।' },
      { en: 'Personal examples make arguments real: Par exemple, quand je suis arrivé à Toronto…', np: 'व्यक्तिगत उदाहरणले तर्क बलियो बनाउँछ।' },
      { en: 'The examiner will challenge you. Stay calm: C’est un bon point, mais…', np: 'परीक्षकले चुनौती दिन्छन्। शान्त रहनुहोस्: C’est un bon point, mais…' },
    ],
    model: 'À mon avis, pour une personne qui travaille, il est préférable de vivre en ville, même si la campagne a de vrais avantages.\nD’abord, en ville, on a accès à tout : le travail, les hôpitaux, les écoles, les transports en commun. Par exemple, quand je suis arrivé à Toronto, je n’avais pas de voiture, mais j’ai pu tout faire en métro.\nEnsuite, la ville offre plus d’occasions de rencontrer des gens de cultures différentes. Pour un immigrant, c’est très important pour s’intégrer.\nCela dit, je comprends ceux qui préfèrent la campagne : l’air est plus pur, c’est plus calme et les logements sont moins chers.\nEn conclusion, je pense que la ville est plus pratique quand on est jeune et actif, mais je ne serais pas contre une maison à la campagne à la retraite !',
  },
  {
    id: 'tcf-eo3-social', test: 'tcf', label: { en: 'TCF · Task 3 · Social media', np: 'TCF · काम ३ · सामाजिक सञ्जाल' }, prep: 0, talk: 270,
    prompt: 'Les réseaux sociaux rapprochent-ils les gens ou les isolent-ils ? Donnez votre opinion avec des exemples.',
    promptT: { en: 'Do social networks bring people closer or isolate them? Give your opinion with examples.', np: 'सामाजिक सञ्जालले मानिसलाई नजिक ल्याउँछ कि एक्लो बनाउँछ? उदाहरणसहित विचार दिनुहोस्।' },
    cover: [
      { en: 'Clear position', np: 'स्पष्ट धारणा' }, { en: 'Argument for + example', np: 'पक्षमा तर्क + उदाहरण' }, { en: 'Argument against + example', np: 'विपक्षमा तर्क + उदाहरण' },
      { en: 'Nuance: it depends on how we use them', np: 'सूक्ष्मता: प्रयोगमा भर पर्छ' }, { en: 'Conclusion', np: 'निष्कर्ष' },
    ],
    plan: [
      { en: 'Nuanced positions score higher at B2: Ça dépend de l’usage qu’on en fait.', np: 'B2 मा सूक्ष्म धारणाले बढी अंक: Ça dépend de l’usage qu’on en fait.' },
      { en: 'Use contrast connectors: d’un côté… de l’autre…, en revanche, pourtant.', np: 'विरोधाभास जोड्ने शब्द: d’un côté… de l’autre…, en revanche, pourtant।' },
    ],
    model: 'C’est une question intéressante. Je pense que les réseaux sociaux peuvent faire les deux : tout dépend de l’usage qu’on en fait.\nD’un côté, ils rapprochent les gens qui sont loin. Moi, par exemple, je parle chaque semaine avec mes parents au Népal grâce aux appels vidéo. Il y a vingt ans, c’était impossible.\nDe l’autre côté, ils peuvent isoler les gens qui sont proches. Au restaurant, on voit souvent des familles où chacun regarde son téléphone sans se parler.\nEn plus, sur les réseaux, tout le monde montre une vie parfaite, et certains jeunes se sentent seuls ou moins bons que les autres.\nEn conclusion, les réseaux sociaux sont un bon outil pour garder le contact, mais ils ne doivent pas remplacer les vraies rencontres.',
  },
  {
    id: 'tef-eoa-cooking', test: 'tef', label: { en: 'TEF · Section A · Get information', np: 'TEF · खण्ड A · जानकारी लिने' }, prep: 0, talk: 300,
    prompt: 'Vous avez vu cette annonce. Vous téléphonez pour avoir plus d’informations. Posez une dizaine de questions.',
    promptT: { en: 'You saw this ad. You phone for more information. Ask about ten questions.', np: 'यो विज्ञापन देख्नुभयो। थप जानकारीका लागि फोन गर्नुहोस्। करिब दस प्रश्न सोध्नुहोस्।' },
    ad: { title: 'COURS DE CUISINE DU MONDE', body: 'Apprenez à cuisiner des plats de 10 pays !\nPetits groupes · Tous niveaux\nCentre communautaire Saint-Michel\nInscription : 514 555-0123' },
    cover: [
      { en: 'Price', np: 'मूल्य' }, { en: 'Days & times', np: 'दिन र समय' }, { en: 'Length of the course', np: 'कोर्सको अवधि' }, { en: 'Group size', np: 'समूहको आकार' },
      { en: 'Which countries / dishes', np: 'कुन देश / परिकार' }, { en: 'Ingredients included?', np: 'सामग्री समावेश?' }, { en: 'Vegetarian / allergies', np: 'शाकाहारी / एलर्जी' }, { en: 'How to register & pay', np: 'भर्ना र भुक्तानी' },
      { en: 'Cancellation / refund', np: 'रद्द / फिर्ता' }, { en: 'Access / parking', np: 'पहुँच / पार्किङ' },
    ],
    plan: [
      { en: 'Score = number of DIFFERENT relevant questions + politeness + variety of forms. Aim for 10–12.', np: 'अंक = फरक सान्दर्भिक प्रश्नको संख्या + शिष्टता + विविधता। १०–१२ लक्ष्य।' },
      { en: 'Don’t ask what the ad already says (e.g. "small groups?") – ask HOW small.', np: 'विज्ञापनमै भएको नसोध्नुहोस् – कति सानो भनेर सोध्नुहोस्।' },
      { en: 'Use vous and the conditional: Pourriez-vous… ? J’aimerais savoir si…', np: 'vous र conditionnel: Pourriez-vous… ? J’aimerais savoir si…' },
    ],
    model: 'Bonjour madame, j’appelle au sujet de votre annonce pour les cours de cuisine du monde.\nCombien coûte le cours ? C’est un prix par séance ou pour toute la session ?\nLes cours ont lieu quels jours, et à quelle heure ?\nCombien de semaines dure la session ?\nCombien de personnes y a-t-il dans chaque groupe ?\nQuels pays allez-vous présenter ? Est-ce qu’il y a de la cuisine asiatique ?\nEst-ce que les ingrédients sont compris dans le prix, ou faut-il les apporter ?\nJe suis végétarien : est-ce que c’est possible d’adapter les recettes ?\nComment est-ce que je peux m’inscrire ? Je peux payer par carte ?\nEt si je manque un cours, est-ce qu’il est possible de le rattraper ?\nEnfin, y a-t-il un stationnement près du centre ?\nParfait, merci beaucoup pour votre aide. Bonne journée !',
  },
  {
    id: 'tef-eob-camp', test: 'tef', label: { en: 'TEF · Section B · Persuade a friend', np: 'TEF · खण्ड B · साथीलाई मनाउने' }, prep: 0, talk: 600,
    prompt: 'Vous avez vu cette annonce et vous voulez y participer avec un ami. Présentez-lui le projet et convainquez-le. Il n’est pas d’accord : répondez à ses objections.',
    promptT: { en: 'You want to go with a friend. Present the offer and convince them. They object: answer each objection.', np: 'साथीसँग जान चाहनुहुन्छ। प्रस्ताव प्रस्तुत गरी मनाउनुहोस्। उनका आपत्तिको जवाफ दिनुहोस्।' },
    ad: { title: 'CAMP DE VACANCES EN FAMILLE', body: 'Une semaine au bord du lac Saint-Jean\nCanot · Randonnée · Feux de camp\nRepas inclus · Animation pour les enfants\nTarif famille : 950 $' },
    examiner: ['C’est sûrement trop cher pour nous.', 'Je n’aime pas vraiment la nature, tu sais.', 'Mes enfants vont s’ennuyer sans Internet.', 'Je ne peux pas prendre une semaine de congé.', 'Et s’il pleut toute la semaine ?'],
    examinerLabel: { en: 'Your friend’s objections (tap one, then answer it)', np: 'साथीका आपत्ति (एउटा थिच्नुहोस्, अनि जवाफ दिनुहोस्)' },
    cover: [
      { en: 'Present the offer (what, where, when)', np: 'प्रस्ताव (के, कहाँ, कहिले)' }, { en: '3+ benefits for HIM', np: 'उसका लागि ३+ फाइदा' }, { en: 'Answer the price objection', np: 'मूल्यको आपत्तिको जवाफ' },
      { en: 'Answer 3+ other objections', np: 'अरू ३+ आपत्तिको जवाफ' }, { en: 'Close with a proposal', np: 'प्रस्तावसहित अन्त्य' },
    ],
    plan: [
      { en: 'Use tu: it is a friend. Be enthusiastic: Tu ne devineras jamais ce que j’ai trouvé !', np: 'tu प्रयोग: साथी हो। उत्साहित: Tu ne devineras jamais…!' },
      { en: 'Every objection: acknowledge → counter-argument → benefit. Je te comprends, mais…', np: 'हरेक आपत्ति: स्वीकार → प्रतितर्क → फाइदा। Je te comprends, mais…' },
      { en: 'Never accept "no". Offer a compromise: Et si on y allait seulement trois jours ?', np: '"होइन" कहिल्यै स्वीकार नगर्नुहोस्। सम्झौता: Et si on y allait seulement trois jours ?' },
    ],
    model: 'Salut Marc ! Tu ne devineras jamais ce que j’ai trouvé : un camp de vacances en famille au bord du lac Saint-Jean, pendant une semaine !\nIl y a du canot, des randonnées, des feux de camp le soir… et les repas sont inclus, donc pas de cuisine pendant les vacances !\n— Trop cher ? Je te comprends, mais regarde : 950 dollars pour toute la famille, avec l’hébergement et tous les repas. À l’hôtel, ça coûterait le double.\n— Tu n’aimes pas la nature ? Justement, c’est l’occasion d’essayer ! Et il y a des chalets confortables, ce n’est pas du camping sous la tente.\n— Les enfants sans Internet ? Il y a des animateurs toute la journée. Crois-moi, ils n’auront pas le temps de penser à leur téléphone !\n— Une semaine de congé, c’est difficile ? Et si on y allait seulement du jeudi au dimanche ? Je peux me renseigner.\n— La pluie ? Il y a des activités à l’intérieur, et puis, un peu de pluie n’a jamais fait de mal à personne !\nAllez, dis oui : nos familles vont garder des souvenirs incroyables. Je réserve ?',
  },
]

/* ───────────── Self-assessment grids (out of 20, like TCF EE / EO) ───────────── */

export const RUBRIC: Record<'writing' | 'speaking', { k: string; t: Text; levels: [Text, Text, Text] }[]> = {
  writing: [
    { k: 'task', t: { en: 'Task done (every point, word count, right register)', np: 'काम पूरा (सबै बुँदा, शब्द संख्या, सही शैली)' }, levels: [{ en: 'Points missing', np: 'बुँदा छुटे' }, { en: 'Mostly done', np: 'धेरैजसो' }, { en: 'Everything', np: 'सबै' }] },
    { k: 'org', t: { en: 'Organisation (paragraphs, connectors, logic)', np: 'संरचना (अनुच्छेद, जोड्ने शब्द, तर्क)' }, levels: [{ en: 'A list of sentences', np: 'वाक्यको सूची' }, { en: 'Clear, few connectors', np: 'स्पष्ट, थोरै जोड्ने शब्द' }, { en: 'Flows naturally', np: 'सहज प्रवाह' }] },
    { k: 'vocab', t: { en: 'Vocabulary (range, precision, no repetition)', np: 'शब्दभण्डार (विविधता, सटीकता)' }, levels: [{ en: 'Basic, repeated', np: 'आधारभूत, दोहोरिने' }, { en: 'Adequate', np: 'पर्याप्त' }, { en: 'Rich and precise', np: 'धनी र सटीक' }] },
    { k: 'grammar', t: { en: 'Grammar (tenses, agreements, complex sentences)', np: 'व्याकरण (काल, लिङ्ग-वचन, जटिल वाक्य)' }, levels: [{ en: 'Many errors', np: 'धेरै गल्ती' }, { en: 'Some errors, meaning clear', np: 'केही गल्ती, अर्थ स्पष्ट' }, { en: 'Rare errors, varied structures', np: 'विरलै गल्ती, विविध संरचना' }] },
    { k: 'spelling', t: { en: 'Spelling & accents & punctuation', np: 'हिज्जे, एक्सेन्ट र विराम चिह्न' }, levels: [{ en: 'Often wrong', np: 'प्रायः गलत' }, { en: 'Some slips', np: 'केही चुक' }, { en: 'Nearly perfect', np: 'लगभग पूर्ण' }] },
  ],
  speaking: [
    { k: 'task', t: { en: 'Task done (all points covered, relevant)', np: 'काम पूरा (सबै बुँदा, सान्दर्भिक)' }, levels: [{ en: 'Off topic / too short', np: 'विषयबाहिर / छोटो' }, { en: 'Mostly', np: 'धेरैजसो' }, { en: 'Fully', np: 'पूर्ण' }] },
    { k: 'fluency', t: { en: 'Fluency (few long pauses, keeps talking)', np: 'प्रवाह (कम रोकावट, बोलिरहने)' }, levels: [{ en: 'Long silences', np: 'लामो मौन' }, { en: 'Some hesitation', np: 'केही हिचकिचाहट' }, { en: 'Natural pace', np: 'स्वाभाविक गति' }] },
    { k: 'vocab', t: { en: 'Vocabulary range', np: 'शब्दभण्डारको विविधता' }, levels: [{ en: 'Basic', np: 'आधारभूत' }, { en: 'Adequate', np: 'पर्याप्त' }, { en: 'Varied, idiomatic', np: 'विविध, मुहावरेदार' }] },
    { k: 'grammar', t: { en: 'Grammar (tenses, questions, agreements)', np: 'व्याकरण (काल, प्रश्न, लिङ्ग-वचन)' }, levels: [{ en: 'Many errors', np: 'धेरै गल्ती' }, { en: 'Some errors', np: 'केही गल्ती' }, { en: 'Mostly correct, varied', np: 'प्रायः सही, विविध' }] },
    { k: 'pron', t: { en: 'Pronunciation (clear, French r/u, liaisons)', np: 'उच्चारण (स्पष्ट, फ्रेन्च r/u, liaison)' }, levels: [{ en: 'Hard to understand', np: 'बुझ्न गाह्रो' }, { en: 'Understandable', np: 'बुझिने' }, { en: 'Clear and natural', np: 'स्पष्ट र स्वाभाविक' }] },
  ],
}

/* ───────────── Scoring helpers ───────────── */

/** Rough NCLC estimate from a % on practice MCQ items (not official). 3 means "below 4". */
export function nclcFromPct(pct: number) {
  if (pct >= 90) return 9
  if (pct >= 80) return 8
  if (pct >= 65) return 7
  if (pct >= 50) return 6
  if (pct >= 40) return 5
  if (pct >= 30) return 4
  return 3
}

/** NCLC from a mark out of 20 (TCF Canada EE / EO equivalency chart). */
export function nclcFrom20(score: number) {
  if (score >= 16) return 10
  if (score >= 14) return 9
  if (score >= 12) return 8
  if (score >= 10) return 7
  if (score >= 7) return 6
  if (score >= 6) return 5
  if (score >= 4) return 4
  return 3
}

export const nclcLabel = (n: number) => (n >= 10 ? '10+' : n <= 3 ? '< 4' : String(n))
