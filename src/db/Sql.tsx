import type { Database } from 'sql.js'
import { T, useT } from '../lib/i18n'
import { SortGame } from '../ict/kit'
import { SqlLab, type SqlTask } from './SqlLab'
import { rowsOf, sameRows, sameSet, type Res } from './sql'

/** Task passes when the last result has the same rows as the reference query */
const want = (en: string, bn: string, ref: string, ordered = false): SqlTask => ({
  en, bn, ok: (last, db) => (ordered ? sameRows : sameSet)(last, rowsOf(db, ref))
})
/** Task passes when a query on the changed database returns the expected value */
const state = (en: string, bn: string, q: string, v: string | number | null): SqlTask => ({
  en, bn, ok: (_l: Res | null, db: Database) => rowsOf(db, q)?.values[0]?.[0] === v
})

const SCHEMA: { tb: string; cols: string[]; en: string; bn: string }[] = [
  { tb: 'colleges', cols: ['college_id 🔑', 'name', 'district'], en: '5 colleges', bn: '৫টি কলেজ' },
  { tb: 'students', cols: ['roll 🔑', 'name', 'college_id 🔗', 'grp', 'gpa'], en: '12 examinees', bn: '১২ জন পরীক্ষার্থী' },
  { tb: 'subjects', cols: ['code 🔑', 'name'], en: 'Bangla, English, ICT, Physics, Accounting', bn: 'বাংলা, ইংরেজি, ICT, পদার্থ, হিসাববিজ্ঞান' },
  { tb: 'marks', cols: ['roll 🔑🔗', 'code 🔑🔗', 'mark'], en: 'one row per student per subject', bn: 'প্রতি ছাত্রের প্রতি বিষয়ে একটি সারি' }
]

export default function Sql() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>SQL</b> (Structured Query Language) is the language we use to talk to a relational database. When you type your roll on the education board result website, the server runs something like <code>SELECT gpa FROM students WHERE roll = 110104;</code> and shows you the answer in a second.</p>}
         bn={<p className="lede"><b>SQL</b> (Structured Query Language) হলো রিলেশনাল ডেটাবেজের সাথে কথা বলার ভাষা। শিক্ষা বোর্ডের ফলাফলের ওয়েবসাইটে রোল লিখলে সার্ভার ঠিক এরকম একটি কোয়েরি চালায়: <code>SELECT gpa FROM students WHERE roll = 110104;</code> আর এক সেকেন্ডে উত্তর দেখায়।</p>} />

      <div className="tip">{t('Everything below runs on a real SQLite database inside your browser. Nothing is sent anywhere. Break it freely: “Reset data” brings it back.', 'নিচের সবকিছু তোমার ব্রাউজারের ভেতরে একটি আসল SQLite ডেটাবেজে চলে। কোথাও কিছু পাঠানো হয় না। নির্ভয়ে ভাঙো: “ডেটা রিসেট” চাপলে আগের অবস্থায় ফিরবে।')}</div>

      <h2>{t('Our database: an HSC board result', 'আমাদের ডেটাবেজ: HSC বোর্ডের ফলাফল')}</h2>
      <div className="sq-schema">
        {SCHEMA.map(s => (
          <div key={s.tb} className="box">
            <b className="m">{s.tb}</b>
            <ul>{s.cols.map(c => <li key={c} className="m">{c}</li>)}</ul>
            <small>{t(s.en, s.bn)}</small>
          </div>
        ))}
      </div>
      <p className="note">🔑 {t('primary key', 'প্রাইমারি কি')} · 🔗 {t('foreign key (points to another table)', 'ফরেন কি (অন্য টেবিলের দিকে নির্দেশ করে)')}</p>

      <h2>{t('1. SELECT: read data', '১. SELECT: ডেটা পড়া')}</h2>
      <T en={<p><code>SELECT columns FROM table WHERE condition;</code> &nbsp;<code>*</code> means every column. Text goes in single quotes: <code>'Science'</code>.</p>}
         bn={<p><code>SELECT কলাম FROM টেবিল WHERE শর্ত;</code> &nbsp;<code>*</code> মানে সব কলাম। টেক্সট একক উদ্ধৃতিতে লিখতে হয়: <code>'Science'</code>।</p>} />
      <SqlLab id="select" starter={'SELECT * FROM students;'} tasks={[
        want('Show every student.', 'সব শিক্ষার্থী দেখাও।', 'SELECT * FROM students'),
        want('Result website: show only the name and gpa of roll 110104.', 'ফলাফলের ওয়েবসাইট: রোল 110104 এর শুধু name ও gpa দেখাও।', 'SELECT name, gpa FROM students WHERE roll = 110104'),
        want('Show the name of every student who got GPA 5.', 'যারা GPA 5 পেয়েছে তাদের name দেখাও।', 'SELECT name FROM students WHERE gpa = 5'),
        want('Show every Science student with GPA above 4.5 (use AND).', 'GPA 4.5 এর বেশি পাওয়া সব Science শিক্ষার্থী দেখাও (AND ব্যবহার করো)।', "SELECT * FROM students WHERE grp = 'Science' AND gpa > 4.5")
      ]} />

      <h2>{t('2. ORDER BY and LIKE: a merit list', '২. ORDER BY ও LIKE: মেধাতালিকা')}</h2>
      <T en={<p><code>ORDER BY gpa DESC</code> sorts from high to low (<code>ASC</code> is low to high, the default). <code>LIKE 'S%'</code> matches text that starts with S; <code>%</code> stands for any letters.</p>}
         bn={<p><code>ORDER BY gpa DESC</code> বড় থেকে ছোট সাজায় (<code>ASC</code> ছোট থেকে বড়, এটিই ডিফল্ট)। <code>LIKE 'S%'</code> দিয়ে S দিয়ে শুরু হওয়া টেক্সট খোঁজা হয়; <code>%</code> মানে যেকোনো অক্ষর।</p>} />
      <SqlLab id="order" starter={"SELECT name, gpa FROM students\nORDER BY gpa DESC;"} tasks={[
        want('Merit list: name and gpa of all students, highest GPA first.', 'মেধাতালিকা: সবার name ও gpa, সর্বোচ্চ GPA আগে।', 'SELECT name, gpa FROM students ORDER BY gpa DESC', true),
        want('Science merit list: name and gpa of Science students only, highest first.', 'বিজ্ঞান বিভাগের মেধাতালিকা: শুধু Science শিক্ষার্থীদের name ও gpa, সর্বোচ্চ আগে।', "SELECT name, gpa FROM students WHERE grp = 'Science' ORDER BY gpa DESC", true),
        want("Find every student whose name starts with 'S'.", "যাদের নাম 'S' দিয়ে শুরু তাদের খুঁজে বের করো।", "SELECT * FROM students WHERE name LIKE 'S%'"),
        want('Show the colleges in alphabetical order of name.', 'কলেজগুলো নামের বর্ণানুক্রমে দেখাও।', 'SELECT * FROM colleges ORDER BY name', true)
      ]} />

      <h2>{t('3. COUNT, AVG, MAX: quick statistics', '৩. COUNT, AVG, MAX: দ্রুত পরিসংখ্যান')}</h2>
      <T en={<p>Newspapers print “how many got GPA 5” on result day. That is <code>COUNT(*)</code>. <code>GROUP BY</code> makes one answer per group.</p>}
         bn={<p>ফলাফলের দিন পত্রিকায় ছাপা হয় “কতজন GPA 5 পেয়েছে”। এটিই <code>COUNT(*)</code>। <code>GROUP BY</code> প্রতিটি দলের জন্য আলাদা উত্তর দেয়।</p>} />
      <SqlLab id="agg" starter={'SELECT COUNT(*) FROM students WHERE gpa = 5;'} tasks={[
        want('How many students got GPA 5?', 'কতজন GPA 5 পেয়েছে?', 'SELECT COUNT(*) FROM students WHERE gpa = 5'),
        want('What is the highest mark in ICT (code 275)?', 'ICT (code 275) এ সর্বোচ্চ নম্বর কত?', 'SELECT MAX(mark) FROM marks WHERE code = 275'),
        want('Show each group (grp) with its average GPA.', 'প্রতিটি বিভাগ (grp) ও তার গড় GPA দেখাও।', 'SELECT grp, AVG(gpa) FROM students GROUP BY grp')
      ]} />

      <h2>{t('4. INSERT, UPDATE, DELETE: change data', '৪. INSERT, UPDATE, DELETE: ডেটা পরিবর্তন')}</h2>
      <pre className="code">{"UPDATE table SET column = value WHERE condition;\nINSERT INTO table VALUES (value1, value2, …);\nDELETE FROM table WHERE condition;"}</pre>
      <T en={<p>After results come out, some students apply for <b>re-scrutiny</b> (খাতা পুনঃনিরীক্ষণ). If a mark changes, the board runs an <code>UPDATE</code>. Always use <code>WHERE</code> with UPDATE and DELETE: without it, <em>every</em> row changes.</p>}
         bn={<p>ফলাফল প্রকাশের পর কেউ কেউ <b>খাতা পুনঃনিরীক্ষণের</b> আবেদন করে। নম্বর বদলালে বোর্ড একটি <code>UPDATE</code> চালায়। UPDATE ও DELETE এর সাথে সবসময় <code>WHERE</code> দিও: না দিলে <em>সব</em> সারি বদলে যাবে।</p>} />
      <SqlLab id="change" starter={"-- Rakib's marks before re-scrutiny\nSELECT * FROM marks WHERE roll = 110109;"} tasks={[
        state("Re-scrutiny: change Rakib's (roll 110109) ICT mark to 62.", 'পুনঃনিরীক্ষণ: রাকিবের (রোল 110109) ICT নম্বর 62 করো।', 'SELECT mark FROM marks WHERE roll = 110109 AND code = 275', 62),
        state("Insert a new student: roll 110113, 'Ayesha Siddika', college 103, Science, gpa 4.75.", "নতুন শিক্ষার্থী যোগ করো: রোল 110113, 'Ayesha Siddika', কলেজ 103, Science, gpa 4.75।", 'SELECT name FROM students WHERE roll = 110113', 'Ayesha Siddika'),
        state('Delete the subject with code 253 from the marks table.', 'marks টেবিল থেকে code 253 এর সব সারি মুছে ফেলো।', 'SELECT COUNT(*) FROM marks WHERE code = 253', 0)
      ]} />
      <p className="note">{t('Try inserting a student with college_id 999. SQLite refuses: that college does not exist. That is the foreign key protecting the data.', 'college_id 999 দিয়ে একজন শিক্ষার্থী যোগ করে দেখো। SQLite রাজি হবে না, কারণ ওই কলেজই নেই। এভাবেই ফরেন কি ডেটা রক্ষা করে।')}</p>

      <h2>{t('5. CREATE TABLE: a college library', '৫. CREATE TABLE: কলেজ লাইব্রেরি')}</h2>
      <T en={<p>Each column gets a <b>data type</b>: <code>INTEGER</code>, <code>REAL</code> (decimal), <code>TEXT</code>, <code>DATE</code>. <code>PRIMARY KEY</code> and <code>NOT NULL</code> are rules the database enforces.</p>}
         bn={<p>প্রতিটি কলামের একটি <b>ডেটা টাইপ</b> থাকে: <code>INTEGER</code>, <code>REAL</code> (দশমিক), <code>TEXT</code>, <code>DATE</code>। <code>PRIMARY KEY</code> ও <code>NOT NULL</code> হলো নিয়ম, যা ডেটাবেজ নিজেই মানতে বাধ্য করে।</p>} />
      <SqlLab id="create" starter={"CREATE TABLE books (\n  book_id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  writer TEXT,\n  copies INTEGER\n);\n\nINSERT INTO books VALUES (1, 'Lalsalu', 'Syed Waliullah', 3);\nSELECT * FROM books;"} tasks={[
        state('Create the books table and insert Lalsalu.', 'books টেবিল তৈরি করে লালসালু যোগ করো।', "SELECT COUNT(*) FROM books WHERE title = 'Lalsalu'", 1),
        state("Add a second book: 2, 'Padma Nadir Majhi', 'Manik Bandopadhyay', 2.", "দ্বিতীয় বই যোগ করো: 2, 'Padma Nadir Majhi', 'Manik Bandopadhyay', 2।", 'SELECT COUNT(*) FROM books', 2),
        state("Remove the whole books table with DROP TABLE.", 'DROP TABLE দিয়ে পুরো books টেবিল মুছে ফেলো।', "SELECT COUNT(*) FROM sqlite_master WHERE name = 'books'", 0)
      ]} />

      <h2>{t('6. JOIN: build a result card', '৬. JOIN: মার্কশিট তৈরি')}</h2>
      <T en={<p>A mark sheet needs data from several tables: the student's name, the college name, the subject names. <code>JOIN … ON</code> matches rows where the key values are equal.</p>}
         bn={<p>একটি মার্কশিটে কয়েকটি টেবিলের ডেটা লাগে: শিক্ষার্থীর নাম, কলেজের নাম, বিষয়ের নাম। <code>JOIN … ON</code> দিয়ে যেসব সারির কি এর মান সমান, সেগুলো মেলানো হয়।</p>} />
      <SqlLab id="join" height={200} starter={"SELECT students.name, colleges.name\nFROM students\nJOIN colleges ON students.college_id = colleges.college_id;"} tasks={[
        want("Show each student's name with their college name.", 'প্রতিটি শিক্ষার্থীর নাম ও তার কলেজের নাম দেখাও।', 'SELECT students.name, colleges.name FROM students JOIN colleges ON students.college_id = colleges.college_id'),
        want('Show the names of students who study in Dhaka (district).', 'ঢাকা জেলার (district) কলেজে পড়া শিক্ষার্থীদের নাম দেখাও।', "SELECT students.name FROM students JOIN colleges ON students.college_id = colleges.college_id WHERE colleges.district = 'Dhaka'"),
        want('Mark sheet of roll 110101: subject name and mark (join marks with subjects).', 'রোল 110101 এর মার্কশিট: বিষয়ের নাম ও নম্বর (marks ও subjects JOIN করো)।', 'SELECT subjects.name, marks.mark FROM marks JOIN subjects ON marks.code = subjects.code WHERE marks.roll = 110101')
      ]} />

      <h2>{t('Which kind of command?', 'কোন ধরনের কমান্ড?')}</h2>
      <T en={<p><b>DDL</b> (Data Definition Language) builds or changes the structure. <b>DML</b> (Data Manipulation Language) works with the data inside. <b>DCL</b> (Data Control Language) gives or takes away permission.</p>}
         bn={<p><b>DDL</b> (Data Definition Language) কাঠামো তৈরি বা পরিবর্তন করে। <b>DML</b> (Data Manipulation Language) ভেতরের ডেটা নিয়ে কাজ করে। <b>DCL</b> (Data Control Language) অনুমতি দেয় বা কেড়ে নেয়।</p>} />
      <SortGame bins={[['DDL', 'DDL'], ['DML', 'DML'], ['DCL', 'DCL']]} items={[
        { t: ['CREATE TABLE books (…)', 'CREATE TABLE books (…)'], bin: 0, why: ['Makes a new structure.', 'নতুন কাঠামো তৈরি করে।'] },
        { t: ['UPDATE marks SET mark = 62 …', 'UPDATE marks SET mark = 62 …'], bin: 1, why: ['Changes data inside a table.', 'টেবিলের ভেতরের ডেটা বদলায়।'] },
        { t: ['GRANT SELECT ON marks TO examiner', 'GRANT SELECT ON marks TO examiner'], bin: 2, why: ['Gives a user permission.', 'ব্যবহারকারীকে অনুমতি দেয়।'] },
        { t: ['ALTER TABLE students ADD phone TEXT', 'ALTER TABLE students ADD phone TEXT'], bin: 0, why: ['Changes the structure: a new column.', 'কাঠামো বদলায়: নতুন কলাম।'] },
        { t: ['INSERT INTO students VALUES (…)', 'INSERT INTO students VALUES (…)'], bin: 1, why: ['Adds a row of data.', 'ডেটার একটি সারি যোগ করে।'] },
        { t: ['DROP TABLE books', 'DROP TABLE books'], bin: 0, why: ['Removes the structure itself.', 'কাঠামোটিই মুছে ফেলে।'] },
        { t: ['REVOKE UPDATE ON marks FROM clerk', 'REVOKE UPDATE ON marks FROM clerk'], bin: 2, why: ['Takes permission away.', 'অনুমতি কেড়ে নেয়।'] },
        { t: ["SELECT * FROM students WHERE grp = 'Science'", "SELECT * FROM students WHERE grp = 'Science'"], bin: 1, why: ['Reads data (some books call this DQL).', 'ডেটা পড়ে (কিছু বইয়ে একে DQL বলে)।'] }
      ]} />

      <h2>{t('SQLite is already in your pocket', 'SQLite তোমার পকেটেই আছে')}</h2>
      <T en={<p><b>SQLite</b> is a small, free database engine that keeps a whole database in a single file, with no separate server. Every Android phone and iPhone uses it: your contacts, SMS and many apps' chats are stored in SQLite files. Browsers use it for history. Big websites such as the board result server use server databases like <b>MySQL, PostgreSQL, Oracle</b> or <b>SQL Server</b>, but the SQL is almost the same.</p>}
         bn={<p><b>SQLite</b> একটি ছোট, বিনামূল্যের ডেটাবেজ ইঞ্জিন, যা আলাদা সার্ভার ছাড়াই পুরো ডেটাবেজ একটি ফাইলে রাখে। প্রতিটি অ্যান্ড্রয়েড ফোন ও আইফোনে এটি আছে: কন্টাক্ট, SMS ও অনেক অ্যাপের চ্যাট SQLite ফাইলে থাকে। ব্রাউজার এতে হিস্ট্রি রাখে। বোর্ডের ফলাফল সার্ভারের মতো বড় ওয়েবসাইট <b>MySQL, PostgreSQL, Oracle</b> বা <b>SQL Server</b> ব্যবহার করে, কিন্তু SQL প্রায় একই।</p>} />
    </>
  )
}
