import { T, useT } from '../lib/i18n'

const SYS = [
  { b: 2, en: 'Binary', bn: 'বাইনারি', d: '0 1', use: ['Computers store everything as on/off bits.', 'কম্পিউটার সবকিছু অন/অফ বিট হিসেবে রাখে।'] },
  { b: 8, en: 'Octal', bn: 'অক্টাল', d: '0–7', use: ['Short form of binary, 3 bits per digit (Unix file permissions).', 'বাইনারির সংক্ষিপ্ত রূপ, প্রতি অঙ্কে ৩ বিট (ইউনিক্স ফাইল পারমিশন)।'] },
  { b: 10, en: 'Decimal', bn: 'দশমিক', d: '0–9', use: ['What people use every day.', 'মানুষ প্রতিদিন যা ব্যবহার করে।'] },
  { b: 16, en: 'Hexadecimal', bn: 'হেক্সাডেসিমাল', d: '0–9, A–F', use: ['Short form of binary, 4 bits per digit (colours #FF0000, memory addresses).', 'বাইনারির সংক্ষিপ্ত রূপ, প্রতি অঙ্কে ৪ বিট (রং #FF0000, মেমোরি অ্যাড্রেস)।'] }
]

export default function Intro() {
  const t = useT()
  return (
    <>
      <T en={<>
        <p className="lede">A number system is a set of symbols and rules for writing numbers. The number of symbols it uses is its <b>base</b> (radix).</p>
        <h2>Two kinds of number system</h2>
        <div className="grid2">
          <div className="box"><h3>Non-positional</h3><p>A symbol has the same value wherever it stands. Roman numerals: X is always 10. Hard to do arithmetic with.</p><div className="ex">XXV = 10 + 10 + 5 = 25</div></div>
          <div className="box"><h3>Positional</h3><p>A digit's value depends on its place. Each place is worth base<sup>position</sup>. All four systems below are positional.</p><div className="ex">325 = 3×10² + 2×10¹ + 5×10⁰</div></div>
        </div>
      </>} bn={<>
        <p className="lede">সংখ্যা লেখার জন্য ব্যবহৃত প্রতীক ও নিয়মের সমষ্টিকে সংখ্যা পদ্ধতি বলে। কোনো সংখ্যা পদ্ধতিতে মোট যতগুলো প্রতীক ব্যবহার হয় তাকে ঐ পদ্ধতির <b>ভিত্তি</b> (base বা radix) বলে।</p>
        <h2>সংখ্যা পদ্ধতি দুই প্রকার</h2>
        <div className="grid2">
          <div className="box"><h3>নন-পজিশনাল (অস্থানিক)</h3><p>প্রতীকের মান অবস্থানের উপর নির্ভর করে না। রোমান সংখ্যা: X সবসময় 10। এতে গণনা কঠিন।</p><div className="ex">XXV = 10 + 10 + 5 = 25</div></div>
          <div className="box"><h3>পজিশনাল (স্থানিক)</h3><p>অঙ্কের মান তার অবস্থানের উপর নির্ভর করে। প্রতিটি স্থানের মান ভিত্তি<sup>অবস্থান</sup>। নিচের চারটি পদ্ধতিই স্থানিক।</p><div className="ex">325 = 3×10² + 2×10¹ + 5×10⁰</div></div>
        </div>
      </>} />

      <h2>{t('The four systems you need', 'যে চারটি পদ্ধতি জানতে হবে')}</h2>
      <div className="sys4">
        {SYS.map(s => (
          <div key={s.b} className="sys">
            <span className="sb">{s.b}</span>
            <h3>{t(s.en, s.bn)}</h3>
            <p className="m">{s.d}</p>
            <p>{t(s.use[0], s.use[1])}</p>
          </div>
        ))}
      </div>

      <h2>{t('Place values side by side', 'স্থানীয় মান পাশাপাশি')}</h2>
      <div className="scroll">
        <table className="t">
          <thead><tr><th>{t('Base', 'ভিত্তি')}</th>{[4, 3, 2, 1, 0, -1, -2].map(p => <th key={p}>{p === 0 ? t('pos 0', 'অবস্থান 0') : p}</th>)}</tr></thead>
          <tbody>
            {[2, 8, 10, 16].map(b => (
              <tr key={b}><td className="r">{b}</td>{[4, 3, 2, 1, 0, -1, -2].map(p => <td key={p} className="m">{p >= 0 ? b ** p : `1/${b ** -p}`}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>

      <T en={<>
        <h2>Writing the base</h2>
        <p>Write the base as a subscript so a number is never ambiguous: 101<sub>2</sub> = 5, but 101<sub>10</sub> = one hundred and one. You may also see (101)<sub>2</sub>, or in code 0b101, 0o17 and 0x1F.</p>
        <div className="tip">Bit = one binary digit. Nibble = 4 bits. Byte = 8 bits. 1 KB = 1024 bytes = 2¹⁰ bytes.</div>
      </>} bn={<>
        <h2>ভিত্তি লেখার নিয়ম</h2>
        <p>সংখ্যার ডান পাশে নিচে ভিত্তি লিখতে হয়, না হলে বিভ্রান্তি হয়: 101<sub>2</sub> = 5, কিন্তু 101<sub>10</sub> = একশো এক। (101)<sub>2</sub> লেখাও চলে; প্রোগ্রামিংয়ে 0b101, 0o17 ও 0x1F লেখা হয়।</p>
        <div className="tip">বিট = একটি বাইনারি অঙ্ক। নিবল = ৪ বিট। বাইট = ৮ বিট। 1 KB = 1024 বাইট = 2¹⁰ বাইট।</div>
      </>} />
    </>
  )
}
