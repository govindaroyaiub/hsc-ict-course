import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

export type Lesson = { id: string; en: string; bn: string; C: LazyExoticComponent<ComponentType> }
export type Chapter = {
  id: string; no: number; en: string; bn: string; blurbEn: string; blurbBn: string
  desktop?: boolean; soon?: boolean; lessons: Lesson[]
}

const n = (f: () => Promise<{ default: ComponentType }>) => lazy(f)

const w = (k: string) => n(() => import('./web/lessons').then(m => ({ default: (m as unknown as Record<string, ComponentType>)[k] })))

export const chapters: Chapter[] = [
  {
    id: 'ict', no: 1,
    en: 'ICT: world & Bangladesh', bn: 'তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত',
    blurbEn: 'Global village, VR, AI and ChatGPT, robots, biometrics, DNA, nanotech, space and ethics, all as games and experiments.',
    blurbBn: 'বিশ্বগ্রাম, VR, AI ও ChatGPT, রোবট, বায়োমেট্রিক্স, DNA, ন্যানো, মহাকাশ ও নৈতিকতা, সব খেলা ও পরীক্ষার মাধ্যমে।',
    lessons: [
      { id: 'global', en: 'Information & the global village', bn: 'তথ্য প্রযুক্তি ও বিশ্বগ্রাম', C: n(() => import('./ict/Global')) },
      { id: 'vr', en: 'Virtual reality', bn: 'ভার্চুয়াল রিয়েলিটি', C: n(() => import('./ict/VR')) },
      { id: 'ai', en: 'AI, ChatGPT & big data', bn: 'কৃত্রিম বুদ্ধিমত্তা, ChatGPT ও বিগ ডেটা', C: n(() => import('./ict/AI')) },
      { id: 'robotics', en: 'Robotics', bn: 'রোবটিক্স', C: n(() => import('./ict/Robotics')) },
      { id: 'bio', en: 'Biometrics, bioinformatics & genetic engineering', bn: 'বায়োমেট্রিক্স, বায়োইনফরমেটিক্স ও জেনেটিক ইঞ্জিনিয়ারিং', C: n(() => import('./ict/Bio')) },
      { id: 'frontier', en: 'Nanotech, cryosurgery, space & defence', bn: 'ন্যানোপ্রযুক্তি, ক্রায়োসার্জারি, মহাকাশ ও প্রতিরক্ষা', C: n(() => import('./ict/Frontier')) },
      { id: 'ethics', en: 'Ethics & impact on society', bn: 'নৈতিকতা ও সমাজে প্রভাব', C: n(() => import('./ict/Ethics')) },
      { id: 'practice', en: 'Practice', bn: 'অনুশীলন', C: n(() => import('./ict/Practice')) }
    ]
  },
  {
    id: 'network', no: 2,
    en: 'Data communication & networks', bn: 'ডেটা কমিউনিকেশন ও কম্পিউটার নেটওয়ার্ক',
    blurbEn: 'Bandwidth, transmission methods and modes, cables and fibre, Wi-Fi to 5G, devices, topologies and the cloud.',
    blurbBn: 'ব্যান্ডউইথ, ট্রান্সমিশন পদ্ধতি ও মোড, ক্যাবল ও ফাইবার, ওয়াই-ফাই থেকে 5G, ডিভাইস, টপোলজি ও ক্লাউড।',
    lessons: [
      { id: 'basics', en: 'Data communication & transmission methods', bn: 'ডেটা কমিউনিকেশন ও ট্রান্সমিশন পদ্ধতি', C: n(() => import('./net/Basics')) },
      { id: 'modes', en: 'Transmission modes', bn: 'ডেটা ট্রান্সমিশন মোড', C: n(() => import('./net/Modes')) },
      { id: 'media', en: 'Communication media', bn: 'ডেটা কমিউনিকেশন মাধ্যম', C: n(() => import('./net/Media')) },
      { id: 'wireless', en: 'Wireless & mobile communication', bn: 'তারবিহীন ও মোবাইল যোগাযোগ', C: n(() => import('./net/Wireless')) },
      { id: 'network', en: 'Computer networks & devices', bn: 'কম্পিউটার নেটওয়ার্ক ও ডিভাইস', C: n(() => import('./net/Network')) },
      { id: 'topology', en: 'Network topology', bn: 'নেটওয়ার্ক টপোলজি', C: n(() => import('./net/Topology')) },
      { id: 'cloud', en: 'Cloud computing', bn: 'ক্লাউড কম্পিউটিং', C: n(() => import('./net/Cloud')) },
      { id: 'practice', en: 'Practice', bn: 'অনুশীলন', C: n(() => import('./net/Practice')) }
    ]
  },
  {
    id: 'numbers', no: 3,
    en: 'Number systems & digital devices', bn: 'সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস',
    blurbEn: 'Conversions, binary arithmetic, 2\'s complement, codes, Boolean algebra, logic gates, adders and flip-flops.',
    blurbBn: 'সংখ্যা রূপান্তর, বাইনারি গণিত, ২ এর পূরক, কোড, বুলিয়ান অ্যালজেবরা, লজিক গেট, অ্যাডার ও ফ্লিপ-ফ্লপ।',
    lessons: [
      { id: 'intro', en: 'What is a number system', bn: 'সংখ্যা পদ্ধতি কী', C: n(() => import('./numbers/Intro')) },
      { id: 'convert', en: 'Base conversion', bn: 'সংখ্যা রূপান্তর', C: n(() => import('./numbers/Convert')) },
      { id: 'arithmetic', en: 'Binary addition & subtraction', bn: 'বাইনারি যোগ ও বিয়োগ', C: n(() => import('./numbers/Arithmetic')) },
      { id: 'complement', en: "Signed numbers & 2's complement", bn: 'চিহ্নযুক্ত সংখ্যা ও ২ এর পূরক', C: n(() => import('./numbers/Complement')) },
      { id: 'codes', en: 'Codes: ASCII & Unicode', bn: 'কোড: ASCII ও ইউনিকোড', C: n(() => import('./numbers/Codes')) },
      { id: 'boolean', en: 'Boolean algebra & De Morgan', bn: 'বুলিয়ান অ্যালজেবরা ও ডি-মরগান', C: n(() => import('./numbers/Boolean')) },
      { id: 'truth', en: 'Truth tables & equations', bn: 'সত্যক সারণি ও সমীকরণ', C: n(() => import('./numbers/Truth')) },
      { id: 'gates', en: 'Logic gates', bn: 'লজিক গেট', C: n(() => import('./numbers/Gates')) },
      { id: 'universal', en: 'Universal gates: NAND & NOR', bn: 'সার্বজনীন গেট: NAND ও NOR', C: n(() => import('./numbers/Universal')) },
      { id: 'circuits', en: 'Encoder, decoder, adder', bn: 'এনকোডার, ডিকোডার, অ্যাডার', C: n(() => import('./numbers/Circuits')) },
      { id: 'sequential', en: 'Flip-flop, register, counter', bn: 'ফ্লিপ-ফ্লপ, রেজিস্টার, কাউন্টার', C: n(() => import('./numbers/Sequential')) },
      { id: 'practice', en: 'Practice', bn: 'অনুশীলন', C: n(() => import('./numbers/Practice')) }
    ]
  },
  {
    id: 'web', no: 4, desktop: true,
    en: 'Web design & HTML', bn: 'ওয়েব ডিজাইন ও HTML',
    blurbEn: 'Websites, IP and domains, then real HTML in a live editor: text, lists, links, images, tables, colours, forms.',
    blurbBn: 'ওয়েবসাইট, IP ও ডোমেইন, তারপর লাইভ এডিটরে আসল HTML: টেক্সট, লিস্ট, লিংক, ছবি, টেবিল, রং, ফর্ম।',
    lessons: [
      { id: 'concepts', en: 'Webpage, website, IP & domain', bn: 'ওয়েবপেজ, ওয়েবসাইট, IP ও ডোমেইন', C: n(() => import('./web/Concepts')) },
      { id: 'structure', en: 'HTML basics & page layout', bn: 'HTML এর মূল বিষয় ও পেজ লেআউট', C: w('Structure') },
      { id: 'text', en: 'Text formatting', bn: 'টেক্সট ফরম্যাটিং', C: w('Text') },
      { id: 'lists', en: 'Lists', bn: 'লিস্ট', C: w('Lists') },
      { id: 'links', en: 'Hyperlinks', bn: 'হাইপারলিংক', C: w('Links') },
      { id: 'images', en: 'Adding images', bn: 'ছবি যুক্ত করা', C: w('Images') },
      { id: 'tables', en: 'Tables', bn: 'টেবিল', C: w('Tables') },
      { id: 'colors', en: 'Colours in HTML', bn: 'HTML এ রং', C: w('Colors') },
      { id: 'forms', en: 'HTML forms', bn: 'HTML ফর্ম', C: w('Forms') },
      { id: 'publish', en: 'Publishing, hosting & search engines', bn: 'পাবলিশ, হোস্টিং ও সার্চ ইঞ্জিন', C: n(() => import('./web/Publish')) }
    ]
  },
  {
    id: 'python', no: 5, desktop: true,
    en: 'Programming with Python', bn: 'প্রোগ্রামিং ভাষা (পাইথন)',
    blurbEn: 'Algorithms, flowcharts, trace tables, then real Python in the browser: GPA calculators, bKash bills, loops, lists, functions, files.',
    blurbBn: 'অ্যালগরিদম, ফ্লোচার্ট, ট্রেস টেবিল, তারপর ব্রাউজারে আসল পাইথন: GPA ক্যালকুলেটর, বিকাশ বিল, লুপ, লিস্ট, ফাংশন, ফাইল।',
    lessons: [
      { id: 'concepts', en: 'Programs & programming languages', bn: 'প্রোগ্রাম ও প্রোগ্রামিং ভাষা', C: n(() => import('./python/Concepts')) },
      { id: 'thinking', en: 'Computational thinking & IPO', bn: 'কম্পিউটেশনাল থিংকিং ও IPO মডেল', C: n(() => import('./python/Thinking')) },
      { id: 'flowchart', en: 'Algorithm & flowchart', bn: 'অ্যালগরিদম ও ফ্লোচার্ট', C: n(() => import('./python/Flowchart')) },
      { id: 'trace', en: 'Pseudocode & trace table', bn: 'সুডোকোড ও ট্রেস টেবিল', C: n(() => import('./python/Trace')) },
      { id: 'basics', en: 'First program, variables & input/output', bn: 'প্রথম প্রোগ্রাম, ভেরিয়েবল ও ইনপুট/আউটপুট', C: n(() => import('./python/Basics')) },
      { id: 'operators', en: 'Operators & expressions', bn: 'অপারেটর ও এক্সপ্রেশন', C: n(() => import('./python/Operators')) },
      { id: 'decisions', en: 'Decisions: if, elif, else', bn: 'সিদ্ধান্ত: if, elif, else', C: n(() => import('./python/Decisions')) },
      { id: 'loops', en: 'Loops', bn: 'লুপ', C: n(() => import('./python/Loops')) },
      { id: 'data', en: 'List, tuple, string, dict & set', bn: 'লিস্ট, টাপল, স্ট্রিং, ডিকশনারি ও সেট', C: n(() => import('./python/Data')) },
      { id: 'functions', en: 'Functions', bn: 'ফাংশন', C: n(() => import('./python/Functions')) },
      { id: 'files', en: 'Files', bn: 'ফাইল', C: n(() => import('./python/Files')) },
      { id: 'practice', en: 'Practice', bn: 'অনুশীলন', C: n(() => import('./python/Practice')) }
    ]
  },
  {
    id: 'database', no: 6, desktop: true,
    en: 'Database management system', bn: 'ডেটাবেজ ম্যানেজমেন্ট সিস্টেম',
    blurbEn: 'Board results, NID and bKash as databases: keys, relations, sorting, indexing, security, and real SQL on SQLite.',
    blurbBn: 'বোর্ডের ফলাফল, NID ও বিকাশ দিয়ে ডেটাবেজ: কি, রিলেশন, সর্টিং, ইনডেক্সিং, নিরাপত্তা এবং SQLite এ আসল SQL।',
    lessons: [
      { id: 'intro', en: 'Database & DBMS', bn: 'ডেটাবেজ ও DBMS', C: n(() => import('./db/Intro')) },
      { id: 'keys', en: 'Primary, composite & foreign keys', bn: 'প্রাইমারি, কম্পোজিট ও ফরেন কি', C: n(() => import('./db/Keys')) },
      { id: 'relations', en: 'Database relations', bn: 'ডেটাবেজ রিলেশন', C: n(() => import('./db/Relations')) },
      { id: 'sql', en: 'SQL queries', bn: 'SQL কোয়েরি', C: n(() => import('./db/Sql')) },
      { id: 'sorting', en: 'Sorting & indexing', bn: 'সর্টিং ও ইনডেক্সিং', C: n(() => import('./db/SortIndex')) },
      { id: 'security', en: 'Data security & encryption', bn: 'ডেটা নিরাপত্তা ও এনক্রিপশন', C: n(() => import('./db/Security')) },
      { id: 'rdbms', en: 'RDBMS, organisations & ACID', bn: 'RDBMS, প্রতিষ্ঠানের ডেটাবেজ ও ACID', C: n(() => import('./db/Rdbms')) },
      { id: 'nosql', en: 'NoSQL & big data', bn: 'NoSQL ও বিগ ডেটা', C: n(() => import('./db/NoSql')) },
      { id: 'practice', en: 'Practice', bn: 'অনুশীলন', C: n(() => import('./db/Practice')) }
    ]
  }
]

export const findChapter = (id?: string) => chapters.find(c => c.id === id && !c.soon)
