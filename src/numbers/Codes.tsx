import { useState } from 'react'
import { T, useT } from '../lib/i18n'

const hex = (n: number, w = 2) => n.toString(16).toUpperCase().padStart(w, '0')

export default function Codes() {
  const t = useT()
  const [txt, setTxt] = useState('HSC 2026')
  const [uni, setUni] = useState('আমি ICT')
  const [bcd, setBcd] = useState('59')
  const chars = [...txt].slice(0, 24)
  const enc = new TextEncoder()

  return (
    <>
      <T en={<>
        <p className="lede">A <b>code</b> is an agreed bit pattern for each letter, digit or symbol, so text can be stored and sent as binary.</p>
        <h2>BCD (8421)</h2>
        <p>Binary Coded Decimal writes each decimal digit separately as 4 bits. Used in calculators and digital clocks.</p>
      </>} bn={<>
        <p className="lede">প্রতিটি অক্ষর, অঙ্ক বা চিহ্নের জন্য নির্দিষ্ট বিট প্যাটার্নকে <b>কোড</b> বলে। এর ফলে লেখা বাইনারি হিসেবে রাখা ও পাঠানো যায়।</p>
        <h2>BCD (8421)</h2>
        <p>বাইনারি কোডেড ডেসিমাল-এ দশমিকের প্রতিটি অঙ্ককে আলাদাভাবে ৪ বিটে লেখা হয়। ক্যালকুলেটর ও ডিজিটাল ঘড়িতে ব্যবহৃত হয়।</p>
      </>} />
      <div className="tool">
        <div className="row" style={{ alignItems: 'end' }}>
          <div><label className="f" htmlFor="bcd">{t('Decimal number', 'দশমিক সংখ্যা')}</label><input id="bcd" type="text" inputMode="numeric" className="mono-in" value={bcd} onChange={e => setBcd(e.target.value.replace(/\D/g, '').slice(0, 8))} /></div>
        </div>
        <div className="chips">{[...bcd].map((d, k) => <div key={k} className="chip"><span className="d">{d}</span><span className="m">{(+d).toString(2).padStart(4, '0')}</span></div>)}</div>
        {bcd && <p className="math">BCD = <span className="hl">{[...bcd].map(d => (+d).toString(2).padStart(4, '0')).join(' ')}</span><br /><span className="arrow">{t('pure binary', 'সাধারণ বাইনারি')}: {BigInt(bcd).toString(2)}</span></p>}
      </div>

      <T en={<>
        <h2>ASCII</h2>
        <p>American Standard Code for Information Interchange. 7 bits give 2⁷ = 128 codes: English letters, digits, punctuation and control codes. Extended ASCII uses 8 bits for 256 codes.</p>
        <div className="tip">Remember three: <b>A = 65</b>, <b>a = 97</b> (32 more than capitals), <b>0 = 48</b>. Space = 32.</div>
      </>} bn={<>
        <h2>ASCII</h2>
        <p>American Standard Code for Information Interchange। ৭ বিটে 2⁷ = 128 টি কোড: ইংরেজি বর্ণ, অঙ্ক, বিরামচিহ্ন ও কন্ট্রোল কোড। এক্সটেন্ডেড ASCII ৮ বিটে 256 টি কোড।</p>
        <div className="tip">তিনটি মনে রাখো: <b>A = 65</b>, <b>a = 97</b> (বড় হাতের চেয়ে 32 বেশি), <b>0 = 48</b>। স্পেস = 32।</div>
      </>} />
      <div className="tool">
        <label className="f" htmlFor="asc">{t('Type English text', 'ইংরেজিতে কিছু লেখো')}</label>
        <input id="asc" type="text" value={txt} onChange={e => setTxt(e.target.value)} style={{ width: '100%', maxWidth: 420 }} />
        <div className="scroll">
          <table className="t">
            <thead><tr><th>{t('Char', 'অক্ষর')}</th><th>{t('Decimal', 'দশমিক')}</th><th>Hex</th><th>{t('Binary (8 bit)', 'বাইনারি (৮ বিট)')}</th></tr></thead>
            <tbody>{chars.map((c, k) => {
              const cp = c.codePointAt(0)!
              return cp > 127
                ? <tr key={k}><td className="r">{c}</td><td colSpan={3}>{t('Not ASCII: needs Unicode', 'ASCII নয়: ইউনিকোড লাগবে')}</td></tr>
                : <tr key={k}><td className="r">{c === ' ' ? '␣' : c}</td><td className="m">{cp}</td><td className="m">{hex(cp)}</td><td className="m">{cp.toString(2).padStart(8, '0')}</td></tr>
            })}</tbody>
          </table>
        </div>
      </div>

      <T en={<>
        <h2>Unicode</h2>
        <p>One code for every character in every script, so Bangla, Arabic, Chinese and emoji can share one document. Over 1.1 million code points (U+0000 to U+10FFFF). Its first 128 codes are the same as ASCII. Bangla sits in U+0980 to U+09FF. Stored as UTF-8 (1 to 4 bytes), UTF-16 or UTF-32.</p>
      </>} bn={<>
        <p></p>
        <h2>ইউনিকোড</h2>
        <p>পৃথিবীর সব ভাষার প্রতিটি অক্ষরের জন্য একটি করে কোড, তাই বাংলা, আরবি, চীনা ও ইমোজি একই ডকুমেন্টে থাকতে পারে। ১১ লক্ষের বেশি কোড পয়েন্ট (U+0000 থেকে U+10FFFF)। প্রথম 128 টি কোড ASCII এর মতোই। বাংলার স্থান U+0980 থেকে U+09FF। UTF-8 (১ থেকে ৪ বাইট), UTF-16 বা UTF-32 আকারে রাখা হয়।</p>
      </>} />
      <div className="tool">
        <label className="f" htmlFor="uni">{t('Type anything, Bangla too', 'যেকোনো কিছু লেখো, বাংলাও')}</label>
        <input id="uni" type="text" value={uni} onChange={e => setUni(e.target.value)} style={{ width: '100%', maxWidth: 420 }} />
        <div className="scroll">
          <table className="t">
            <thead><tr><th>{t('Char', 'অক্ষর')}</th><th>{t('Code point', 'কোড পয়েন্ট')}</th><th>{t('Decimal', 'দশমিক')}</th><th>UTF-8</th></tr></thead>
            <tbody>{[...uni].slice(0, 24).map((c, k) => {
              const cp = c.codePointAt(0)!
              return <tr key={k}><td className="r">{c === ' ' ? '␣' : c}</td><td className="m">U+{hex(cp, 4)}</td><td className="m">{cp}</td><td className="m">{[...enc.encode(c)].map(x => hex(x)).join(' ')}</td></tr>
            })}</tbody>
          </table>
        </div>
      </div>

      <h2>{t('ASCII vs Unicode', 'ASCII ও ইউনিকোডের পার্থক্য')}</h2>
      <div className="scroll">
        <table className="t left">
          <thead><tr><th></th><th>ASCII</th><th>{t('Unicode', 'ইউনিকোড')}</th></tr></thead>
          <tbody>
            {[
              [t('Bits', 'বিট'), t('7 (extended: 8)', '৭ (এক্সটেন্ডেড: ৮)'), t('8, 16 or 32 per unit; up to 21 bits per character', 'প্রতি একক ৮, ১৬ বা ৩২; প্রতি অক্ষরে সর্বোচ্চ ২১ বিট')],
              [t('Characters', 'অক্ষর সংখ্যা'), '128 (256)', t('over 1.1 million', '১১ লক্ষের বেশি')],
              [t('Languages', 'ভাষা'), t('English only', 'শুধু ইংরেজি'), t('All scripts, including Bangla', 'বাংলাসহ সব ভাষা')],
              [t('Memory', 'মেমোরি'), t('Less', 'কম'), t('More', 'বেশি')],
              [t('Relation', 'সম্পর্ক'), t('Subset of Unicode', 'ইউনিকোডের অংশ'), t('First 128 codes = ASCII', 'প্রথম 128 টি কোড = ASCII')]
            ].map((r, k) => <tr key={k}><th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}
          </tbody>
        </table>
      </div>
    </>
  )
}
