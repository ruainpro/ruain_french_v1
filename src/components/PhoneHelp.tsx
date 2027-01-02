// How to keep the site on an iPhone as an app, and whether it is ready to work without internet.
import { useEffect, useState } from 'react'
import { Bi } from '../lib/i18n'
import { BT, More } from './Doc'

const installed = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true

export default function PhoneHelp() {
  const [ready, setReady] = useState(false)
  const [app] = useState(installed)
  useEffect(() => {
    let on = true
    void navigator.serviceWorker?.ready.then(() => on && setReady(true))
    return () => { on = false }
  }, [])
  return (
    <>
      {ready && <p data-offline className="mt-3 text-[15px] text-green-800 dark:text-green-300">✅ <Bi en="Saved on this device: lessons, texts and words open without internet." np="यो उपकरणमा सुरक्षित: पाठ, पढ्ने पाठ र शब्द इन्टरनेटबिना खुल्छन्।" /></p>}
      {!app && (
        <More t={{ en: '📲 Put it on your iPhone like an app', np: '📲 iPhone मा एपजस्तै राख्नुहोस्' }}>
          <ol className="list-decimal space-y-2 pl-6 leading-7 marker:font-bold marker:text-fr-link">
            {[
              { en: 'Open this page in Safari, on Wi-Fi.', np: 'यो पाना Safari मा, Wi-Fi मा खोल्नुहोस्।' },
              { en: 'Press Share (it can be behind the ••• button).', np: 'Share थिच्नुहोस् (••• बटनभित्र हुन सक्छ)।' },
              { en: 'Press "Add to Home Screen", then "Add".', np: '"Add to Home Screen", अनि "Add" थिच्नुहोस्।' },
              { en: 'Open it once from the new icon while you still have Wi-Fi.', np: 'Wi-Fi हुँदै नयाँ आइकनबाट एक पटक खोल्नुहोस्।' },
              { en: 'From now on, always use the icon: your progress is kept there.', np: 'अबदेखि सधैँ आइकन चलाउनुहोस्: तपाईंको प्रगति त्यहीँ रहन्छ।' },
            ].map((t) => <li key={t.en}><BT t={t} /></li>)}
          </ol>
          <p className="mt-3"><BT t={{ en: 'To move your progress from the computer: press ⚙ Settings → Download backup there, send the file to your iPhone, then press ⋯ More → Settings → Restore backup here. Videos need internet.', np: 'कम्प्युटरको प्रगति सार्न: त्यहाँ ⚙ सेटिङ → ब्याकअप डाउनलोड थिच्नुहोस्, फाइल iPhone मा पठाउनुहोस्, अनि यहाँ ⋯ थप → सेटिङ → ब्याकअप फर्काउनुहोस् थिच्नुहोस्। भिडियोलाई इन्टरनेट चाहिन्छ।' }} /></p>
        </More>
      )}
    </>
  )
}
