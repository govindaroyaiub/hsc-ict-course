import { useState } from 'react'
import { T, useT } from '../lib/i18n'

function IpTool() {
  const t = useT()
  const [ip, setIp] = useState('192.168.1.10')
  const parts = ip.trim().split('.')
  const ok = parts.length === 4 && parts.every(p => /^\d{1,3}$/.test(p) && +p <= 255)
  return (
    <div className="tool">
      <div className="tool-h">{t('IPv4 address in binary', 'IPv4 ঠিকানা বাইনারিতে')}</div>
      <input className={'mono-in' + (ok ? '' : ' bad')} type="text" value={ip} onChange={e => setIp(e.target.value)} aria-label="IP" />
      {ok ? (
        <div className="chips">{parts.map((p, k) => <div key={k} className="chip"><span className="d">{p}</span><span className="m">{(+p).toString(2).padStart(8, '0')}</span><small>{t(`octet ${k + 1}`, `অক্টেট ${k + 1}`)}</small></div>)}</div>
      ) : <p className="err">{t('Four numbers from 0 to 255, separated by dots.', 'ডট দিয়ে আলাদা করা ০ থেকে ২৫৫ এর মধ্যে চারটি সংখ্যা।')}</p>}
      <p className="note">{t('4 octets × 8 bits = 32 bits, so IPv4 has 2³² ≈ 4.3 billion addresses. IPv6 uses 128 bits.', '৪ অক্টেট × ৮ বিট = ৩২ বিট, তাই IPv4 এ 2³² ≈ ৪৩০ কোটি ঠিকানা। IPv6 এ ১২৮ বিট।')}</p>
    </div>
  )
}

/** Tiny site-structure diagrams */
function Struct({ kind }: { kind: 'linear' | 'tree' | 'web' | 'hybrid' }) {
  const box = (x: number, y: number, l: string) => <g key={l + x + y}><rect x={x - 22} y={y - 13} width={44} height={26} rx={6} className="sbx" /><text x={x} y={y + 5} textAnchor="middle" className="sbt">{l}</text></g>
  const ln = (a: number[], b: number[]) => <line key={a.join() + b.join()} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="sln" />
  let s: React.ReactNode[] = []
  if (kind === 'linear') s = [ln([40, 60], [210, 60]), ...[40, 97, 153, 210].map((x, k) => box(x, 60, k ? 'P' + k : 'Home'))]
  if (kind === 'tree') s = [ln([125, 25], [55, 70]), ln([125, 25], [195, 70]), ln([55, 70], [25, 110]), ln([55, 70], [85, 110]), ln([195, 70], [195, 110]), box(125, 25, 'Home'), box(55, 70, 'A'), box(195, 70, 'B'), box(25, 110, 'A1'), box(85, 110, 'A2'), box(195, 110, 'B1')]
  if (kind === 'web') { const p = [[125, 22], [215, 65], [180, 112], [70, 112], [35, 65]]; s = [...p.flatMap((a, i) => p.slice(i + 1).map(b => ln(a, b))), ...p.map((a, k) => box(a[0], a[1], k ? 'P' + k : 'Home'))] }
  if (kind === 'hybrid') s = [ln([125, 25], [55, 70]), ln([125, 25], [195, 70]), ln([55, 70], [195, 70]), ln([55, 70], [55, 112]), ln([55, 112], [125, 112]), ln([125, 112], [195, 112]), box(125, 25, 'Home'), box(55, 70, 'A'), box(195, 70, 'B'), box(55, 112, 'A1'), box(125, 112, 'A2'), box(195, 112, 'A3')]
  return <svg viewBox="0 0 250 135" className="struct">{s}</svg>
}

export default function Concepts() {
  const t = useT()
  const S = [
    { k: 'linear' as const, en: 'Linear (sequential)', bn: 'লিনিয়ার (ক্রমিক)', den: 'Pages follow one after another, like a book. Good for tutorials.', dbn: 'বইয়ের মতো একটির পর একটি পেজ। টিউটোরিয়ালের জন্য ভালো।' },
    { k: 'tree' as const, en: 'Hierarchical (tree)', bn: 'হায়ারার্কিক্যাল (ট্রি)', den: 'Home page at the top, sections and sub-pages below. Most school and company sites.', dbn: 'উপরে হোম পেজ, নিচে বিভাগ ও উপ-পেজ। বেশিরভাগ স্কুল ও প্রতিষ্ঠানের সাইট।' },
    { k: 'web' as const, en: 'Web-linked (network)', bn: 'ওয়েব লিংকড (নেটওয়ার্ক)', den: 'Any page can link to any other. Flexible but easy to get lost in. Wikipedia.', dbn: 'যেকোনো পেজ থেকে যেকোনো পেজে যাওয়া যায়। নমনীয়, কিন্তু হারিয়ে যাওয়া সহজ। উইকিপিডিয়া।' },
    { k: 'hybrid' as const, en: 'Hybrid (mixed)', bn: 'হাইব্রিড (মিশ্র)', den: 'A tree with some linear parts and cross links. Most big real sites.', dbn: 'ট্রি এর সাথে কিছু লিনিয়ার অংশ ও আড়াআড়ি লিংক। বেশিরভাগ বড় সাইট।' }
  ]
  return (
    <>
      <T en={<>
        <p className="lede">A <b>webpage</b> is one document on the web, written in HTML and opened in a browser. A <b>website</b> is a group of related webpages under one domain name. Its first page is the <b>home page</b>.</p>
        <div className="grid2">
          <div className="box"><h3>Static website</h3><p>Every visitor sees the same content until the developer edits the files. Fast and cheap. HTML and CSS only.</p></div>
          <div className="box"><h3>Dynamic website</h3><p>Content changes by user, time or database: Facebook, online banking, result sites. Needs a server-side language (PHP, Python) and a database.</p></div>
        </div>
        <h2>How a page reaches you</h2>
      </>} bn={<>
        <p className="lede"><b>ওয়েবপেজ</b> হলো ওয়েবের একটি ডকুমেন্ট, যা HTML এ লেখা এবং ব্রাউজারে খোলা হয়। একটি ডোমেইন নামের অধীনে সম্পর্কিত ওয়েবপেজগুলোর সমষ্টি হলো <b>ওয়েবসাইট</b>। এর প্রথম পেজকে <b>হোম পেজ</b> বলে।</p>
        <div className="grid2">
          <div className="box"><h3>স্ট্যাটিক ওয়েবসাইট</h3><p>ডেভেলপার ফাইল না বদলানো পর্যন্ত সবাই একই বিষয়বস্তু দেখে। দ্রুত ও সস্তা। শুধু HTML ও CSS।</p></div>
          <div className="box"><h3>ডায়নামিক ওয়েবসাইট</h3><p>ব্যবহারকারী, সময় বা ডেটাবেজ অনুযায়ী বিষয়বস্তু বদলায়: ফেসবুক, অনলাইন ব্যাংকিং, ফলাফলের সাইট। সার্ভার-সাইড ভাষা (PHP, পাইথন) ও ডেটাবেজ লাগে।</p></div>
        </div>
        <h2>পেজ কীভাবে তোমার কাছে আসে</h2>
      </>} />
      <div className="flow">
        {[[t('You type', 'তুমি লেখো'), 'www.example.com.bd'], [t('DNS finds the IP', 'DNS খুঁজে দেয় IP'), '203.112.x.x'], [t('Browser asks the server', 'ব্রাউজার সার্ভারে অনুরোধ পাঠায়'), 'HTTP GET'], [t('Server sends HTML', 'সার্ভার HTML পাঠায়'), 'index.html'], [t('Browser draws the page', 'ব্রাউজার পেজ দেখায়'), '✓']].map(([a, b], k) => (
          <div key={k}><span>{k + 1}</span><b>{a}</b><code>{b}</code></div>
        ))}
      </div>

      <T en={<>
        <h2>IP address</h2>
        <p>Every device on the internet has a unique numeric address, its IP (Internet Protocol) address. IPv4 writes it as four decimal numbers 0–255, each one a byte.</p>
      </>} bn={<>
        <h2>IP ঠিকানা</h2>
        <p>ইন্টারনেটে যুক্ত প্রতিটি ডিভাইসের একটি অনন্য সংখ্যাভিত্তিক ঠিকানা থাকে, একে IP (Internet Protocol) ঠিকানা বলে। IPv4 এ এটি ০–২৫৫ এর চারটি দশমিক সংখ্যা দিয়ে লেখা হয়, প্রতিটি এক বাইট।</p>
      </>} />
      <IpTool />

      <T en={<>
        <h2>Domain name</h2>
        <p>Numbers are hard to remember, so websites get names. The <b>DNS</b> (Domain Name System) translates a domain name into its IP address, like a phone book.</p>
      </>} bn={<>
        <h2>ডোমেইন নেম</h2>
        <p>সংখ্যা মনে রাখা কঠিন, তাই ওয়েবসাইটের নাম দেওয়া হয়। <b>DNS</b> (Domain Name System) ফোনবুকের মতো ডোমেইন নেমকে IP ঠিকানায় রূপান্তর করে।</p>
      </>} />
      <div className="url">
        {[['https://', t('protocol', 'প্রোটোকল')], ['www.', t('subdomain', 'সাবডোমেইন')], ['dhakaboard', t('domain name', 'ডোমেইন নেম')], ['.gov', t('second level', 'দ্বিতীয় স্তর')], ['.bd', t('top level (country)', 'শীর্ষ স্তর (দেশ)')], ['/result.html', t('path (page)', 'পাথ (পেজ)')]].map(([a, b]) => <div key={a}><code>{a}</code><span>{b}</span></div>)}
      </div>
      <div className="grid2">
        <div className="box"><h3>{t('Generic TLD (gTLD)', 'জেনেরিক TLD (gTLD)')}</h3><p><code>.com</code> {t('business', 'বাণিজ্যিক')} · <code>.org</code> {t('organisation', 'সংগঠন')} · <code>.net</code> {t('network', 'নেটওয়ার্ক')} · <code>.edu</code> {t('education', 'শিক্ষা')} · <code>.gov</code> {t('government', 'সরকারি')} · <code>.info</code></p></div>
        <div className="box"><h3>{t('Country code TLD (ccTLD)', 'দেশভিত্তিক TLD (ccTLD)')}</h3><p><code>.bd</code> {t('Bangladesh', 'বাংলাদেশ')} · <code>.in</code> · <code>.uk</code> · <code>.jp</code>. {t('In Bangladesh, .bd domains are registered through BTCL.', 'বাংলাদেশে .bd ডোমেইন BTCL এর মাধ্যমে নিবন্ধন করা হয়।')}</p></div>
      </div>

      <h2>{t('Types of website structure', 'ওয়েবসাইটের কাঠামোর ধরন')}</h2>
      <div className="structs">{S.map(s => <div key={s.k} className="box"><Struct kind={s.k} /><h3>{t(s.en, s.bn)}</h3><p>{t(s.den, s.dbn)}</p></div>)}</div>
    </>
  )
}
