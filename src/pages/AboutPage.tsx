// About the creator, how to get in touch, and credits (/about). Linked from the bottom of every page.
import { CHANNEL } from '../data/levels/videos'
import { Bi } from '../lib/i18n'
import { BT, DocPage, DocTitle, H2, P, UL } from '../components/Doc'
import { Fr } from '../components/Sound'

const CREATOR = { name: 'Rupesh Chaulagain', phone: '647 449 1794', tel: '+16474491794', email: 'rupeshchaulagaincan@gmail.com' }

const CONTACT = [
  { icon: '📞', href: `tel:${CREATOR.tel}`, text: CREATOR.phone, en: 'Phone', np: 'फोन' },
  { icon: '✉️', href: `mailto:${CREATOR.email}`, text: CREATOR.email, en: 'Email', np: 'इमेल' },
]

const CREDITS = [
  { en: `Videos: « ${CHANNEL} » and the other YouTube channels linked on this site. Each video belongs to its own creator.`, np: `भिडियो: « ${CHANNEL} » र यो साइटमा लिङ्क गरिएका अरू YouTube च्यानल। हरेक भिडियो त्यसकै निर्माताको हो।` },
  { en: 'Lessons, pictures and code: made with the help of Claude, an AI assistant.', np: 'पाठ, चित्र र कोड: AI सहायक Claude को मद्दतले बनाइएको।' },
  { en: 'French voice: the one on your own phone or computer.', np: 'फ्रेन्च आवाज: तपाईंकै फोन वा कम्प्युटरको।' },
]

export default function AboutPage() {
  return (
    <DocPage>
      <DocTitle title={{ en: 'About the creator', np: 'निर्माताको बारेमा' }} />
      <section data-creator data-nopop className="my-6 rounded-3xl bg-bar p-6 text-center text-white sm:p-8">
        <span className="mx-auto grid size-24 place-items-center rounded-full bg-fr-blue font-display text-4xl font-bold" aria-hidden="true">RC</span>
        <h2 className="mt-4 font-display text-3xl font-bold">{CREATOR.name}</h2>
        <p className="mt-1 text-white/85"><Bi en="Creator of this website" np="यो वेबसाइटका निर्माता" /></p>
        <ul className="mx-auto mt-6 grid max-w-2xl gap-3 sm:grid-cols-[2fr_3fr]">
          {CONTACT.map((c) => (
            <li key={c.href} className="min-w-0">
              <a href={c.href} className="block rounded-2xl bg-white/10 px-2 py-4 hover:bg-white/20">
                <span className="text-sm text-white/85">{c.icon} <Bi en={c.en} np={c.np} /></span>
                <span className="mt-1 block font-semibold max-[340px]:text-sm [overflow-wrap:anywhere]">{c.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <P t={{ en: `${CREATOR.name} created this website for people who speak Nepali or English and want to learn French for life in Canada, from the first sound to the TEF and TCF exams.`, np: `नेपाली वा अंग्रेजी बोल्ने र क्यानडामा बस्न फ्रेन्च सिक्न चाहनेका लागि ${CREATOR.name} ले यो वेबसाइट बनाउनुभएको हो। यहाँ पहिलो आवाजदेखि TEF र TCF परीक्षासम्म सिक्न सकिन्छ।` }} />
      <div className="my-4 rounded-2xl bg-fr-soft p-4">
        <Fr fr="Bienvenue sur mon site !" className="text-lg font-semibold" />
        <p className="text-[15px]">Welcome to my site! · <span className="font-np">मेरो साइटमा स्वागत छ!</span></p>
      </div>
      <P t={{ en: 'Found a mistake, or have an idea? Please call or write.', np: 'गल्ती भेटियो वा सुझाव छ? कृपया फोन वा इमेल गर्नुहोस्।' }} />
      <H2 t={{ en: 'Credits', np: 'श्रेय' }} />
      <UL items={CREDITS} />
      <p className="mt-6 text-[15px] text-fr-mute"><BT t={{ en: 'This is an independent study site. It is not an official TEF, TCF or Government of Canada website.', np: 'यो स्वतन्त्र अध्ययन साइट हो। यो TEF, TCF वा क्यानडा सरकारको आधिकारिक वेबसाइट होइन।' }} /></p>
    </DocPage>
  )
}
