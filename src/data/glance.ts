// "At a glance" pictures for the skill sections of My learning and the exam chapters: combination, example, trick, mistake.
import { rows, t, type Row, type Text } from './levels/types'

export interface GlanceData { formula: string[]; ex: Row; trick: Text; wrong: { no: string; yes: string; why: Text } }
const g = (formula: string[], ex: string, trick: Text, no: string, yes: string, why: Text): GlanceData => ({ formula, ex: rows(ex)[0], trick, wrong: { no, yes, why } })

export const SKILL_GLANCE: Record<string, GlanceData> = {
  pronunciation: g(['les#x + amis#n = les‿amis#a', 'petit#a + e#x = petite#a'], "J'ai deux enfants. | I have two children. | मेरा दुई बच्चा छन्।",
    t('A vowel is an alarm clock: it wakes the silent letter before it.', 'स्वर अलार्म घडी हो: अघिल्लो मौन अक्षर ब्युँझाउँछ।'), 'pe-ti-t', 'petit', t('The last consonant usually sleeps.', 'अन्तिम व्यञ्जन प्रायः सुत्छ।')),
  spoken: g(['je#s + ne#x + sais#v + pas#x', 'je#s + sais#v + pas#x'], 'Je sais pas. | I don\'t know. | मलाई थाहा छैन।',
    t('The ear hears "pas", not "ne". Listen for pas.', 'कानले "ne" होइन, "pas" सुन्छ। pas खोज्नुहोस्।'), 'Ouais, madame.', 'Oui, madame.', t('ouais is only for friends. Say oui to a customer or an examiner.', 'ouais साथीलाई मात्र। ग्राहक वा परीक्षकलाई oui भन्नुहोस्।')),
  grammar: g(['je#s + mange#v + du riz#n', 'je#s + ne#x + mange#v + pas#x + de riz#n'], 'Je travaille à Toronto. | I work in Toronto. | म टोरन्टोमा काम गर्छु।',
    t('Who first, verb second. In Nepali the verb waits until the end; in French it comes early.', 'पहिले को, दोस्रो क्रिया। नेपालीमा क्रिया अन्त्यमा पर्खन्छ, फ्रेन्चमा चाँडै आउँछ।'), 'Je du riz mange.', 'Je mange du riz.', t('The verb comes right after the person.', 'क्रिया व्यक्तिको ठीक पछि आउँछ।')),
  vocabulary: g(['un#x + livre#n', 'une#x + pomme#n'], "J'achète une pomme. | I am buying an apple. | म एउटा स्याउ किन्दै छु।",
    t('Give each noun a colour in your head: un = blue, une = red.', 'हरेक नामलाई मनमा रङ दिनुहोस्: un = नीलो, une = रातो।'), 'table', 'une table', t('Learn the noun with un or une, never alone.', 'नाम un वा une सँगै सिक्नुहोस्, एक्लै होइन।')),
  reading: g(['où#x + quand#x + combien#x'], "C'est ouvert de neuf heures à midi. | It is open from nine to noon. | नौ बजेदेखि मध्याह्नसम्म खुला छ।",
    t('Read the question first. Then hunt in the text like a detective.', 'पहिले प्रश्न पढ्नुहोस्। अनि जासुस जस्तै पाठमा खोज्नुहोस्।'), 'library = librairie', 'la bibliothèque', t('librairie looks like library, but it is a bookshop.', 'librairie हेर्दा library जस्तो, तर पुस्तक पसल हो।')),
  writing: g(['bonjour#o + je vous écris pour#v + merci#o'], 'Je vous écris pour demander un rendez-vous. | I am writing to ask for an appointment. | म भेट्ने समय माग्न लेख्दै छु।',
    t('A letter is a burger: hello and thank you are the bread, your reason is the filling.', 'चिठी बर्गर हो: नमस्ते र धन्यवाद रोटी, कारण भित्रको भाग।'), 'Je veux un rendez-vous.', 'Je voudrais un rendez-vous.', t('je veux sounds like an order. je voudrais is polite.', 'je veux आदेश जस्तो सुनिन्छ। je voudrais नम्र हो।')),
  speaking: g(["j'aime Montréal#v + parce que#x + c'est vivant#a"], "J'aime mon travail parce que c'est intéressant. | I like my job because it is interesting. | मलाई मेरो काम मन पर्छ किनभने यो रोचक छ।",
    t('Three fingers: idea, because, example. Touch each finger while you speak.', 'तीन औँला: विचार, किनभने, उदाहरण। बोल्दा हरेक औँला छुनुहोस्।'), '… … …', 'Alors, voyons…', t('Never stay silent. This phrase gives you two seconds to think.', 'चुप नबस्नुहोस्। यो वाक्यले सोच्न दुई सेकेन्ड दिन्छ।')),
  exam: g(['question#n + mots-clés#x + réponse#a'], "Pourriez-vous répéter, s'il vous plaît ? | Could you repeat, please? | कृपया दोहोर्याइदिनुहुन्छ?",
    t('Cross out two wrong answers first. Then only two are left.', 'पहिले दुई गलत उत्तर काट्नुहोस्। अनि दुई मात्र बाँकी।'), 'Salut, monsieur !', 'Bonjour, monsieur !', t('Use formal words with an examiner or an office.', 'परीक्षक वा कार्यालयसँग औपचारिक शब्द प्रयोग गर्नुहोस्।')),
  canada: g(['fin#n + de#x + semaine#n = fin de semaine#a'], 'Bonne fin de semaine ! | Have a nice weekend! | सप्ताहन्त राम्रो होस्!',
    t('Meals in Québec: déjeuner is morning, dîner is noon, souper is evening.', 'Québec मा खाना: déjeuner बिहान, dîner दिउँसो, souper बेलुका।'), 'le dîner = 19 h', 'le souper', t('In Québec the evening meal is le souper.', 'Québec मा बेलुकाको खाना le souper हो।')),
}
export const EXAM_GLANCE: Record<string, GlanceData> = {
  listening: g(['qui#s + où#x + quand#x + pourquoi#x'], 'Le train a vingt minutes de retard. | The train is twenty minutes late. | रेल बीस मिनेट ढिलो छ।',
    t('Read the question before the sound starts. Your ear then knows what to catch.', 'आवाज सुरु हुनुअघि प्रश्न पढ्नुहोस्। अनि कानलाई के समात्ने थाहा हुन्छ।'), '13 = trente', 'treize', t('treize is 13, trente is 30. Listen for z or t.', 'treize १३, trente ३०। z कि t सुन्नुहोस्।')),
  reading: g(['question#n + mots-clés#x + preuve#a'], 'Le magasin est fermé le dimanche. | The shop is closed on Sundays. | पसल आइतबार बन्द हुन्छ।',
    SKILL_GLANCE.reading.trick, "Je n'ai pas dix dollars.", "Je n'ai que dix dollars.", t('ne … que is not a "no". It means only: I have only ten dollars.', 'ne … que "होइन" होइन। अर्थ "मात्र": मसँग दस डलर मात्र छ।')),
  writing: SKILL_GLANCE.writing,
  speaking: SKILL_GLANCE.speaking,
}
