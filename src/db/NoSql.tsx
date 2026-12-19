import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, SortGame } from '../ict/kit'
import './b.css'

type Prod = Record<string, string | number | string[]>
const PRODUCTS: Prod[] = [
  { id: 1, name: 'Smartphone', price: 18999, ram: '6 GB', storage: '128 GB' },
  { id: 2, name: 'Panjabi', price: 1450, size: 'L', colour: 'Maroon' },
  { id: 3, name: 'Miniket rice', price: 780, weight: '10 kg' },
  { id: 4, name: 'Novel: Lalsalu', price: 220, writer: 'Syed Waliullah', pages: 112 },
  { id: 5, name: 'Sneakers', price: 2600, size: '42', colour: 'White', tags: ['sale', 'new'] }
]
const COLS = [...new Set(PRODUCTS.flatMap(p => Object.keys(p)))]

function Shapes() {
  const t = useT()
  const [view, setView] = useState<'table' | 'doc'>('table')
  const empty = PRODUCTS.reduce((s, p) => s + COLS.filter(c => !(c in p)).length, 0)
  const cells = PRODUCTS.length * COLS.length
  return (
    <div className="tool">
      <div className="tool-h">{t('One Daraz catalogue, two ways to store it', 'একই দারাজ ক্যাটালগ, সংরক্ষণের দুই উপায়')}</div>
      <div className="pills">
        <button aria-pressed={view === 'table'} onClick={() => setView('table')}>{t('SQL table', 'SQL টেবিল')}</button>
        <button aria-pressed={view === 'doc'} onClick={() => setView('doc')}>{t('NoSQL documents (JSON)', 'NoSQL ডকুমেন্ট (JSON)')}</button>
      </div>
      {view === 'table' ? <>
        <div className="ns-wrap">
          <table className="t small">
            <thead><tr>{COLS.map(c => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>{PRODUCTS.map(p => <tr key={String(p.id)}>{COLS.map(c => c in p
              ? <td key={c} className="m">{Array.isArray(p[c]) ? (p[c] as string[]).join(',') : String(p[c])}</td>
              : <td key={c} className="nul">NULL</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="ns-count">{t(`${empty} of ${cells} cells are empty (NULL).`, `${bd(cells)} টি ঘরের মধ্যে ${bd(empty)} টি খালি (NULL)।`)}</p>
        <p className="note">{t('Every product must fit the same columns. A new kind of product (say, a fridge with “capacity”) means changing the table for everyone with ALTER TABLE.', 'সব পণ্যকে একই কলামে বসতে হয়। নতুন ধরনের পণ্য (ধরো, “ধারণক্ষমতা” সহ ফ্রিজ) এলে ALTER TABLE দিয়ে সবার জন্য টেবিল বদলাতে হয়।')}</p>
      </> : <>
        <div className="ns-docs">{PRODUCTS.map(p => <pre key={String(p.id)}>{JSON.stringify(p, null, 2)}</pre>)}</div>
        <p className="ns-count">{t('No empty fields: each document keeps only what it has.', 'কোনো খালি ঘর নেই: প্রতিটি ডকুমেন্ট শুধু নিজের তথ্য রাখে।')}</p>
        <p className="note">{t('A new kind of product just arrives with its own fields. This flexible schema is why shops and social media like document databases such as MongoDB.', 'নতুন ধরনের পণ্য নিজের ফিল্ড নিয়েই চলে আসে। এই নমনীয় স্কিমার জন্যই অনলাইন শপ ও সোশ্যাল মিডিয়া MongoDB এর মতো ডকুমেন্ট ডেটাবেজ পছন্দ করে।')}</p>
      </>}
    </div>
  )
}

export default function NoSql() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>NoSQL</b> (“Not only SQL”) databases do not force data into fixed tables. They store documents, key-value pairs, wide columns or graphs, and spread easily over hundreds of servers. Facebook, Daraz, Pathao and Google use them for data that is huge, fast-changing or messy.</p>}
         bn={<p className="lede"><b>NoSQL</b> (“Not only SQL”) ডেটাবেজ ডেটাকে নির্দিষ্ট টেবিলে আটকে রাখে না। এগুলো ডকুমেন্ট, কি-ভ্যালু জোড়া, ওয়াইড কলাম বা গ্রাফ আকারে ডেটা রাখে এবং সহজেই শত শত সার্ভারে ছড়িয়ে যায়। ফেসবুক, দারাজ, পাঠাও ও গুগল বিশাল, দ্রুত বদলানো বা অগোছালো ডেটার জন্য এগুলো ব্যবহার করে।</p>} />
      <Shapes />

      <h2>{t('Four kinds of NoSQL', 'NoSQL এর চার ধরন')}</h2>
      <Flips items={[
        { icon: '📄', t: ['Document', 'ডকুমেন্ট'], d: ['JSON-like records with their own fields. MongoDB. Example: product catalogue, user profiles.', 'নিজস্ব ফিল্ডসহ JSON এর মতো রেকর্ড। MongoDB। উদাহরণ: পণ্যের ক্যাটালগ, ইউজার প্রোফাইল।'] },
        { icon: '🔑', t: ['Key-value', 'কি-ভ্যালু'], d: ['A key and its value, very fast. Redis. Example: your login session, shopping cart.', 'একটি কি ও তার মান, খুব দ্রুত। Redis। উদাহরণ: লগইন সেশন, শপিং কার্ট।'] },
        { icon: '🏛️', t: ['Wide column', 'ওয়াইড কলাম'], d: ['Billions of rows spread over many servers. Cassandra, HBase. Example: messages, sensor readings.', 'অনেক সার্ভারে ছড়ানো শত কোটি সারি। Cassandra, HBase। উদাহরণ: মেসেজ, সেন্সরের রিডিং।'] },
        { icon: '🕸️', t: ['Graph', 'গ্রাফ'], d: ['People and links between them. Neo4j. Example: “people you may know” on Facebook.', 'মানুষ ও তাদের মধ্যকার সংযোগ। Neo4j। উদাহরণ: ফেসবুকের “people you may know”।'] }
      ]} />

      <h2>{t('SQL or NoSQL?', 'SQL নাকি NoSQL?')}</h2>
      <SortGame bins={[['SQL (RDBMS)', 'SQL (RDBMS)'], ['NoSQL', 'NoSQL']]} items={[
        { t: ['Bank account balances that must never be wrong', 'ব্যাংক ব্যালেন্স, যা কখনো ভুল হওয়া চলবে না'], bin: 0, why: ['Strict ACID transactions and fixed structure.', 'কঠোর ACID ট্রানজেকশন ও নির্দিষ্ট কাঠামো।'] },
        { t: ['Facebook posts with text, photos, videos, comments and reactions', 'লেখা, ছবি, ভিডিও, কমেন্ট ও রিঅ্যাকশনসহ ফেসবুক পোস্ট'], bin: 1, why: ['Huge, varied and fast-growing.', 'বিশাল, বিচিত্র ও দ্রুত বাড়ছে।'] },
        { t: ['HSC results: roll, subjects, marks, GPA', 'HSC ফলাফল: রোল, বিষয়, নম্বর, GPA'], bin: 0, why: ['Same fields for everyone, related tables.', 'সবার একই ফিল্ড, সম্পর্কিত টেবিল।'] },
        { t: ['Live GPS location of thousands of Pathao riders every few seconds', 'কয়েক সেকেন্ড পরপর হাজারো পাঠাও রাইডারের লাইভ লোকেশন'], bin: 1, why: ['Very high write speed across many servers.', 'অনেক সার্ভারে খুব দ্রুত লেখা।'] },
        { t: ['Daraz catalogue where each product type has different details', 'দারাজ ক্যাটালগ, যেখানে প্রতিটি পণ্যের তথ্য আলাদা'], bin: 1, why: ['Flexible schema fits.', 'নমনীয় স্কিমা মানানসই।'] },
        { t: ['Payroll of a company: staff, salary, tax', 'প্রতিষ্ঠানের বেতন: কর্মী, বেতন, কর'], bin: 0, why: ['Structured and needs exact joins and totals.', 'গোছানো ডেটা, সঠিক JOIN ও যোগফল লাগে।'] }
      ]} />

      <h2>{t('Big data and its 5 Vs', 'বিগ ডেটা ও এর ৫টি V')}</h2>
      <T en={<p><b>Big data</b> is data so large, fast or varied that ordinary software on one computer cannot store or analyse it. It is usually described with five Vs.</p>}
         bn={<p><b>বিগ ডেটা</b> হলো এত বিশাল, দ্রুত বা বৈচিত্র্যময় ডেটা যে একটি কম্পিউটারের সাধারণ সফটওয়্যার তা রাখতে বা বিশ্লেষণ করতে পারে না। সাধারণত পাঁচটি V দিয়ে একে বর্ণনা করা হয়।</p>} />
      <Flips items={[
        { icon: '📦', t: ['Volume', 'ভলিউম (পরিমাণ)'], d: ['Huge amount: Facebook stores many petabytes of photos and videos.', 'বিশাল পরিমাণ: ফেসবুক বহু পেটাবাইট ছবি ও ভিডিও রাখে।'] },
        { icon: '⚡', t: ['Velocity', 'ভেলোসিটি (গতি)'], d: ['Arrives fast: bKash transactions every second, live Pathao locations.', 'দ্রুত আসে: প্রতি সেকেন্ডে বিকাশ লেনদেন, পাঠাওয়ের লাইভ লোকেশন।'] },
        { icon: '🎨', t: ['Variety', 'ভ্যারাইটি (বৈচিত্র্য)'], d: ['Many forms: text, photos, voice, video, GPS, sensor data.', 'নানা রূপ: লেখা, ছবি, কণ্ঠ, ভিডিও, GPS, সেন্সরের ডেটা।'] },
        { icon: '🔍', t: ['Veracity', 'ভেরাসিটি (সত্যতা)'], d: ['Not all of it is true or clean: fake news, typos, duplicate accounts.', 'সব সঠিক বা পরিষ্কার নয়: ভুয়া খবর, বানান ভুল, ডুপ্লিকেট অ্যাকাউন্ট।'] },
        { icon: '💡', t: ['Value', 'ভ্যালু (মূল্য)'], d: ['Useful insight: Daraz recommends products, the health ministry spots dengue hot-spots.', 'কাজের ফল: দারাজ পণ্য সুপারিশ করে, স্বাস্থ্য অধিদপ্তর ডেঙ্গুর হটস্পট খুঁজে পায়।'] }
      ]} />
      <h3>{t('Which V?', 'কোন V?')}</h3>
      <SortGame bins={[['Volume', 'ভলিউম'], ['Velocity', 'ভেলোসিটি'], ['Variety', 'ভ্যারাইটি']]} items={[
        { t: ['YouTube gets hours of new video every single second', 'ইউটিউবে প্রতি সেকেন্ডে কয়েক ঘণ্টার নতুন ভিডিও আসে'], bin: 1, why: ['Speed of arrival.', 'আসার গতি।'] },
        { t: ["A hospital stores X-rays, doctor's notes and heart-monitor signals", 'হাসপাতাল এক্স-রে, ডাক্তারের নোট ও হার্ট-মনিটরের সংকেত রাখে'], bin: 2, why: ['Different types of data.', 'ভিন্ন ভিন্ন ধরনের ডেটা।'] },
        { t: ['NID database holds records of over 12 crore voters', 'NID ডেটাবেজে ১২ কোটির বেশি ভোটারের তথ্য'], bin: 0, why: ['Sheer size.', 'আকারের বিশালতা।'] },
        { t: ['Thousands of Eid bKash transfers per second', 'ঈদে প্রতি সেকেন্ডে হাজারো বিকাশ লেনদেন'], bin: 1, why: ['Data pouring in fast.', 'দ্রুত বেগে ডেটা আসছে।'] },
        { t: ['A Facebook post can have text, emoji, a photo and a location', 'একটি ফেসবুক পোস্টে লেখা, ইমোজি, ছবি ও লোকেশন থাকতে পারে'], bin: 2, why: ['Mixed formats.', 'মিশ্র ফরম্যাট।'] }
      ]} />
      <p className="note">{t('Tools such as Hadoop and Spark split big data across many computers and process the pieces in parallel.', 'Hadoop ও Spark এর মতো টুল বিগ ডেটাকে অনেক কম্পিউটারে ভাগ করে সমান্তরালে প্রক্রিয়া করে।')}</p>
    </>
  )
}
