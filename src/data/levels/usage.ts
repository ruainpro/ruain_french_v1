// Real-life use of each topic: three new sentences in different places, and one small mission to do today.
import { rows, type Row, type Text } from './types'

export const PLACES: Record<string, { icon: string; en: string; np: string }> = {
  home: { icon: '🏠', en: 'At home', np: 'घरमा' },
  work: { icon: '💼', en: 'At work', np: 'काममा' },
  shop: { icon: '🛒', en: 'In a shop', np: 'पसलमा' },
  bank: { icon: '🏦', en: 'At the bank', np: 'बैंकमा' },
  clinic: { icon: '🏥', en: 'At the clinic', np: 'क्लिनिकमा' },
  bus: { icon: '🚌', en: 'On the way', np: 'बाटोमा' },
  office: { icon: '🍁', en: 'At an office', np: 'कार्यालयमा' },
  phone: { icon: '📞', en: 'On the phone', np: 'फोनमा' },
  friends: { icon: '👋', en: 'With friends', np: 'साथीसँग' },
  school: { icon: '🏫', en: 'At school', np: 'विद्यालयमा' },
  rent: { icon: '🔑', en: 'Renting a home', np: 'घर भाडामा' },
  cafe: { icon: '☕', en: 'In a café', np: 'क्याफेमा' },
}

const usage = rows(`alphabet | bank | Mon nom, c'est G-U-R-U-N-G. | My name is G-U-R-U-N-G. | मेरो थर G-U-R-U-N-G हो।
alphabet | phone | Vous pouvez épeler, s'il vous plaît ? | Can you spell it, please? | हिज्जे भन्न सक्नुहुन्छ?
alphabet | school | « Élève » s'écrit avec deux accents. | "Élève" is written with two accents. | "Élève" दुई accent सहित लेखिन्छ।
voyelles | shop | C'est où, le pain ? | Where is the bread? | पाउरोटी कहाँ छ?
voyelles | friends | Moi aussi, j'habite ici. | I live here too. | म पनि यहीँ बस्छु।
voyelles | cafe | Un jus et de l'eau, merci. | A juice and some water, thanks. | एउटा जुस र पानी, धन्यवाद।
les-e | home | Le frère de Maya est là. | Maya's brother is here. | मायाको दाजु यहाँ छ।
les-e | cafe | Je prends un thé et un café. | I'll have a tea and a coffee. | म एउटा चिया र एउटा कफी लिन्छु।
les-e | work | Je peux vous aider ? | Can I help you? | म तपाईंलाई मद्दत गरूँ?
nasales | shop | C'est combien, le jambon ? | How much is the ham? | ह्याम कति हो?
nasales | home | Mon enfant a cinq ans. | My child is five years old. | मेरो बच्चा पाँच वर्षको भयो।
nasales | bus | On prend le train demain matin. | We take the train tomorrow morning. | हामी भोलि बिहान रेल चढ्छौँ।
consonnes | bus | Le garage est à gauche. | The garage is on the left. | ग्यारेज बायाँतिर छ।
consonnes | shop | Je cherche du fromage. | I am looking for cheese. | म चिज खोज्दै छु।
consonnes | home | J'habite au quatrième étage. | I live on the fourth floor. | म चौथो तलामा बस्छु।
graphies | bus | La station est près d'ici. | The station is near here. | स्टेसन यहाँ नजिकै छ।
graphies | home | Ma fille travaille aujourd'hui. | My daughter is working today. | मेरी छोरी आज काम गर्छिन्।
graphies | shop | Une bouteille d'eau, s'il vous plaît. | A bottle of water, please. | एक बोतल पानी दिनुहोस्।
rythme | bus | Un aller-retour pour Ottawa. | A return ticket to Ottawa. | ओटावासम्म आउने-जाने टिकट।
rythme | friends | On se retrouve au parc ? | Shall we meet at the park? | पार्कमा भेटौँ?
rythme | cafe | Bonjour, une table pour trois. | Hello, a table for three. | नमस्ते, तीन जनाको टेबल।
sons | home | Mes amis arrivent à six heures. | My friends arrive at six. | मेरा साथीहरू छ बजे आइपुग्छन्।
sons | clinic | Vous êtes allergique ? | Are you allergic? | तपाईंलाई एलर्जी छ?
sons | shop | Deux oranges et trois ananas. | Two oranges and three pineapples. | दुई सुन्तला र तीन भुइँकटहर।
saluer | work | Bonjour à tous ! | Hello everyone! | सबैलाई नमस्ते!
saluer | shop | Merci, bonne journée ! | Thank you, have a good day! | धन्यवाद, दिन शुभ होस्!
saluer | friends | Salut ! À demain ! | Bye! See you tomorrow! | बाइ! भोलि भेटौँला!
tu-vous | office | Vous avez votre passeport ? | Do you have your passport? | तपाईंसँग राहदानी छ?
tu-vous | friends | Tu viens avec nous ? | Are you coming with us? | तिमी हामीसँग आउँछौ?
tu-vous | work | Vous commencez lundi, madame. | You start on Monday, ma'am. | म्याडम, तपाईं सोमबार सुरु गर्नुहुन्छ।
nombres | phone | Mon numéro finit par soixante-seize. | My number ends in seventy-six. | मेरो नम्बरको अन्त्यमा छयहत्तर छ।
nombres | shop | Ça fait quatre-vingt-douze dollars. | That is ninety-two dollars. | जम्मा बयानब्बे डलर भयो।
nombres | bus | Je prends l'autobus cent cinq. | I take bus one hundred and five. | म एक सय पाँच नम्बर बस चढ्छु।
survie | phone | Un moment, s'il vous plaît. | One moment, please. | एकछिन, कृपया।
survie | bus | Excusez-moi, je suis perdu. | Excuse me, I am lost. | माफ गर्नुहोस्, म हराएँ।
survie | office | J'apprends le français, je parle un peu. | I am learning French, I speak a little. | म फ्रेन्च सिक्दै छु, अलिअलि बोल्छु।
pronoms | work | Nous commençons à huit heures. | We start at eight. | हामी आठ बजे सुरु गर्छौँ।
pronoms | home | Elles regardent un film. | They (women) are watching a film. | उनीहरू (महिला) फिल्म हेर्दै छन्।
pronoms | friends | On va au parc ? | Shall we go to the park? | पार्क जाऔँ?
etre | office | Je suis résident permanent. | I am a permanent resident. | म स्थायी बासिन्दा हुँ।
etre | clinic | Vous êtes malade ? | Are you ill? | तपाईं बिरामी हुनुहुन्छ?
etre | work | L'équipe est très gentille. | The team is very kind. | टोली धेरै मिलनसार छ।
nationalite | office | Mon mari est indien et je suis népalaise. | My husband is Indian and I am Nepali. | मेरा श्रीमान् भारतीय र म नेपाली हुँ।
nationalite | work | Il est chauffeur de camion. | He is a truck driver. | ऊ ट्रक चालक हो।
nationalite | friends | Mes amies sont québécoises. | My friends (women) are from Québec. | मेरा साथीहरू (महिला) क्युबेकका हुन्।
cest-ilest | friends | C'est ma sœur. Elle est étudiante. | This is my sister. She is a student. | यिनी मेरी बहिनी हुन्। उनी विद्यार्थी हुन्।
cest-ilest | rent | C'est un bel appartement. | It is a beautiful flat. | यो राम्रो अपार्टमेन्ट हो।
cest-ilest | work | C'est monsieur Roy, il est directeur. | This is Mr Roy, he is a manager. | उहाँ श्री Roy, निर्देशक हुनुहुन्छ।
avoir | clinic | Vous avez votre carte d'assurance maladie ? | Do you have your health card? | तपाईंसँग स्वास्थ्य कार्ड छ?
avoir | rent | L'appartement a deux chambres. | The flat has two bedrooms. | अपार्टमेन्टमा दुई कोठा छन्।
avoir | work | Nous avons une réunion à midi. | We have a meeting at noon. | हाम्रो बाह्र बजे बैठक छ।
avoir-expressions | clinic | Il a mal au dos. | His back hurts. | उसको ढाड दुख्छ।
avoir-expressions | home | Les enfants ont sommeil. | The children are sleepy. | बच्चाहरूलाई निद्रा लाग्यो।
avoir-expressions | cafe | J'ai très soif. | I am very thirsty. | मलाई धेरै तिर्खा लाग्यो।
genre | shop | Je voudrais un sac et une chemise. | I would like a bag and a shirt. | मलाई एउटा झोला र एउटा कमिज चाहियो।
genre | home | La cuisine est petite, le salon est grand. | The kitchen is small, the living room is big. | भान्सा सानो छ, बैठक कोठा ठूलो छ।
genre | office | Voici le formulaire et la photo. | Here are the form and the photo. | यो फारम र फोटो।
articles | shop | Vous avez des tomates ? | Do you have tomatoes? | गोलभेँडा छ?
articles | bus | L'arrêt est devant la banque. | The stop is in front of the bank. | बिसौनी बैंक अगाडि छ।
articles | home | Il y a un chat dans le jardin. | There is a cat in the garden. | बगैँचामा एउटा बिरालो छ।
pluriel | shop | Trois gâteaux, s'il vous plaît. | Three cakes, please. | तीनवटा केक दिनुहोस्।
pluriel | home | Les jeux sont dans la boîte. | The games are in the box. | खेलौना बाकसमा छन्।
pluriel | bus | Les bus sont en retard. | The buses are late. | बसहरू ढिला छन्।
adjectifs | rent | C'est une grande cuisine moderne. | It is a big modern kitchen. | यो ठूलो आधुनिक भान्सा हो।
adjectifs | shop | Je préfère la robe noire. | I prefer the black dress. | मलाई कालो पोसाक मन पर्छ।
adjectifs | work | J'ai un nouveau collègue. | I have a new colleague. | मेरो नयाँ सहकर्मी छ।
possessifs | bank | Voici ma carte et mon passeport. | Here are my card and my passport. | यो मेरो कार्ड र राहदानी।
possessifs | phone | Quel est votre numéro ? | What is your number? | तपाईंको नम्बर के हो?
possessifs | home | Notre maison est près de l'école. | Our house is near the school. | हाम्रो घर विद्यालय नजिक छ।
demonstratifs | shop | Combien coûte cet ordinateur ? | How much is this computer? | यो कम्प्युटर कति पर्छ?
demonstratifs | work | Cette semaine, je travaille le soir. | This week I work evenings. | यो हप्ता म साँझ काम गर्छु।
demonstratifs | rent | Ces fenêtres sont neuves. | These windows are new. | यी झ्याल नयाँ हुन्।
verbes-er | work | Tu travailles demain ? | Are you working tomorrow? | तिमी भोलि काम गर्छौ?
verbes-er | home | Mes parents habitent avec nous. | My parents live with us. | मेरा बुबाआमा हामीसँगै बस्नुहुन्छ।
verbes-er | bank | Je voudrais ouvrir un compte et je cherche un conseiller. | I would like to open an account and I am looking for an adviser. | म खाता खोल्न चाहन्छु र सल्लाहकार खोज्दै छु।
boot-verbes | shop | Tu achètes des légumes ? | Are you buying vegetables? | तिमी तरकारी किन्छौ?
boot-verbes | friends | Je t'appelle ce soir. | I'll call you tonight. | म आज साँझ तिमीलाई फोन गर्छु।
boot-verbes | work | Nous commençons un nouveau projet. | We are starting a new project. | हामी नयाँ परियोजना सुरु गर्दै छौँ।
negation | clinic | Je ne prends pas de médicaments. | I don't take any medicine. | म औषधि खान्नँ।
negation | rent | L'eau chaude ne marche pas. | The hot water is not working. | तातो पानी आउँदैन।
negation | shop | Nous n'acceptons pas les chèques. | We do not accept cheques. | हामी चेक लिँदैनौँ।
questions | bus | Est-ce que ce bus va au centre-ville ? | Does this bus go downtown? | यो बस सहरको केन्द्र जान्छ?
questions | rent | Est-ce que le chauffage est inclus ? | Is heating included? | हिटिङ समावेश छ?
questions | shop | Avez-vous une taille plus grande ? | Do you have a bigger size? | अझ ठूलो साइज छ?
mots-questions | bus | À quelle heure part le prochain bus ? | What time does the next bus leave? | अर्को बस कति बजे छुट्छ?
mots-questions | clinic | Depuis quand êtes-vous malade ? | Since when have you been ill? | कहिलेदेखि बिरामी हुनुहुन्छ?
mots-questions | school | Comment s'appelle son professeur ? | What is his teacher's name? | उसको शिक्षकको नाम के हो?
pronominaux | home | Les enfants se couchent à vingt heures. | The children go to bed at eight p.m. | बच्चाहरू बेलुका आठ बजे सुत्छन्।
pronominaux | work | Je me dépêche, je suis en retard. | I am hurrying, I am late. | म हतारमा छु, ढिलो भयो।
pronominaux | friends | On s'appelle demain ? | Shall we call each other tomorrow? | भोलि फोनमा कुरा गरौँ?
heure | clinic | Le docteur arrive à neuf heures et quart. | The doctor arrives at quarter past nine. | डाक्टर सवा नौ बजे आउनुहुन्छ।
heure | bus | Le train part à dix-huit heures trente. | The train leaves at six thirty p.m. | रेल साँझ साढे छ बजे छुट्छ।
heure | work | Ma pause est à midi. | My break is at noon. | मेरो विश्राम बाह्र बजे हुन्छ।
date | office | Mon rendez-vous est le premier juin. | My appointment is on the first of June. | मेरो भेट जुन १ मा छ।
date | rent | Le bail commence en juillet. | The lease starts in July. | घरभाडा सम्झौता जुलाईमा सुरु हुन्छ।
date | school | Il n'y a pas d'école le lundi. | There is no school on Mondays. | सोमबार विद्यालय हुँदैन।
meteo | phone | Il pleut chez toi ? | Is it raining at your place? | तिमीकहाँ पानी परिरहेको छ?
meteo | bus | Il y a du vent, tiens ton chapeau ! | It is windy, hold your hat! | हावा चलेको छ, टोपी समात!
meteo | friends | Il fait beau, on sort ? | The weather is nice, shall we go out? | मौसम राम्रो छ, बाहिर जाऔँ?
ily-a-prepositions | rent | Il y a une laveuse au sous-sol. | There is a washing machine in the basement. | तल भुइँ तलामा लुगा धुने मेसिन छ।
ily-a-prepositions | shop | Le lait est derrière le pain. | The milk is behind the bread. | दूध पाउरोटी पछाडि छ।
ily-a-prepositions | bus | L'hôpital est entre l'école et le parc. | The hospital is between the school and the park. | अस्पताल विद्यालय र पार्कको बीचमा छ।
contractions | bus | Je descends au prochain arrêt. | I get off at the next stop. | म अर्को बिसौनीमा ओर्लन्छु।
contractions | work | Je parle aux clients toute la journée. | I talk to customers all day. | म दिनभर ग्राहकसँग कुरा गर्छु।
contractions | home | Nous revenons du marché. | We are coming back from the market. | हामी बजारबाट फर्कँदै छौँ।
aller-venir | clinic | Je vais chez le médecin cet après-midi. | I am going to the doctor this afternoon. | म आज दिउँसो डाक्टरकहाँ जान्छु।
aller-venir | friends | Tu viens à la fête samedi ? | Are you coming to the party on Saturday? | तिमी शनिबार भोजमा आउँछौ?
aller-venir | work | Comment allez-vous au travail ? | How do you go to work? | तपाईं काममा कसरी जानुहुन्छ?
pays | office | Je suis né en Inde et je vis au Canada. | I was born in India and I live in Canada. | म भारतमा जन्मेँ र क्यानडामा बस्छु।
pays | friends | Elle va aux États-Unis cet été. | She is going to the United States this summer. | ऊ यो गर्मीमा अमेरिका जाँदै छे।
pays | home | Ce soir, on mange chez ma tante. | Tonight we are eating at my aunt's. | आज साँझ फुपूकहाँ खान्छौँ।
faire | home | Qui fait la vaisselle ce soir ? | Who is doing the dishes tonight? | आज साँझ भाँडा कसले माझ्छ?
faire | friends | On fait une promenade ? | Shall we go for a walk? | हिँड्न जाऔँ?
faire | work | Vous faites quel métier ? | What job do you do? | तपाईं के पेसा गर्नुहुन्छ?
partitif | shop | Je voudrais du fromage et de la viande. | I would like some cheese and some meat. | मलाई चिज र मासु चाहियो।
partitif | cafe | Vous voulez du sucre ? | Do you want sugar? | चिनी चाहिन्छ?
partitif | home | Il n'y a pas assez de sel. | There is not enough salt. | नुन पुगेन।
verbes-ir-re | shop | Vous vendez des cartes de bus ? | Do you sell bus cards? | तपाईं बस कार्ड बेच्नुहुन्छ?
verbes-ir-re | office | Choisissez une date, s'il vous plaît. | Choose a date, please. | मिति छान्नुहोस्।
verbes-ir-re | home | Mon bébé dort bien la nuit. | My baby sleeps well at night. | मेरो बच्चा राति राम्ररी सुत्छ।
prendre-boire | clinic | Prenez ce médicament deux fois par jour. | Take this medicine twice a day. | यो औषधि दिनको दुई पटक खानुहोस्।
prendre-boire | cafe | Vous buvez quelque chose ? | Will you drink something? | केही पिउनुहुन्छ?
prendre-boire | school | Mon fils apprend le français vite. | My son learns French fast. | मेरो छोरो छिटो फ्रेन्च सिक्छ।
vouloir-pouvoir-devoir | bank | Je veux envoyer de l'argent au Népal. | I want to send money to Nepal. | म नेपाल पैसा पठाउन चाहन्छु।
vouloir-pouvoir-devoir | work | Est-ce que je peux partir plus tôt ? | Can I leave earlier? | के म चाँडै जान सक्छु?
vouloir-pouvoir-devoir | office | Vous devez signer ce document. | You must sign this document. | तपाईंले यो कागजमा हस्ताक्षर गर्नुपर्छ।
futur-proche | rent | Nous allons visiter un logement samedi. | We are going to visit a flat on Saturday. | हामी शनिबार एउटा घर हेर्न जाँदै छौँ।
futur-proche | home | Je vais préparer le souper. | I am going to make supper. | म बेलुकाको खाना बनाउन लाग्दै छु।
futur-proche | work | Ils vont embaucher deux personnes. | They are going to hire two people. | उनीहरू दुई जनालाई काममा राख्दै छन्।
passe-compose | bus | J'ai raté mon bus ce matin. | I missed my bus this morning. | आज बिहान मेरो बस छुट्यो।
passe-compose | work | Elle a commencé hier. | She started yesterday. | उसले हिजो सुरु गरी।
passe-compose | home | Nous sommes rentrés tard. | We came home late. | हामी ढिलो घर फर्क्यौँ।
toniques | phone | C'est moi, je suis en bas. | It's me, I'm downstairs. | म हुँ, म तल छु।
toniques | home | Ils dînent chez eux ce soir. | They are having dinner at their place tonight. | उनीहरू आज साँझ आफ्नै घरमा खान्छन्।
toniques | work | Je travaille avec lui le lundi. | I work with him on Mondays. | म सोमबार उससँग काम गर्छु।
connecteurs | phone | Je suis en retard parce qu'il neige. | I am late because it is snowing. | हिउँ परेकाले म ढिलो भएँ।
connecteurs | rent | L'appartement est petit, mais il est propre. | The flat is small, but it is clean. | घर सानो छ, तर सफा छ।
connecteurs | shop | Je prends du riz et des œufs. | I'll take rice and eggs. | म चामल र अण्डा लिन्छु।
comparer | shop | Ce téléphone est plus cher que l'autre. | This phone is more expensive than the other. | यो फोन अर्कोभन्दा महँगो छ।
comparer | home | Il fait moins froid qu'hier. | It is less cold than yesterday. | हिजोभन्दा कम जाडो छ।
comparer | rent | Le nouveau quartier est aussi calme que l'ancien. | The new area is as quiet as the old one. | नयाँ टोल पुरानो जत्तिकै शान्त छ।
imperatif | bus | Prenez la première rue à gauche. | Take the first street on the left. | पहिलो सडक बायाँ जानुहोस्।
imperatif | home | Ferme la porte, s'il te plaît. | Close the door, please. | ढोका बन्द गर न।
imperatif | clinic | Respirez lentement. | Breathe slowly. | बिस्तारै सास फेर्नुहोस्।
pc-avoir | clinic | J'ai pris le médicament ce matin. | I took the medicine this morning. | मैले आज बिहान औषधि खाएँ।
pc-avoir | shop | Elle a oublié son sac. | She forgot her bag. | उसले झोला बिर्सी।
pc-avoir | phone | Ils n'ont pas répondu. | They did not answer. | उनीहरूले उठाएनन्।
pc-etre | work | Mon patron est parti à Calgary. | My boss has gone to Calgary. | मेरो हाकिम क्यालगरी गए।
pc-etre | bus | Nous sommes descendus trop tôt. | We got off too early. | हामी चाँडै ओर्लियौँ।
pc-etre | home | Les enfants se sont réveillés à six heures. | The children woke up at six. | बच्चाहरू छ बजे उठे।
imparfait | work | Avant, je travaillais dans un hôtel. | Before, I worked in a hotel. | पहिले म होटलमा काम गर्थेँ।
imparfait | school | Ma prof était très patiente. | My teacher was very patient. | मेरी शिक्षक धेरै धैर्यवान् हुनुहुन्थ्यो।
imparfait | home | Nous mangions toujours ensemble. | We always used to eat together. | हामी सधैँ सँगै खान्थ्यौँ।
pc-ou-imparfait | bus | Je marchais quand il a commencé à neiger. | I was walking when it started to snow. | म हिँड्दै गर्दा हिउँ पर्न थाल्यो।
pc-ou-imparfait | shop | Le magasin était fermé, donc je suis rentré. | The shop was closed, so I went home. | पसल बन्द थियो, त्यसैले म घर फर्केँ।
pc-ou-imparfait | clinic | J'avais mal à la gorge et j'ai vu le médecin. | I had a sore throat and I saw the doctor. | घाँटी दुखेको थियो र मैले डाक्टर भेटेँ।
passe-recent | work | Je viens de finir ma pause. | I have just finished my break. | मेरो विश्राम भर्खर सकियो।
passe-recent | phone | Elle vient de sortir, rappelez plus tard. | She has just gone out, call back later. | उनी भर्खर निस्किइन्, पछि फोन गर्नुहोस्।
passe-recent | home | Nous venons de manger, merci. | We have just eaten, thank you. | हामीले भर्खर खायौँ, धन्यवाद।
futur-simple | office | Vous recevrez une lettre dans deux semaines. | You will receive a letter in two weeks. | दुई हप्तामा तपाईंले चिठी पाउनुहुनेछ।
futur-simple | friends | On ira au lac cet été. | We will go to the lake this summer. | यो गर्मीमा हामी ताल जानेछौँ।
futur-simple | work | Tu auras un meilleur salaire. | You will have a better salary. | तिम्रो तलब राम्रो हुनेछ।
conditionnel | cafe | Je voudrais un thé au lait. | I would like a tea with milk. | मलाई दूध चिया चाहिएको थियो।
conditionnel | phone | Pourrais-je parler à madame Côté ? | Could I speak to Mrs Côté? | म श्रीमती Côté सँग कुरा गर्न सक्छु कि?
conditionnel | friends | Tu devrais dormir un peu. | You should sleep a little. | तिमीले अलि सुत्नुपर्छ।
durees | clinic | J'ai de la fièvre depuis deux jours. | I have had a fever for two days. | मलाई दुई दिनदेखि ज्वरो छ।
durees | work | J'ai été serveur pendant un an. | I was a waiter for one year. | म एक वर्षसम्म वेटर थिएँ।
durees | rent | Nous avons déménagé il y a trois mois. | We moved three months ago. | हामी तीन महिनाअघि सर्‍यौँ।
cod | friends | Ce film, je l'adore ! | This film, I love it! | यो फिल्म मलाई धेरै मन पर्छ!
cod | work | Le rapport ? Je le finis ce soir. | The report? I'll finish it tonight. | रिपोर्ट? म आज साँझ सक्छु।
cod | school | Mes enfants ? Je les attends ici. | My children? I am waiting for them here. | मेरा बच्चा? म यहीँ पर्खिरहेको छु।
coi | home | Je lui prépare une surprise. | I am preparing a surprise for him / her. | म उसका लागि अचम्मको कुरा तयार गर्दै छु।
coi | rent | Nous leur payons le loyer le premier du mois. | We pay them the rent on the first of the month. | हामी महिनाको १ गते उनीहरूलाई भाडा तिर्छौँ।
coi | office | Pouvez-vous me donner un formulaire ? | Can you give me a form? | मलाई एउटा फारम दिन सक्नुहुन्छ?
y-en | shop | Des pommes ? J'en prends six. | Apples? I'll take six. | स्याउ? म छवटा लिन्छु।
y-en | bus | Le musée ? On y va en métro. | The museum? We go there by metro. | सङ्ग्रहालय? हामी मेट्रोमा जान्छौँ।
y-en | home | Du pain ? Il en reste un peu. | Bread? There is a little left. | पाउरोटी? अलिकति बाँकी छ।
relatifs | rent | Je cherche un logement qui a un balcon. | I am looking for a flat that has a balcony. | म बार्दली भएको घर खोज्दै छु।
relatifs | shop | Voici la veste que je veux. | Here is the jacket that I want. | मैले चाहेको ज्याकेट यही हो।
relatifs | work | Le bureau où je travaille est au centre-ville. | The office where I work is downtown. | म काम गर्ने कार्यालय सहरको केन्द्रमा छ।
superlatif | bus | C'est le trajet le plus rapide. | It is the fastest route. | यो सबैभन्दा छिटो बाटो हो।
superlatif | friends | Tu es ma meilleure amie. | You are my best friend. | तिमी मेरी सबैभन्दा मिल्ने साथी हौ।
superlatif | shop | Quel est le modèle le moins cher ? | Which is the cheapest model? | सबैभन्दा सस्तो मोडेल कुन हो?
adverbes | work | Elle travaille rapidement et bien. | She works fast and well. | ऊ छिटो र राम्ररी काम गर्छे।
adverbes | home | Nous mangeons rarement au restaurant. | We rarely eat at a restaurant. | हामी विरलै रेस्टुरेन्टमा खान्छौँ।
adverbes | clinic | Je dors mal en ce moment. | I am sleeping badly at the moment. | अहिले मलाई राम्ररी निद्रा लाग्दैन।
quelquun-personne | shop | Vous cherchez quelque chose ? | Are you looking for something? | केही खोज्दै हुनुहुन्छ?
quelquun-personne | rent | Rien ne marche dans cette cuisine ! | Nothing works in this kitchen! | यो भान्सामा केही चल्दैन!
quelquun-personne | friends | Je n'ai jamais mangé de poutine. | I have never eaten poutine. | मैले कहिल्यै poutine खाएको छैन।`) as unknown as string[][]

const missions = rows(`alphabet | Spell your full name and your street aloud, without stopping. | आफ्नो पूरा नाम र सडकको हिज्जे नरोकी भन्नुहोस्।
voyelles | Read five food packets at home and circle ou, oi, au and eau. | घरका पाँच खानेकुराका प्याकेट पढेर ou, oi, au, eau मा गोलो लगाउनुहोस्।
les-e | Say le / les ten times and record yourself. Can you hear the difference? | le / les दस पटक भनेर रेकर्ड गर्नुहोस्। फरक सुनिन्छ?
nasales | Name five things at home that have on, an or in: pain, maison, enfant… | घरका on, an, in भएका पाँच कुरा भन्नुहोस्: pain, maison, enfant…
consonnes | Find three French signs or labels and say every c and g correctly. | तीनवटा फ्रेन्च साइनबोर्ड वा लेबलमा c र g सही भन्नुहोस्।
graphies | Collect ten words that end in -tion. You already know them from English. | -tion मा सकिने दस शब्द जम्मा गर्नुहोस्। अङ्ग्रेजीबाट चिन्नुहुन्छ।
rythme | Clap and say your address, one clap per syllable. | हरेक अक्षरमा ताली बजाउँदै ठेगाना भन्नुहोस्।
sons | Say your age and the time with ans and heures, and make the link. | ans र heures सँग उमेर र समय भन्नुहोस्, आवाज जोडेर।
saluer | Greet three people today with bonjour + madame or monsieur. | आज तीन जनालाई bonjour + madame वा monsieur भन्नुहोस्।
tu-vous | List ten people you know. Write tu or vous next to each. | चिनेका दस जनाको नाम लेखेर tu वा vous राख्नुहोस्।
nombres | Read every price you see today in French. | आज देखेका सबै मूल्य फ्रेन्चमा पढ्नुहोस्।
survie | Put the three rescue sentences on your phone lock screen. | तीन उद्धार वाक्य फोनको लक स्क्रिनमा राख्नुहोस्।
pronoms | Say who is at home now: il, elle, nous, ils… | अहिले घरमा को छ भन्नुहोस्: il, elle, nous, ils…
etre | Describe three people in one sentence each with est or sont. | est वा sont ले तीन व्यक्तिको वर्णन गर्नुहोस्।
nationalite | Introduce two friends: name, nationality, job. | दुई साथीको परिचय दिनुहोस्: नाम, राष्ट्रियता, पेसा।
cest-ilest | Show three family photos and say c'est… then il / elle est… | परिवारका तीन फोटो देखाएर c'est… अनि il / elle est… भन्नुहोस्।
avoir | Say five things in your bag: j'ai… | झोलाका पाँच कुरा भन्नुहोस्: j'ai…
avoir-expressions | Each time you are hungry, thirsty or cold today, say it in French. | आज भोक, तिर्खा वा जाडो लाग्दा फ्रेन्चमा भन्नुहोस्।
genre | Put blue and red stickers on ten objects at home: un / une. | घरका दस वस्तुमा नीलो र रातो स्टिकर टाँस्नुहोस्: un / une।
articles | Write your shopping list with un, une or des. | किनमेल सूची un, une, des सहित लेख्नुहोस्।
pluriel | Count things in your kitchen: deux tasses, trois couteaux… | भान्साका वस्तु गन्नुहोस्: deux tasses, trois couteaux…
adjectifs | Describe your clothes today with colours. | आज लगाएका लुगा रङसहित वर्णन गर्नुहोस्।
possessifs | Present your family: mon, ma, mes. | mon, ma, mes ले परिवारको परिचय दिनुहोस्।
demonstratifs | Point at five things and say ce, cet, cette or ces. | पाँच वस्तु देखाएर ce, cet, cette, ces भन्नुहोस्।
verbes-er | Say five things you do every day with -er verbs. | दिनहुँ गर्ने पाँच काम -er क्रियामा भन्नुहोस्।
boot-verbes | Draw the boot from memory for acheter. | acheter को बुट सम्झेर कोर्नुहोस्।
negation | Say five things you do not do or do not have. | तपाईं नगर्ने वा नभएका पाँच कुरा भन्नुहोस्।
questions | Prepare three questions for a landlord. | घरधनीलाई सोध्ने तीन प्रश्न तयार गर्नुहोस्।
mots-questions | Interview a friend with five question words. | पाँच प्रश्न शब्दले साथीको अन्तर्वार्ता लिनुहोस्।
pronominaux | Describe your morning while you are doing it. | बिहानका काम गर्दै फ्रेन्चमा भन्नुहोस्।
heure | Set your phone to 24 hours and read the time in French all day. | फोनलाई २४ घण्टामा राखेर दिनभर समय फ्रेन्चमा पढ्नुहोस्।
date | Say today's date and three family birthdays. | आजको मिति र परिवारका तीन जन्मदिन भन्नुहोस्।
meteo | Give a weather report from your window. | झ्यालबाट हेरेर मौसम बताउनुहोस्।
ily-a-prepositions | Hide your keys and explain in French where they are. | साँचो लुकाएर कहाँ छ फ्रेन्चमा भन्नुहोस्।
contractions | Say where you go this week: au, à la, à l', aux. | यो हप्ता कहाँ जानुहुन्छ भन्नुहोस्: au, à la, à l', aux।
aller-venir | Say where you come from and where you are going today. | कहाँबाट आउनुभयो र आज कहाँ जाँदै हुनुहुन्छ भन्नुहोस्।
pays | Name six countries with au, en or aux. | छ देश au, en, aux सहित भन्नुहोस्।
faire | Say who does which housework at home. | घरमा कसले कुन काम गर्छ भन्नुहोस्।
partitif | Say what you ate today with du, de la, des. | आज खाएको कुरा du, de la, des सहित भन्नुहोस्।
verbes-ir-re | Tell at what time you finish, leave and sleep. | कति बजे सक्नुहुन्छ, निस्कनुहुन्छ र सुत्नुहुन्छ भन्नुहोस्।
prendre-boire | Order for two people in a café, aloud. | क्याफेमा दुई जनाका लागि ठूलो स्वरमा अर्डर गर्नुहोस्।
vouloir-pouvoir-devoir | Say one thing you want, one you can and one you must do today. | आज चाहेको, सक्ने र गर्नैपर्ने एक-एक कुरा भन्नुहोस्।
futur-proche | Say your plans for the weekend. | सप्ताहन्तको योजना भन्नुहोस्।
passe-compose | Say three things you did yesterday. | हिजो गरेका तीन कुरा भन्नुहोस्।
toniques | Answer « Qui parle français ici ? » with moi, lui, elle, nous. | « Qui parle français ici ? » को जवाफ moi, lui, elle, nous ले दिनुहोस्।
connecteurs | Explain why you are learning French with parce que, mais and donc. | parce que, mais, donc ले किन फ्रेन्च सिक्दै हुनुहुन्छ भन्नुहोस्।
comparer | Compare your city in Nepal with your city in Canada. | नेपाल र क्यानडाका आफ्ना सहर तुलना गर्नुहोस्।
imperatif | Give directions from your home to the nearest shop. | घरबाट नजिकको पसलसम्मको बाटो बताउनुहोस्।
pc-avoir | Write a three-line diary for yesterday. | हिजोको तीन लाइनको डायरी लेख्नुहोस्।
pc-etre | Tell the story of your arrival in Canada or your last trip. | क्यानडा आएको वा पछिल्लो यात्राको कथा भन्नुहोस्।
imparfait | Describe your childhood home in five sentences. | बाल्यकालको घर पाँच वाक्यमा वर्णन गर्नुहोस्।
pc-ou-imparfait | Tell one funny story: first the scene, then what happened. | एउटा रमाइलो कथा भन्नुहोस्: पहिले दृश्य, अनि घटना।
passe-recent | Every hour, say what you have just done. | हरेक घण्टा भर्खरै के गर्नुभयो भन्नुहोस्।
futur-simple | Write five promises to yourself for next year. | आउँदो वर्षका पाँच वाचा लेख्नुहोस्।
conditionnel | Change three orders into polite requests. | तीन आदेशलाई शिष्ट अनुरोधमा बदल्नुहोस्।
durees | Say how long you have lived, worked and studied where you are. | कहिलेदेखि बस्दै, काम गर्दै, पढ्दै हुनुहुन्छ भन्नुहोस्।
cod | Answer five "do you like…?" questions with je l'aime or je les aime. | "मन पर्छ?" भन्ने पाँच प्रश्नको जवाफ je l'aime वा je les aime ले दिनुहोस्।
coi | Say what you give or write to your parents: je leur… | बुबाआमालाई के दिनुहुन्छ वा लेख्नुहुन्छ भन्नुहोस्: je leur…
y-en | Say how often you go to three places: j'y vais… | तीन ठाउँमा कति पटक जानुहुन्छ भन्नुहोस्: j'y vais…
relatifs | Describe your dream job in three sentences with qui, que and où. | qui, que, où ले सपनाको काम तीन वाक्यमा वर्णन गर्नुहोस्।
superlatif | Name the best, the cheapest and the biggest place in your area. | टोलको सबैभन्दा राम्रो, सस्तो र ठूलो ठाउँ भन्नुहोस्।
adverbes | Say how often you do five things: toujours, souvent, jamais… | पाँच काम कति पटक गर्नुहुन्छ भन्नुहोस्: toujours, souvent, jamais…
quelquun-personne | Look around a room: say who and what is there, and what is not. | कोठामा हेरेर को र के छ, के छैन भन्नुहोस्।`) as unknown as string[][]

/** topic id → [place, sentence] */
export const USAGE: Record<string, { place: string; row: Row }[]> = {}
for (const [id, place, fr, en, np] of usage) (USAGE[id] ??= []).push({ place, row: [fr, en, np] })
export const MISSION: Record<string, Text> = Object.fromEntries(missions.map(([id, en, np]) => [id, { en, np }]))
