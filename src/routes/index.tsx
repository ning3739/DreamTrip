import { createFileRoute } from '@tanstack/react-router'
import { LANG_COOKIE } from '../lib/lang'

/**
 * "/" on a static host: a tiny page that sends the visitor to /zh or /en.
 * Saved choice (cookie set by the language switch) wins, then the browser language.
 * The inline script runs before any app code, so the redirect is immediate.
 */
const redirectScript = `(function(){try{var m=document.cookie.match(/(?:^|; )${LANG_COOKIE}=(zh|en)/);var l=m?m[1]:null;if(!l){var langs=(navigator.languages||[navigator.language||'']).map(function(x){return String(x).toLowerCase()});for(var i=0;i<langs.length;i++){if(langs[i].indexOf('zh')===0){l='zh';break}if(langs[i].indexOf('en')===0){l='en';break}}}location.replace('/'+(l||'zh')+'/')}catch(e){location.replace('/zh/')}})()`

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [{ title: '新西兰梦想旅行 NZ DreamTrip' }, { name: 'robots', content: 'noindex' }],
  }),
  component: LanguageGate,
})

function LanguageGate() {
  return (
    <main className="wrap not-found">
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <div className="stack" style={{ justifyItems: 'center' }}>
        <a className="btn btn-primary" href="/zh/">
          中文
        </a>
        <a className="btn btn-outline" href="/en/">
          English
        </a>
      </div>
    </main>
  )
}
