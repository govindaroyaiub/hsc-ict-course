import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, Scenarios, SortGame } from '../ict/kit'
import './b.css'

const MSGS = ['SEND 500 TK TO 01711223344', 'PIN 4821', 'RESULT GPA 5 ROLL 110101', 'MEET AT GATE 2']

/** Caesar-style shift: letters by k (mod 26), digits by k (mod 10) */
const shift = (s: string, k: number) => s.replace(/[A-Z0-9]/g, ch => {
  if (ch >= '0' && ch <= '9') return String((+ch + k % 10 + 10) % 10)
  return String.fromCharCode(65 + ((ch.charCodeAt(0) - 65 + k % 26 + 26) % 26))
})

function Cipher() {
  const t = useT()
  const [m, setM] = useState(0)
  const [key, setKey] = useState(3)
  const [guess, setGuess] = useState(1)
  const plain = MSGS[m]
  const cipher = shift(plain, key)
  const back = shift(cipher, -guess)
  const ok = guess === key
  const abc = 'ABCDEFGHIJKLM'.split('')
  return (
    <div className="tool">
      <div className="tool-h">{t('Cipher lab: lock a message with a key', 'সাইফার ল্যাব: কি দিয়ে বার্তা তালাবদ্ধ করো')}</div>
      <div className="pills cy-msgs">{MSGS.map((s, k) => <button key={k} aria-pressed={m === k} onClick={() => setM(k)}>{s}</button>)}</div>
      <label className="fld"><span>{t('Secret key (shift)', 'গোপন কি (সরণ)')}: <b>{t(String(key), bd(key))}</b></span>
        <input type="range" min={1} max={25} value={key} onChange={e => setKey(+e.target.value)} style={{ width: 180, accentColor: 'var(--g)' }} /></label>
      <div className="cy-strip" aria-hidden="true">{abc.map(c => <span key={c}>{c}<i>{shift(c, key)}</i></span>)}<span>…</span></div>
      <div className="cy-box"><small>{t('Plaintext (what you wrote)', 'প্লেইনটেক্সট (যা লিখেছ)')}</small><code>{plain}</code></div>
      <div className="cy-box"><small>{t('Ciphertext (what travels over the network)', 'সাইফারটেক্সট (যা নেটওয়ার্কে যায়)')}</small><code>{cipher}</code></div>
      <h3>{t('Decrypt: the receiver (or a hacker) tries a key', 'ডিক্রিপ্ট: প্রাপক (বা হ্যাকার) একটি কি দিয়ে চেষ্টা করছে')}</h3>
      <label className="fld"><span>{t('Key tried', 'যে কি দিয়ে চেষ্টা')}: <b>{t(String(guess), bd(guess))}</b></span>
        <input type="range" min={1} max={25} value={guess} onChange={e => setGuess(+e.target.value)} style={{ width: 180, accentColor: 'var(--g)' }} /></label>
      <div className="cy-box"><small>{t('Result', 'ফলাফল')}</small><code>{back}</code></div>
      <p className={ok ? 'cy-ok' : 'cy-bad'}>{ok ? t('✓ Right key: the message is readable again.', '✓ সঠিক কি: বার্তাটি আবার পড়া যাচ্ছে।') : t('✗ Wrong key: still gibberish.', '✗ ভুল কি: এখনো অর্থহীন।')}</p>
      <p className="note">{t('This shift cipher has only 25 keys, so a computer breaks it instantly. Real systems (AES, RSA) have keys so long that trying them all would take longer than the age of the universe.', 'এই শিফট সাইফারে মাত্র ২৫টি কি, তাই কম্পিউটার মুহূর্তে ভেঙে ফেলে। আসল পদ্ধতিতে (AES, RSA) কি এত লম্বা যে সবগুলো চেষ্টা করতে মহাবিশ্বের বয়সের চেয়েও বেশি সময় লাগবে।')}</p>
    </div>
  )
}

export default function Security() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Data security</b> means keeping data safe from people who should not see it, from wrong changes and from loss. Your bKash <b>PIN</b>, the <b>OTP</b> your bank sends, the fingerprint at the passport office and the padlock 🔒 in your browser are all data security at work.</p>}
         bn={<p className="lede">অননুমোদিত ব্যক্তির হাত থেকে, ভুল পরিবর্তন থেকে এবং হারিয়ে যাওয়া থেকে ডেটা রক্ষা করাকে <b>ডেটা নিরাপত্তা</b> বলে। বিকাশের <b>PIN</b>, ব্যাংকের পাঠানো <b>OTP</b>, পাসপোর্ট অফিসে আঙুলের ছাপ, ব্রাউজারের তালা 🔒, সবই ডেটা নিরাপত্তার উদাহরণ।</p>} />

      <h2>{t('Ways to protect a database', 'ডেটাবেজ রক্ষার উপায়')}</h2>
      <Flips items={[
        { icon: '🔑', t: ['Password / PIN', 'পাসওয়ার্ড / PIN'], d: ['Proves who you are (authentication). Like your 5-digit bKash PIN.', 'তুমি কে তা প্রমাণ করে (অথেনটিকেশন)। যেমন বিকাশের ৫ অঙ্কের PIN।'] },
        { icon: '📲', t: ['OTP / two-step login', 'OTP / টু-স্টেপ লগইন'], d: ['A one-time code to your phone. A stolen password alone is not enough.', 'ফোনে আসা এককালীন কোড। শুধু পাসওয়ার্ড চুরি করে লাভ নেই।'] },
        { icon: '👆', t: ['Biometrics', 'বায়োমেট্রিক্স'], d: ['Fingerprint or face. Used for SIM registration and the e-passport.', 'আঙুলের ছাপ বা মুখ। সিম নিবন্ধন ও ই-পাসপোর্টে ব্যবহৃত।'] },
        { icon: '🎫', t: ['Access rights', 'অ্যাক্সেস অধিকার'], d: ['Each user sees only what they need (authorization). A teacher enters marks; a student can only view.', 'প্রত্যেকে শুধু প্রয়োজনীয়টুকু দেখে (অথরাইজেশন)। শিক্ষক নম্বর দেন; শিক্ষার্থী শুধু দেখতে পারে।'] },
        { icon: '🔐', t: ['Encryption', 'এনক্রিপশন'], d: ['Data is scrambled with a key. Stolen data is useless without the key.', 'কি দিয়ে ডেটা এলোমেলো করা হয়। কি ছাড়া চুরি করা ডেটা অকেজো।'] },
        { icon: '💾', t: ['Backup', 'ব্যাকআপ'], d: ['Copies kept in another place, so a fire or a crashed disk does not lose the data.', 'অন্য জায়গায় রাখা কপি, যাতে আগুন বা ডিস্ক নষ্ট হলেও ডেটা হারায় না।'] },
        { icon: '🧱', t: ['Firewall & antivirus', 'ফায়ারওয়াল ও অ্যান্টিভাইরাস'], d: ['Block unwanted network traffic and malware before they reach the server.', 'অবাঞ্ছিত নেটওয়ার্ক ট্রাফিক ও ম্যালওয়্যার সার্ভারে পৌঁছানোর আগেই আটকায়।'] },
        { icon: '📜', t: ['Audit log', 'অডিট লগ'], d: ['Records who changed what and when, so mistakes and fraud can be traced.', 'কে কখন কী বদলেছে তা লিখে রাখে, যাতে ভুল ও জালিয়াতি ধরা যায়।'] }
      ]} />

      <h2>{t('Encryption', 'এনক্রিপশন')}</h2>
      <T en={<p><b>Encryption</b> turns readable <b>plaintext</b> into unreadable <b>ciphertext</b> using a <b>key</b>. <b>Decryption</b> turns it back, but only with the right key. Try it: pick a message, set a key, then see what a receiver with the wrong key gets.</p>}
         bn={<p><b>এনক্রিপশন</b> একটি <b>কি</b> ব্যবহার করে পড়ার উপযোগী <b>প্লেইনটেক্সট</b>কে অপাঠযোগ্য <b>সাইফারটেক্সটে</b> রূপান্তর করে। <b>ডিক্রিপশন</b> একে আবার আগের রূপে ফেরায়, তবে শুধু সঠিক কি দিয়ে। নিজে করে দেখো: একটি বার্তা বেছে নাও, কি ঠিক করো, তারপর দেখো ভুল কি দিয়ে প্রাপক কী পায়।</p>} />
      <Cipher />

      <h2>{t('Symmetric and asymmetric keys', 'সিমেট্রিক ও অ্যাসিমেট্রিক কি')}</h2>
      <div className="grid2">
        <div className="box">
          <h3>🔑 {t('Symmetric (secret key)', 'সিমেট্রিক (গোপন কি)')}</h3>
          <T en={<p>The <b>same key</b> locks and unlocks. Fast, but both sides must share the key safely first. Like your home Wi-Fi password: everyone who connects uses the same one. Examples: <b>AES</b>, DES, the shift cipher above.</p>}
             bn={<p><b>একই কি</b> দিয়ে তালা দেওয়া ও খোলা হয়। দ্রুত, কিন্তু দুই পক্ষকে আগে নিরাপদে কি ভাগ করে নিতে হয়। বাসার ওয়াই-ফাই পাসওয়ার্ডের মতো: যে-ই যুক্ত হয়, একই পাসওয়ার্ড ব্যবহার করে। উদাহরণ: <b>AES</b>, DES, উপরের শিফট সাইফার।</p>} />
        </div>
        <div className="box">
          <h3>🗝️ {t('Asymmetric (public key)', 'অ্যাসিমেট্রিক (পাবলিক কি)')}</h3>
          <T en={<p>A <b>pair</b> of keys. The <b>public key</b> is given to everyone and can only lock; the <b>private key</b> stays secret and unlocks. Like a post-box: anyone can drop a letter in, only the owner has the key. When you open <code>https://</code> on your bank's site, this is how your browser and the bank agree on a secret. Example: <b>RSA</b>.</p>}
             bn={<p>এক <b>জোড়া</b> কি। <b>পাবলিক কি</b> সবাইকে দেওয়া হয়, এটি শুধু তালা দিতে পারে; <b>প্রাইভেট কি</b> গোপন থাকে এবং তালা খোলে। ডাকবাক্সের মতো: যে কেউ চিঠি ফেলতে পারে, চাবি শুধু মালিকের কাছে। ব্যাংকের সাইটে <code>https://</code> খুললে ব্রাউজার ও ব্যাংক এভাবেই একটি গোপন কি ঠিক করে। উদাহরণ: <b>RSA</b>।</p>} />
        </div>
      </div>
      <SortGame bins={[['Symmetric', 'সিমেট্রিক'], ['Asymmetric', 'অ্যাসিমেট্রিক']]} items={[
        { t: ['One shared key for both locking and unlocking', 'তালা দেওয়া ও খোলার জন্য একটিই কি'], bin: 0, why: ['Same key on both sides.', 'দুই পাশে একই কি।'] },
        { t: ['Public key + private key', 'পাবলিক কি + প্রাইভেট কি'], bin: 1, why: ['A key pair.', 'এক জোড়া কি।'] },
        { t: ['RSA', 'RSA'], bin: 1, why: ['The classic public-key method.', 'সবচেয়ে পরিচিত পাবলিক-কি পদ্ধতি।'] },
        { t: ['AES', 'AES'], bin: 0, why: ['Fast secret-key method used for bulk data.', 'দ্রুত গোপন-কি পদ্ধতি, বেশি ডেটার জন্য।'] },
        { t: ['Problem: how do we send the key safely?', 'সমস্যা: কি নিরাপদে পাঠাব কীভাবে?'], bin: 0, why: ['Both sides need the same secret first.', 'দুই পক্ষকেই আগে একই গোপন কি পেতে হয়।'] },
        { t: ['Anyone can lock a message for you, only you can open it', 'যে কেউ তোমার জন্য বার্তা তালাবদ্ধ করতে পারে, খুলতে পারো শুধু তুমি'], bin: 1, why: ['Locked with your public key.', 'তোমার পাবলিক কি দিয়ে তালা।'] }
      ]} />

      <h2>{t('What would you do?', 'তুমি কী করতে?')}</h2>
      <Scenarios items={[
        { q: ['A caller says “I am from bKash, tell me the OTP we just sent to fix your account.”', 'একজন ফোন করে বলল, “আমি বিকাশ থেকে বলছি, অ্যাকাউন্ট ঠিক করতে এইমাত্র পাঠানো OTP টা বলুন।”'],
          opts: [{ t: ['Tell the OTP', 'OTP বলে দিই'], good: false, fb: ['That OTP lets them take your money. No real company ever asks for it.', 'ওই OTP দিয়েই সে তোমার টাকা নিয়ে যাবে। কোনো আসল প্রতিষ্ঠান কখনো OTP চায় না।'] },
            { t: ['Hang up, call 16247 from the app if worried', 'ফোন কেটে দিই, চিন্তা হলে অ্যাপ থেকে ১৬২৪৭ এ কল করি'], good: true, fb: ['Right. This is social engineering: tricking people instead of breaking encryption.', 'সঠিক। এটি সোশ্যাল ইঞ্জিনিয়ারিং: এনক্রিপশন না ভেঙে মানুষকে ঠকানো।'] }] },
        { q: ["The college office keeps all students' results on one PC with no copy.", 'কলেজ অফিস সব শিক্ষার্থীর ফলাফল একটি পিসিতে রাখে, কোনো কপি নেই।'],
          opts: [{ t: ['Fine, the PC is new', 'ঠিক আছে, পিসি তো নতুন'], good: false, fb: ['New disks fail too, and a fire or theft would wipe everything.', 'নতুন ডিস্কও নষ্ট হয়, আর আগুন বা চুরিতে সব হারাবে।'] },
            { t: ['Keep a regular backup in another place or the cloud', 'নিয়মিত অন্য জায়গায় বা ক্লাউডে ব্যাকআপ রাখি'], good: true, fb: ['Backup protects against loss.', 'ব্যাকআপ ডেটা হারানো থেকে রক্ষা করে।'] }] },
        { q: ['A login page for your bank opens with http:// and no padlock.', 'তোমার ব্যাংকের লগইন পেজ http:// দিয়ে খুলল, তালার চিহ্ন নেই।'],
          opts: [{ t: ['Log in anyway', 'তবুও লগইন করি'], good: false, fb: ['Without HTTPS your password travels as plaintext, or the page may be fake.', 'HTTPS ছাড়া পাসওয়ার্ড প্লেইনটেক্সট হিসেবে যায়, অথবা পেজটিই ভুয়া হতে পারে।'] },
            { t: ['Stop and type the real address yourself', 'থেমে নিজে আসল ঠিকানা টাইপ করি'], good: true, fb: ['Good. HTTPS encrypts the connection and proves the site is real.', 'ভালো। HTTPS সংযোগ এনক্রিপ্ট করে এবং সাইটটি আসল কিনা প্রমাণ করে।'] }] },
        { q: ['A new clerk at the education board needs to print admit cards.', 'শিক্ষা বোর্ডের নতুন কর্মচারীকে প্রবেশপত্র প্রিন্ট করতে হবে।'],
          opts: [{ t: ['Give them full admin access', 'পূর্ণ অ্যাডমিন অ্যাক্সেস দিই'], good: false, fb: ['Then they could also change marks, by mistake or on purpose.', 'তাহলে সে ভুলে বা ইচ্ছা করে নম্বরও বদলাতে পারবে।'] },
            { t: ['Give read-only access to admit-card data', 'শুধু প্রবেশপত্রের ডেটা দেখার অধিকার দিই'], good: true, fb: ['Least privilege: only what the job needs.', 'ন্যূনতম অধিকার: কাজের জন্য যতটুকু দরকার।'] }] }
      ]} />
    </>
  )
}
