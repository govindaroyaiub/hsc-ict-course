import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, McqQuiz, type L2, type MCQ } from '../ict/kit'
import './b.css'

const BANK: MCQ[] = [
  { q: ['An organised collection of related data is called…', 'পরস্পর সম্পর্কিত ডেটার সুসংগঠিত সংগ্রহকে বলে…'], o: [['Field', 'ফিল্ড'], ['Record', 'রেকর্ড'], ['Database', 'ডেটাবেজ'], ['Query', 'কোয়েরি']], a: 2, why: ['A database stores related data in an organised way.', 'ডেটাবেজ সম্পর্কিত ডেটা গুছিয়ে রাখে।'] },
  { q: ['Software used to create and manage a database is a…', 'ডেটাবেজ তৈরি ও পরিচালনার সফটওয়্যার হলো…'], o: [['DBMS', 'DBMS'], ['Compiler', 'কম্পাইলার'], ['Browser', 'ব্রাউজার'], ['Operating system', 'অপারেটিং সিস্টেম']], a: 0, why: ['Database Management System, e.g. MySQL, Oracle, MS Access.', 'Database Management System, যেমন MySQL, Oracle, MS Access।'] },
  { q: ['In a table, one row is a…', 'টেবিলের একটি সারি হলো…'], o: [['Field', 'ফিল্ড'], ['Record', 'রেকর্ড'], ['File', 'ফাইল'], ['Key', 'কি']], a: 1, why: ['A record holds all the data about one item, e.g. one student.', 'একটি রেকর্ডে একটি বিষয়ের (যেমন একজন শিক্ষার্থী) সব তথ্য থাকে।'] },
  { q: ['In a table, one column is a…', 'টেবিলের একটি কলাম হলো…'], o: [['Field', 'ফিল্ড'], ['Record', 'রেকর্ড'], ['Tuple', 'টাপল'], ['Relation', 'রিলেশন']], a: 0, why: ['A field holds one kind of data, e.g. GPA.', 'একটি ফিল্ডে এক ধরনের ডেটা থাকে, যেমন GPA।'] },
  { q: ['Which is the best primary key for citizens of Bangladesh?', 'বাংলাদেশের নাগরিকদের জন্য সবচেয়ে ভালো প্রাইমারি কি কোনটি?'], o: [['Name', 'নাম'], ["Father's name", 'পিতার নাম'], ['NID number', 'NID নম্বর'], ['District', 'জেলা']], a: 2, why: ['It is unique and never empty.', 'এটি অনন্য এবং কখনো খালি থাকে না।'] },
  { q: ['A primary key field can NOT be…', 'প্রাইমারি কি ফিল্ড কোনটি হতে পারে না?'], o: [['A number', 'সংখ্যা'], ['Text', 'টেক্সট'], ['Duplicate or NULL', 'ডুপ্লিকেট বা NULL'], ['Unique', 'অনন্য']], a: 2, why: ['It must identify each record uniquely.', 'এটিকে প্রতিটি রেকর্ড আলাদাভাবে চিহ্নিত করতে হয়।'] },
  { q: ['A primary key made of two or more fields is a…', 'দুই বা ততোধিক ফিল্ড মিলে তৈরি প্রাইমারি কি হলো…'], o: [['Foreign key', 'ফরেন কি'], ['Composite key', 'কম্পোজিট কি'], ['Index', 'ইনডেক্স'], ['Sort key', 'সর্ট কি']], a: 1, why: ['e.g. (board, roll): the same roll can exist in two boards.', 'যেমন (বোর্ড, রোল): একই রোল দুই বোর্ডে থাকতে পারে।'] },
  { q: ["A field that refers to another table's primary key is a…", 'যে ফিল্ড অন্য টেবিলের প্রাইমারি কি নির্দেশ করে তা হলো…'], o: [['Foreign key', 'ফরেন কি'], ['Composite key', 'কম্পোজিট কি'], ['Candidate key', 'ক্যান্ডিডেট কি'], ['Super key', 'সুপার কি']], a: 0, why: ['It links two tables.', 'এটি দুটি টেবিলকে যুক্ত করে।'] },
  { q: ['One person has one NID card. The relation is…', 'একজন ব্যক্তির একটি NID কার্ড। সম্পর্কটি হলো…'], o: [['One-to-one', 'এক-এক'], ['One-to-many', 'এক-বহু'], ['Many-to-one', 'বহু-এক'], ['Many-to-many', 'বহু-বহু']], a: 0, why: ['Each side matches exactly one on the other.', 'প্রতিটি পাশ অন্য পাশের ঠিক একটির সাথে মেলে।'] },
  { q: ['One college has many students. The relation is…', 'একটি কলেজে অনেক শিক্ষার্থী। সম্পর্কটি হলো…'], o: [['One-to-one', 'এক-এক'], ['One-to-many', 'এক-বহু'], ['Many-to-many', 'বহু-বহু'], ['None', 'কোনোটিই নয়']], a: 1, why: ['But each student belongs to one college.', 'তবে প্রত্যেক শিক্ষার্থী একটি কলেজের।'] },
  { q: ['Students and subjects have which relation?', 'শিক্ষার্থী ও বিষয়ের মধ্যে কোন সম্পর্ক?'], o: [['One-to-one', 'এক-এক'], ['One-to-many', 'এক-বহু'], ['Many-to-many', 'বহু-বহু'], ['Many-to-one', 'বহু-এক']], a: 2, why: ['Many students take many subjects; a junction table (marks) is used.', 'অনেক শিক্ষার্থী অনেক বিষয় নেয়; মাঝে একটি সংযোগ টেবিল (marks) লাগে।'] },
  { q: ['SQL stands for…', 'SQL এর পূর্ণরূপ…'], o: [['Simple Query Language', 'Simple Query Language'], ['Structured Query Language', 'Structured Query Language'], ['Sequential Query Logic', 'Sequential Query Logic'], ['System Query List', 'System Query List']], a: 1, why: ['The standard language of relational databases.', 'রিলেশনাল ডেটাবেজের আদর্শ ভাষা।'] },
  { q: ['Which command reads data from a table?', 'কোন কমান্ড টেবিল থেকে ডেটা পড়ে?'], o: [['INSERT', 'INSERT'], ['UPDATE', 'UPDATE'], ['SELECT', 'SELECT'], ['CREATE', 'CREATE']], a: 2, why: ['SELECT … FROM … WHERE …', 'SELECT … FROM … WHERE …'] },
  { q: ['Which clause filters rows by a condition?', 'কোন ক্লজ শর্ত দিয়ে সারি বাছাই করে?'], o: [['ORDER BY', 'ORDER BY'], ['WHERE', 'WHERE'], ['FROM', 'FROM'], ['GROUP BY', 'GROUP BY']], a: 1, why: ["e.g. WHERE gpa = 5.", 'যেমন WHERE gpa = 5।'] },
  { q: ['ORDER BY gpa DESC shows…', 'ORDER BY gpa DESC দেখায়…'], o: [['Lowest GPA first', 'সর্বনিম্ন GPA আগে'], ['Highest GPA first', 'সর্বোচ্চ GPA আগে'], ['Only GPA 5', 'শুধু GPA 5'], ['Random order', 'এলোমেলো']], a: 1, why: ['DESC = descending, high to low.', 'DESC = অবরোহী, বড় থেকে ছোট।'] },
  { q: ['Which is a DDL command?', 'কোনটি DDL কমান্ড?'], o: [['SELECT', 'SELECT'], ['UPDATE', 'UPDATE'], ['CREATE', 'CREATE'], ['GRANT', 'GRANT']], a: 2, why: ['DDL defines structure: CREATE, ALTER, DROP.', 'DDL কাঠামো তৈরি করে: CREATE, ALTER, DROP।'] },
  { q: ['UPDATE without WHERE will…', 'WHERE ছাড়া UPDATE করলে…'], o: [['Give an error', 'এরর দেবে'], ['Change every row', 'সব সারি বদলাবে'], ['Change the first row', 'প্রথম সারি বদলাবে'], ['Do nothing', 'কিছুই হবে না']], a: 1, why: ['No condition means all rows match.', 'শর্ত না থাকলে সব সারিই মিলে যায়।'] },
  { q: ['Combining rows of two tables by a common key uses…', 'সাধারণ কি দিয়ে দুই টেবিলের সারি মেলাতে লাগে…'], o: [['JOIN', 'JOIN'], ['DROP', 'DROP'], ['DELETE', 'DELETE'], ['INDEX', 'INDEX']], a: 0, why: ['JOIN … ON a.key = b.key', 'JOIN … ON a.key = b.key'] },
  { q: ['Sorting a table physically…', 'টেবিল সর্ট করলে…'], o: [['Makes a separate index file', 'আলাদা ইনডেক্স ফাইল হয়'], ['Rearranges the records themselves', 'রেকর্ডগুলোই নতুন ক্রমে সাজে'], ['Deletes duplicates', 'ডুপ্লিকেট মুছে যায়'], ['Encrypts data', 'ডেটা এনক্রিপ্ট হয়']], a: 1, why: ['Indexing keeps the records in place and stores pointers instead.', 'ইনডেক্সিংয়ে রেকর্ড যেখানে আছে সেখানেই থাকে, শুধু পয়েন্টার রাখা হয়।'] },
  { q: ['The index at the back of a textbook is most like…', 'পাঠ্যবইয়ের শেষের নির্ঘণ্ট কিসের মতো?'], o: [['Sorting', 'সর্টিং'], ['Database indexing', 'ডেটাবেজ ইনডেক্সিং'], ['Encryption', 'এনক্রিপশন'], ['Backup', 'ব্যাকআপ']], a: 1, why: ['It points to pages without moving them.', 'পাতা না সরিয়েই পাতার দিকে নির্দেশ করে।'] },
  { q: ['The main benefit of indexing is…', 'ইনডেক্সিংয়ের প্রধান সুবিধা…'], o: [['Faster searching', 'দ্রুত খোঁজা'], ['Less storage', 'কম জায়গা'], ['Better security', 'বেশি নিরাপত্তা'], ['No need for keys', 'কি লাগে না']], a: 0, why: ['It does take a little extra space.', 'এর জন্য একটু বাড়তি জায়গা লাগে।'] },
  { q: ['Unreadable data produced by encryption is called…', 'এনক্রিপশনে তৈরি অপাঠযোগ্য ডেটাকে বলে…'], o: [['Plaintext', 'প্লেইনটেক্সট'], ['Ciphertext', 'সাইফারটেক্সট'], ['Hypertext', 'হাইপারটেক্সট'], ['Metadata', 'মেটাডেটা']], a: 1, why: ['Plaintext → (key) → ciphertext.', 'প্লেইনটেক্সট → (কি) → সাইফারটেক্সট।'] },
  { q: ['In symmetric encryption…', 'সিমেট্রিক এনক্রিপশনে…'], o: [['Two different keys are used', 'দুটি ভিন্ন কি'], ['The same key encrypts and decrypts', 'একই কি দিয়ে এনক্রিপ্ট ও ডিক্রিপ্ট'], ['No key is used', 'কোনো কি লাগে না'], ['Only the public key is used', 'শুধু পাবলিক কি']], a: 1, why: ['e.g. AES.', 'যেমন AES।'] },
  { q: ['HTTPS uses a public key and a private key. This is…', 'HTTPS পাবলিক ও প্রাইভেট কি ব্যবহার করে। এটি…'], o: [['Symmetric', 'সিমেট্রিক'], ['Asymmetric', 'অ্যাসিমেট্রিক'], ['Sorting', 'সর্টিং'], ['Hashing only', 'শুধু হ্যাশিং']], a: 1, why: ['A key pair, e.g. RSA.', 'এক জোড়া কি, যেমন RSA।'] },
  { q: ['Checking a bKash PIN is an example of…', 'বিকাশ PIN যাচাই কিসের উদাহরণ?'], o: [['Authentication', 'অথেনটিকেশন'], ['Normalisation', 'নর্মালাইজেশন'], ['Indexing', 'ইনডেক্সিং'], ['Backup', 'ব্যাকআপ']], a: 0, why: ['Proving who you are.', 'তুমি কে তা প্রমাণ করা।'] },
  { q: ['Which is NOT an RDBMS?', 'কোনটি RDBMS নয়?'], o: [['MySQL', 'MySQL'], ['Oracle', 'Oracle'], ['MongoDB', 'MongoDB'], ['SQL Server', 'SQL Server']], a: 2, why: ['MongoDB is a NoSQL document database.', 'MongoDB একটি NoSQL ডকুমেন্ট ডেটাবেজ।'] },
  { q: ['The relational model was proposed by…', 'রিলেশনাল মডেল প্রস্তাব করেন…'], o: [['Charles Babbage', 'চার্লস ব্যাবেজ'], ['E. F. Codd', 'ই. এফ. কড'], ['Tim Berners-Lee', 'টিম বার্নার্স-লি'], ['Alan Turing', 'অ্যালান টুরিং']], a: 1, why: ['In 1970, at IBM.', '১৯৭০ সালে, IBM এ।'] },
  { q: ['“All or nothing” in a transaction is…', 'ট্রানজেকশনে “সব অথবা কিছুই না” হলো…'], o: [['Atomicity', 'অ্যাটমিসিটি'], ['Consistency', 'কনসিস্টেন্সি'], ['Isolation', 'আইসোলেশন'], ['Durability', 'ডিউরেবিলিটি']], a: 0, why: ['A half-done transfer is rolled back.', 'অর্ধেক হওয়া ট্রান্সফার রোলব্যাক হয়।'] },
  { q: ['After COMMIT, data survives a power cut. This is…', 'COMMIT এর পর বিদ্যুৎ গেলেও ডেটা থাকে। এটি…'], o: [['Atomicity', 'অ্যাটমিসিটি'], ['Isolation', 'আইসোলেশন'], ['Durability', 'ডিউরেবিলিটি'], ['Consistency', 'কনসিস্টেন্সি']], a: 2, why: ['Committed changes are permanent.', 'কমিট হওয়া পরিবর্তন স্থায়ী।'] },
  { q: ['The NID database of the Election Commission is a…', 'নির্বাচন কমিশনের NID ডেটাবেজ হলো…'], o: [['Corporate database', 'কর্পোরেট ডেটাবেজ'], ['Government database', 'সরকারি ডেটাবেজ'], ['Personal database', 'ব্যক্তিগত ডেটাবেজ'], ['Graph database', 'গ্রাফ ডেটাবেজ']], a: 1, why: ['It holds citizen data for public services.', 'এতে সরকারি সেবার জন্য নাগরিকের তথ্য থাকে।'] },
  { q: ['Which suits storing Facebook posts of many shapes?', 'নানা আকারের ফেসবুক পোস্ট রাখতে কোনটি উপযোগী?'], o: [['NoSQL', 'NoSQL'], ['Spreadsheet', 'স্প্রেডশিট'], ['Flat text file', 'সাধারণ টেক্সট ফাইল'], ['Paper register', 'কাগজের রেজিস্টার']], a: 0, why: ['Flexible schema and huge scale.', 'নমনীয় স্কিমা ও বিশাল পরিসর।'] },
  { q: ['Which V of big data means “speed of arrival”?', 'বিগ ডেটার কোন V মানে “আসার গতি”?'], o: [['Volume', 'ভলিউম'], ['Velocity', 'ভেলোসিটি'], ['Variety', 'ভ্যারাইটি'], ['Value', 'ভ্যালু']], a: 1, why: ['e.g. bKash transactions per second.', 'যেমন প্রতি সেকেন্ডে বিকাশ লেনদেন।'] }
]

type CQ = { stem: L2; parts: { q: L2; a: L2 }[] }

const CQS: CQ[] = [
  {
    stem: ["Sumi's college keeps two tables. Student(Roll, Name, Dept, GPA) and Result(Roll, Subject, Mark). Roll is unique in Student. The principal wants a merit list of Science students, highest GPA first.", 'সুমির কলেজে দুটি টেবিল আছে: Student(Roll, Name, Dept, GPA) ও Result(Roll, Subject, Mark)। Student টেবিলে Roll অনন্য। অধ্যক্ষ বিজ্ঞান বিভাগের মেধাতালিকা চান, সর্বোচ্চ GPA আগে।'],
    parts: [
      { q: ['What is a database?', 'ডেটাবেজ কী?'], a: ['A database is an organised collection of related data that can be stored, searched and updated easily.', 'পরস্পর সম্পর্কিত ডেটার সুসংগঠিত সংগ্রহ, যা সহজে সংরক্ষণ, অনুসন্ধান ও হালনাগাদ করা যায়, তাকে ডেটাবেজ বলে।'] },
      { q: ['Why is a primary key needed?', 'প্রাইমারি কি কেন প্রয়োজন?'], a: ['It identifies each record uniquely, so two students are never confused, and other tables can refer to a record through it.', 'এটি প্রতিটি রেকর্ডকে আলাদাভাবে চিহ্নিত করে, ফলে দুজন শিক্ষার্থী গুলিয়ে যায় না এবং অন্য টেবিল এর মাধ্যমে রেকর্ডটিকে নির্দেশ করতে পারে।'] },
      { q: ['Write the SQL for the merit list in the stem.', 'উদ্দীপকের মেধাতালিকার SQL লেখো।'], a: ["SELECT Roll, Name, GPA FROM Student WHERE Dept = 'Science' ORDER BY GPA DESC;", "SELECT Roll, Name, GPA FROM Student WHERE Dept = 'Science' ORDER BY GPA DESC;"] },
      { q: ['Analyse the relation between the two tables and the role of Roll in each.', 'টেবিল দুটির সম্পর্ক এবং প্রতিটিতে Roll এর ভূমিকা বিশ্লেষণ করো।'], a: ['In Student, Roll is the primary key. In Result, one student has many rows (one per subject), so Roll repeats and is a foreign key pointing to Student. The relation is one-to-many. In Result the pair (Roll, Subject) is unique, so it works as a composite primary key. The foreign key stops a mark being entered for a roll that does not exist.', 'Student টেবিলে Roll প্রাইমারি কি। Result টেবিলে একজন শিক্ষার্থীর অনেক সারি (প্রতি বিষয়ে একটি), তাই Roll পুনরাবৃত্ত হয় এবং এটি Student কে নির্দেশকারী ফরেন কি। সম্পর্কটি এক-বহু। Result এ (Roll, Subject) জোড়াটি অনন্য, তাই এটি কম্পোজিট প্রাইমারি কি হিসেবে কাজ করে। ফরেন কি থাকায় অস্তিত্বহীন রোলের নম্বর ঢোকানো যায় না।'] }
    ]
  },
  {
    stem: ['Rafi sends ৳2000 from his bKash account to his mother. Midway, the server loses power. When it restarts, Rafi still has his ৳2000 and his mother has received nothing. Later he notices the app address starts with https.', 'রাফি তার বিকাশ অ্যাকাউন্ট থেকে মায়ের কাছে ৳২০০০ পাঠায়। মাঝপথে সার্ভারের বিদ্যুৎ চলে যায়। চালু হওয়ার পর দেখা যায় রাফির ৳২০০০ ঠিকই আছে, মা কিছুই পাননি। পরে সে লক্ষ করে অ্যাপের ঠিকানা https দিয়ে শুরু।'],
    parts: [
      { q: ['What is encryption?', 'এনক্রিপশন কী?'], a: ['Turning readable plaintext into unreadable ciphertext with a key, so only someone with the right key can read it.', 'কি ব্যবহার করে পাঠযোগ্য প্লেইনটেক্সটকে অপাঠযোগ্য সাইফারটেক্সটে রূপান্তর করা, যাতে শুধু সঠিক কি থাকা ব্যক্তিই তা পড়তে পারে।'] },
      { q: ['What does https mean for Rafi?', 'রাফির জন্য https এর অর্থ কী?'], a: ['The connection is encrypted with public-key (asymmetric) encryption, so his PIN and the transfer cannot be read on the way, and the site is proved genuine.', 'সংযোগটি পাবলিক-কি (অ্যাসিমেট্রিক) এনক্রিপশনে সুরক্ষিত, ফলে পথে তার PIN ও লেনদেন কেউ পড়তে পারে না এবং সাইটটি আসল বলে প্রমাণিত।'] },
      { q: ['Which ACID property protected Rafi? Explain.', 'কোন ACID বৈশিষ্ট্য রাফিকে রক্ষা করেছে? ব্যাখ্যা করো।'], a: ['Atomicity. The transfer is one transaction: debit Rafi, credit his mother. Because it did not reach COMMIT, the database rolled back the debit on restart, so nothing was half-done.', 'অ্যাটমিসিটি। ট্রান্সফারটি একটি ট্রানজেকশন: রাফির থেকে কাটা, মায়ের কাছে যোগ। COMMIT পর্যন্ত না পৌঁছানোয় চালু হওয়ার পর ডেটাবেজ কাটা টাকাটি রোলব্যাক করেছে, তাই কিছুই অর্ধেক হয়নি।'] },
      { q: ['Would an RDBMS or NoSQL be better for bKash balances? Give your opinion.', 'বিকাশের ব্যালেন্সের জন্য RDBMS নাকি NoSQL ভালো? মতামত দাও।'], a: ['An RDBMS. Balances have a fixed structure and must never be wrong, so strict ACID transactions, constraints (balance ≥ 0) and SQL joins for statements matter most. NoSQL suits huge, flexible data such as app activity logs, where a little delay or variety is acceptable.', 'RDBMS। ব্যালেন্সের কাঠামো নির্দিষ্ট এবং কখনো ভুল হওয়া চলবে না, তাই কঠোর ACID ট্রানজেকশন, নিয়ম (ব্যালেন্স ≥ ০) ও স্টেটমেন্টের জন্য SQL JOIN সবচেয়ে জরুরি। NoSQL বিশাল ও নমনীয় ডেটার জন্য উপযোগী, যেমন অ্যাপের কার্যকলাপের লগ, যেখানে সামান্য দেরি বা বৈচিত্র্য চলে।'] }
    ]
  },
  {
    stem: ['A library has 20,000 books in a table sorted by Book_ID. Members mostly search by Title. The librarian considers either sorting the table by Title or creating an index on Title.', 'একটি লাইব্রেরির টেবিলে ২০,০০০ বই Book_ID অনুসারে সাজানো। সদস্যরা বেশিরভাগ সময় Title দিয়ে খোঁজে। গ্রন্থাগারিক ভাবছেন টেবিলটি Title অনুসারে সর্ট করবেন, নাকি Title এর ওপর ইনডেক্স তৈরি করবেন।'],
    parts: [
      { q: ['What is indexing?', 'ইনডেক্সিং কী?'], a: ['Keeping a separate ordered list of a field’s values with pointers to the records, so they can be found fast without moving them.', 'কোনো ফিল্ডের মানগুলোর আলাদা সাজানো তালিকা ও রেকর্ডের পয়েন্টার রাখা, যাতে রেকর্ড না সরিয়েই দ্রুত খুঁজে পাওয়া যায়।'] },
      { q: ['How is sorting different from indexing?', 'সর্টিং ও ইনডেক্সিংয়ের পার্থক্য কী?'], a: ['Sorting physically rearranges the records by one field; only one order is possible at a time. Indexing leaves records in place and stores a separate ordered pointer list; many indexes can exist together.', 'সর্টিং একটি ফিল্ড অনুসারে রেকর্ডগুলোকেই সাজিয়ে ফেলে; একসাথে একটিই ক্রম সম্ভব। ইনডেক্সিংয়ে রেকর্ড যেখানে আছে সেখানে থাকে, আলাদা সাজানো পয়েন্টার তালিকা রাখা হয়; একাধিক ইনডেক্স একসাথে থাকতে পারে।'] },
      { q: ['Which choice is better for the librarian? Justify.', 'গ্রন্থাগারিকের জন্য কোনটি ভালো? যুক্তি দাও।'], a: ['An index on Title. The table can stay ordered by Book_ID for staff, members get fast title searches, and new books need only an index update instead of re-sorting 20,000 records. The cost is a little extra storage.', 'Title এর ওপর ইনডেক্স। কর্মীদের জন্য টেবিল Book_ID ক্রমেই থাকবে, সদস্যরা দ্রুত শিরোনাম দিয়ে খুঁজতে পারবে, আর নতুন বই এলে ২০,০০০ রেকর্ড আবার সর্ট না করে শুধু ইনডেক্স হালনাগাদ করলেই চলবে। খরচ শুধু সামান্য বাড়তি জায়গা।'] }
    ]
  }
]

function Creative({ cq, n }: { cq: CQ; n: number }) {
  const t = useT()
  const [open, setOpen] = useState<Record<number, boolean>>({})
  return (
    <div className="cq">
      <b>{t(`Creative question ${n}`, `সৃজনশীল প্রশ্ন ${bd(n)}`)}</b>
      <div className="cq-stem">{t(cq.stem[0], cq.stem[1])}</div>
      {cq.parts.map((p, k) => (
        <div key={k} className="cq-q">
          <p><span>{'কখগঘ'[k]}.</span> {t(p.q[0], p.q[1])}</p>
          {open[k]
            ? <div className="cq-a"><p className={p.a[0].startsWith('SELECT') ? 'm' : ''}>{t(p.a[0], p.a[1])}</p><button className="btn small ghost" onClick={() => setOpen({ ...open, [k]: false })}>{t('Hide', 'লুকাও')}</button></div>
            : <button className="btn small ghost" aria-expanded={false} onClick={() => setOpen({ ...open, [k]: true })}>{t('Think first, then show the answer', 'আগে ভাবো, তারপর উত্তর দেখো')}</button>}
        </div>
      ))}
    </div>
  )
}

export default function Practice() {
  const t = useT()
  return (
    <>
      <p className="lede">{t(`${BANK.length} exam-style questions from the whole chapter, in random order. Every answer comes with a reason.`, `পুরো অধ্যায় থেকে ${bd(BANK.length)}টি পরীক্ষার মতো প্রশ্ন, এলোমেলো ক্রমে। প্রতিটি উত্তরের সাথে ব্যাখ্যা আছে।`)}</p>
      <McqQuiz bank={BANK} id="database" />
      <h2>{t('Board-style creative questions', 'বোর্ড প্রশ্নের ধাঁচে সৃজনশীল প্রশ্ন')}</h2>
      <T en={<p>Read the stem, try to answer each part in your notebook, then open the model answer. ক = knowledge, খ = understanding, গ = application, ঘ = higher-order thinking.</p>}
         bn={<p>উদ্দীপকটি পড়ো, প্রতিটি অংশের উত্তর খাতায় লিখে দেখো, তারপর নমুনা উত্তর খোলো। ক = জ্ঞান, খ = অনুধাবন, গ = প্রয়োগ, ঘ = উচ্চতর দক্ষতা।</p>} />
      {CQS.map((cq, k) => <Creative key={k} cq={cq} n={k + 1} />)}
    </>
  )
}
