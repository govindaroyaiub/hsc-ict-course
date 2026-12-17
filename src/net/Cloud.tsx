import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, SortGame } from '../ict/kit'

const LAYERS: [string, string][] = [['Applications', 'অ্যাপ্লিকেশন'], ['Data', 'ডেটা'], ['Runtime', 'রানটাইম'], ['Middleware', 'মিডলওয়্যার'], ['Operating system', 'অপারেটিং সিস্টেম'], ['Virtualisation', 'ভার্চুয়ালাইজেশন'], ['Servers', 'সার্ভার'], ['Storage', 'স্টোরেজ'], ['Networking', 'নেটওয়ার্কিং']]
const MODELS = [
  { k: 'On-premise', bn: 'নিজস্ব (অন-প্রিমিস)', you: 9, dEn: 'You buy and run everything yourself.', dBn: 'সবকিছু নিজে কিনে নিজে চালাও।', ex: ['A college server room', 'কলেজের নিজস্ব সার্ভার রুম'] },
  { k: 'IaaS', bn: 'IaaS', you: 5, dEn: 'Infrastructure as a Service: rent virtual machines, storage and network. You install the OS and software.', dBn: 'Infrastructure as a Service: ভার্চুয়াল মেশিন, স্টোরেজ ও নেটওয়ার্ক ভাড়া নাও। OS ও সফটওয়্যার নিজে বসাও।', ex: ['Amazon EC2, Google Compute Engine', 'Amazon EC2, Google Compute Engine'] },
  { k: 'PaaS', bn: 'PaaS', you: 2, dEn: 'Platform as a Service: a ready platform to build and run your own apps. You bring only code and data.', dBn: 'Platform as a Service: নিজের অ্যাপ তৈরি ও চালানোর প্রস্তুত প্ল্যাটফর্ম। তুমি শুধু কোড ও ডেটা দাও।', ex: ['Google App Engine, Vercel, Heroku', 'Google App Engine, Vercel, Heroku'] },
  { k: 'SaaS', bn: 'SaaS', you: 0, dEn: 'Software as a Service: use finished software in the browser. The provider manages everything.', dBn: 'Software as a Service: ব্রাউজারে তৈরি সফটওয়্যার ব্যবহার করো। সব কিছু সরবরাহকারী সামলায়।', ex: ['Gmail, Google Docs, Zoom, Facebook', 'জিমেইল, গুগল ডকস, জুম, ফেসবুক'] }
]

function Stack() {
  const t = useT()
  const [m, setM] = useState(2)
  const M = MODELS[m]
  return (
    <div className="tool">
      <div className="tool-h">{t('Who manages what?', 'কে কী সামলায়?')}</div>
      <div className="pills">{MODELS.map((x, k) => <button key={k} aria-pressed={k === m} onClick={() => setM(k)}>{t(x.k, x.bn)}</button>)}</div>
      <div className="stack">
        <div className="stack-l">
          {LAYERS.map((l, k) => <div key={k} className={'sl ' + (k < M.you ? 'you' : 'pro')} style={{ transitionDelay: `${k * 25}ms` }}><span>{t(l[0], l[1])}</span><small>{k < M.you ? t('you', 'তুমি') : t('provider', 'সরবরাহকারী')}</small></div>)}
        </div>
        <div>
          <h3 style={{ marginTop: 0 }}>{t(M.k, M.bn)}</h3>
          <p>{t(M.dEn, M.dBn)}</p>
          <p className="math">{t('Examples: ', 'উদাহরণ: ')}{t(M.ex[0], M.ex[1])}</p>
          <div className="legend"><span><i className="you" />{t('You manage', 'তুমি সামলাও')}</span><span><i className="pro" />{t('Cloud provider manages', 'ক্লাউড সরবরাহকারী সামলায়')}</span></div>
          <p className="note">{t('Fun fact: this app is hosted on Vercel, a PaaS. We upload the code; Vercel runs the servers.', 'মজার তথ্য: এই অ্যাপটি Vercel এ হোস্ট করা, যা একটি PaaS। আমরা শুধু কোড আপলোড করি; সার্ভার Vercel চালায়।')}</p>
        </div>
      </div>
    </div>
  )
}

const CAP = 50000
function Rush() {
  const t = useT()
  const [v, setV] = useState(20000)
  const own = v <= CAP
  const servers = Math.max(1, Math.ceil(v / CAP))
  const nf = (n: number) => t(n.toLocaleString('en'), bd(n.toLocaleString('en-IN')))
  return (
    <div className="tool">
      <div className="tool-h">{t('HSC result day: can the website survive?', 'HSC ফলাফলের দিন: ওয়েবসাইট কি টিকবে?')}</div>
      <label className="fld" style={{ flexWrap: 'wrap' }}><span>{t('Visitors at the same time', 'একসাথে ভিজিটর')}: {nf(v)}</span>
        <input type="range" min={1000} max={600000} step={1000} value={v} onChange={e => setV(+e.target.value)} style={{ width: 300, accentColor: 'var(--g)' }} /></label>
      <div className="rush">
        <div className={'rush-c' + (own ? '' : ' down')}>
          <h3>{t('Own single server', 'নিজস্ব একটি সার্ভার')}</h3>
          <div className="srv">{own ? '🖥️' : '🔥'}</div>
          <div className="ch-bar"><i style={{ width: `${Math.min(100, v / CAP * 100)}%`, background: own ? 'var(--g)' : 'var(--r)' }} /></div>
          <p>{own ? t(`Load ${Math.round(v / CAP * 100)}%. Working.`, `লোড ${bd(Math.round(v / CAP * 100))}%। চলছে।`) : t('Overloaded! "Site cannot be reached".', 'অতিরিক্ত চাপ! "সাইটে প্রবেশ করা যাচ্ছে না"।')}</p>
        </div>
        <div className="rush-c">
          <h3>{t('Cloud (auto-scaling)', 'ক্লাউড (স্বয়ংক্রিয় স্কেলিং)')}</h3>
          <div className="srv">{Array.from({ length: Math.min(servers, 12) }, (_, k) => <span key={k}>🖥️</span>)}</div>
          <div className="ch-bar"><i style={{ width: `${(v / (servers * CAP)) * 100}%` }} /></div>
          <p>{t(`${servers} server(s) running. Pay only for what you use, then scale back down tomorrow.`, `${bd(servers)}টি সার্ভার চলছে। যতটুকু ব্যবহার ততটুকুই খরচ; কাল আবার কমিয়ে ফেলা যাবে।`)}</p>
        </div>
      </div>
    </div>
  )
}

export default function Cloud() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Cloud computing</b> means using computing resources (servers, storage, software) over the internet, from a provider's data centre, instead of owning them. You pay as you go, like an electricity bill. Its main features: on-demand service, access from anywhere, resource pooling, rapid scaling and measured (pay-per-use) service.</p>}
         bn={<p className="lede">নিজে না কিনে, ইন্টারনেটের মাধ্যমে সরবরাহকারীর ডেটা সেন্টার থেকে কম্পিউটিং রিসোর্স (সার্ভার, স্টোরেজ, সফটওয়্যার) ব্যবহার করাকে <b>ক্লাউড কম্পিউটিং</b> বলে। বিদ্যুৎ বিলের মতো যতটুকু ব্যবহার ততটুকু খরচ। বৈশিষ্ট্য: চাহিদামতো সেবা, যেকোনো জায়গা থেকে প্রবেশ, রিসোর্স শেয়ারিং, দ্রুত স্কেলিং এবং ব্যবহার অনুযায়ী মূল্য।</p>} />
      <Rush />
      <h2>{t('Service models', 'সেবার মডেল')}</h2>
      <Stack />
      <h2>{t('Deployment models', 'ডিপ্লয়মেন্ট মডেল')}</h2>
      <Flips items={[
        { icon: '🌐', t: ['Public cloud', 'পাবলিক ক্লাউড'], d: ['Owned by a provider and shared by many customers over the internet. Cheap, huge scale. AWS, Google Cloud, Azure.', 'সরবরাহকারীর মালিকানায়, ইন্টারনেটে অনেক গ্রাহক মিলে ব্যবহার করে। সস্তা, বিশাল সক্ষমতা। AWS, Google Cloud, Azure।'] },
        { icon: '🔒', t: ['Private cloud', 'প্রাইভেট ক্লাউড'], d: ['Used by one organisation only, e.g. a bank. More control and security, more cost.', 'শুধু একটি প্রতিষ্ঠান ব্যবহার করে, যেমন একটি ব্যাংক। বেশি নিয়ন্ত্রণ ও নিরাপত্তা, খরচও বেশি।'] },
        { icon: '🔁', t: ['Hybrid cloud', 'হাইব্রিড ক্লাউড'], d: ['Private for sensitive data plus public for the rest.', 'সংবেদনশীল ডেটার জন্য প্রাইভেট, বাকিটার জন্য পাবলিক।'] },
        { icon: '🤝', t: ['Community cloud', 'কমিউনিটি ক্লাউড'], d: ['Shared by organisations with common needs, e.g. several universities or government offices.', 'একই প্রয়োজনের কয়েকটি প্রতিষ্ঠান মিলে ব্যবহার, যেমন কয়েকটি বিশ্ববিদ্যালয় বা সরকারি দপ্তর।'] }
      ]} />
      <h2>{t('IaaS, PaaS or SaaS?', 'IaaS, PaaS নাকি SaaS?')}</h2>
      <SortGame bins={[['IaaS', 'IaaS'], ['PaaS', 'PaaS'], ['SaaS', 'SaaS']]} items={[
        { t: ['Gmail', 'জিমেইল'], bin: 2, why: ['Ready software in the browser.', 'ব্রাউজারে তৈরি সফটওয়্যার।'] },
        { t: ['Renting a virtual server on Amazon EC2', 'Amazon EC2 তে ভার্চুয়াল সার্ভার ভাড়া'], bin: 0, why: ['Raw infrastructure.', 'মৌলিক অবকাঠামো।'] },
        { t: ['Deploying your website code to Vercel', 'Vercel এ নিজের ওয়েবসাইটের কোড ডিপ্লয়'], bin: 1, why: ['Platform runs your code.', 'প্ল্যাটফর্ম তোমার কোড চালায়।'] },
        { t: ['Google Drive', 'গুগল ড্রাইভ'], bin: 2, why: ['Finished service.', 'সম্পূর্ণ তৈরি সেবা।'] },
        { t: ['Google App Engine', 'গুগল অ্যাপ ইঞ্জিন'], bin: 1, why: ['A platform for apps.', 'অ্যাপের প্ল্যাটফর্ম।'] },
        { t: ['Renting storage disks and networks', 'স্টোরেজ ডিস্ক ও নেটওয়ার্ক ভাড়া'], bin: 0, why: ['Infrastructure.', 'অবকাঠামো।'] }
      ]} />
      <div className="meth3 two">
        <div className="box"><h3>👍 {t('Advantages', 'সুবিধা')}</h3><p>{t('No hardware to buy; pay only for use; access from anywhere; automatic backup and updates; scales instantly.', 'হার্ডওয়্যার কিনতে হয় না; শুধু ব্যবহারের খরচ; যেকোনো জায়গা থেকে প্রবেশ; স্বয়ংক্রিয় ব্যাকআপ ও আপডেট; তাৎক্ষণিক স্কেলিং।')}</p></div>
        <div className="box"><h3>👎 {t('Disadvantages', 'অসুবিধা')}</h3><p>{t('Needs internet; your data sits on someone else\'s computer (privacy, security); less control; costs can grow.', 'ইন্টারনেট লাগে; তোমার ডেটা অন্যের কম্পিউটারে থাকে (গোপনীয়তা, নিরাপত্তা); নিয়ন্ত্রণ কম; খরচ বেড়ে যেতে পারে।')}</p></div>
      </div>
    </>
  )
}
