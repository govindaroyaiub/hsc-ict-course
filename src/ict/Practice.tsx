import { useT } from '../lib/i18n'
import { McqQuiz, type MCQ } from './kit'
import { bd } from './kit'

const BANK: MCQ[] = [
  { q: ['Who introduced the term "global village"?', '"বিশ্বগ্রাম" ধারণাটি কে প্রবর্তন করেন?'], o: [['Bill Gates', 'বিল গেটস'], ['Marshall McLuhan', 'মার্শাল ম্যাকলুহান'], ['Alan Turing', 'অ্যালান টুরিং'], ['Tim Berners-Lee', 'টিম বার্নার্স-লি']], a: 1, why: ['McLuhan used it in the 1960s.', 'ম্যাকলুহান ১৯৬০ এর দশকে এটি ব্যবহার করেন।'] },
  { q: ['Processed data is called…', 'প্রক্রিয়াকৃত ডেটাকে বলে…'], o: [['Information', 'তথ্য'], ['Input', 'ইনপুট'], ['Program', 'প্রোগ্রাম'], ['Signal', 'সংকেত']], a: 0, why: ['Data becomes information after processing.', 'প্রক্রিয়াকরণের পর ডেটা তথ্যে পরিণত হয়।'] },
  { q: ['Which device is essential for virtual reality?', 'ভার্চুয়াল রিয়েলিটির জন্য কোন যন্ত্রটি অপরিহার্য?'], o: [['Scanner', 'স্ক্যানার'], ['Head-mounted display', 'হেড মাউন্টেড ডিসপ্লে'], ['Plotter', 'প্লটার'], ['Router', 'রাউটার']], a: 1, why: ['The HMD shows a picture to each eye.', 'HMD প্রতিটি চোখে ছবি দেখায়।'] },
  { q: ['Who coined the term "artificial intelligence"?', '"কৃত্রিম বুদ্ধিমত্তা" শব্দটি কে প্রথম ব্যবহার করেন?'], o: [['John McCarthy', 'জন ম্যাকার্থি'], ['Charles Babbage', 'চার্লস ব্যাবেজ'], ['Richard Feynman', 'রিচার্ড ফাইনম্যান'], ['Karel Čapek', 'কারেল চাপেক']], a: 0, why: ['At the Dartmouth conference, 1956.', '১৯৫৬ সালে ডার্টমাউথ সম্মেলনে।'] },
  { q: ['ChatGPT is an example of…', 'ChatGPT কিসের উদাহরণ?'], o: [['Robotics', 'রোবটিক্স'], ['A large language model', 'বৃহৎ ভাষা মডেল'], ['Biometrics', 'বায়োমেট্রিক্স'], ['Cryosurgery', 'ক্রায়োসার্জারি']], a: 1, why: ['It predicts text after training on huge amounts of writing.', 'বিপুল লেখা থেকে প্রশিক্ষিত হয়ে এটি লেখা অনুমান করে।'] },
  { q: ['The part of a robot that makes it move is the…', 'রোবটের যে অংশ তাকে নড়াচড়া করায়…'], o: [['Sensor', 'সেন্সর'], ['Controller', 'কন্ট্রোলার'], ['Actuator', 'অ্যাকচুয়েটর'], ['Antenna', 'অ্যান্টেনা']], a: 2, why: ['Actuators (motors) are the muscles.', 'অ্যাকচুয়েটর (মোটর) হলো পেশি।'] },
  { q: ['Which is a behavioural biometric?', 'কোনটি আচরণগত বায়োমেট্রিক?'], o: [['Fingerprint', 'আঙুলের ছাপ'], ['Iris', 'আইরিশ'], ['Signature', 'স্বাক্ষর'], ['DNA', 'ডিএনএ']], a: 2, why: ['How you sign is a behaviour.', 'তুমি কীভাবে স্বাক্ষর করো তা আচরণ।'] },
  { q: ['Gas commonly used in cryosurgery:', 'ক্রায়োসার্জারিতে সাধারণত ব্যবহৃত হয়:'], o: [['Oxygen', 'অক্সিজেন'], ['Liquid nitrogen', 'তরল নাইট্রোজেন'], ['Carbon dioxide', 'কার্বন ডাই-অক্সাইড'], ['Hydrogen', 'হাইড্রোজেন']], a: 1, why: ['Liquid nitrogen (or argon) freezes the cells.', 'তরল নাইট্রোজেন (বা আর্গন) কোষ জমিয়ে দেয়।'] },
  { q: ['1 nanometre equals…', '১ ন্যানোমিটার সমান…'], o: [['10⁻⁶ m', '১০⁻⁶ মি'], ['10⁻⁹ m', '১০⁻⁹ মি'], ['10⁻³ m', '১০⁻³ মি'], ['10⁻¹² m', '১০⁻¹² মি']], a: 1, why: ['Nano = one billionth.', 'ন্যানো = শতকোটি ভাগের এক ভাগ।'] },
  { q: ['Who first described the idea of nanotechnology (1959)?', 'কে প্রথম ন্যানোপ্রযুক্তির ধারণা দেন (১৯৫৯)?'], o: [['Richard Feynman', 'রিচার্ড ফাইনম্যান'], ['Albert Einstein', 'আলবার্ট আইনস্টাইন'], ['Norio Taniguchi', 'নোরিও তানিগুচি'], ['John von Neumann', 'জন ভন নিউম্যান']], a: 0, why: ['"There\'s plenty of room at the bottom". Taniguchi coined the word later, in 1974.', '"There\'s plenty of room at the bottom"। তানিগুচি পরে, ১৯৭৪ সালে শব্দটি দেন।'] },
  { q: ['Bangabandhu Satellite-1 was launched in…', 'বঙ্গবন্ধু স্যাটেলাইট-১ উৎক্ষেপণ করা হয়…'], o: [['2016', '২০১৬'], ['2017', '২০১৭'], ['2018', '২০১৮'], ['2020', '২০২০']], a: 2, why: ['12 May 2018.', '১২ মে ২০১৮।'] },
  { q: ['A geostationary satellite completes one orbit in…', 'ভূস্থির স্যাটেলাইট এক পাক ঘোরে…'], o: [['90 minutes', '৯০ মিনিটে'], ['12 hours', '১২ ঘণ্টায়'], ['24 hours', '২৪ ঘণ্টায়'], ['30 days', '৩০ দিনে']], a: 2, why: ['Same as Earth\'s rotation, so it looks fixed.', 'পৃথিবীর ঘূর্ণনের সমান, তাই স্থির মনে হয়।'] },
  { q: ['Using computers to analyse DNA sequences is…', 'কম্পিউটার দিয়ে DNA সিকোয়েন্স বিশ্লেষণকে বলে…'], o: [['Bioinformatics', 'বায়োইনফরমেটিক্স'], ['Biometrics', 'বায়োমেট্রিক্স'], ['Nanotechnology', 'ন্যানোপ্রযুক্তি'], ['Robotics', 'রোবটিক্স']], a: 0, why: ['Biology + informatics.', 'জীববিজ্ঞান + ইনফরমেটিক্স।'] },
  { q: ['DNA made by joining genes from different sources is called…', 'ভিন্ন উৎসের জিন জুড়ে তৈরি DNA কে বলে…'], o: [['Recombinant DNA', 'রিকম্বিন্যান্ট DNA'], ['Plasmid', 'প্লাজমিড'], ['Enzyme', 'এনজাইম'], ['Clone', 'ক্লোন']], a: 0, why: ['Used to make insulin in bacteria.', 'ব্যাকটেরিয়ায় ইনসুলিন তৈরিতে ব্যবহৃত হয়।'] },
  { q: ['A fake SMS asking for your bKash PIN is…', 'বিকাশ পিন চাওয়া ভুয়া SMS হলো…'], o: [['Spam only', 'শুধু স্প্যাম'], ['Phishing', 'ফিশিং'], ['Piracy', 'পাইরেসি'], ['Hacking', 'হ্যাকিং']], a: 1, why: ['It tricks you into giving secret details.', 'প্রতারণা করে গোপন তথ্য নিতে চায়।'] },
  { q: ['Copying software without permission is…', 'অনুমতি ছাড়া সফটওয়্যার কপি করা হলো…'], o: [['Plagiarism', 'প্লেজিয়ারিজম'], ['Software piracy', 'সফটওয়্যার পাইরেসি'], ['Spam', 'স্প্যাম'], ['Phishing', 'ফিশিং']], a: 1, why: ['It breaks copyright law.', 'এটি কপিরাইট আইন ভঙ্গ করে।'] },
  { q: ['Which is NOT one of the 3 Vs of big data?', 'কোনটি বিগ ডেটার ৩টি V এর একটি নয়?'], o: [['Volume', 'Volume'], ['Velocity', 'Velocity'], ['Variety', 'Variety'], ['Visibility', 'Visibility']], a: 3, why: ['The three are Volume, Velocity, Variety.', 'তিনটি হলো Volume, Velocity, Variety।'] },
  { q: ['The word "robot" comes from a play by…', '"রোবট" শব্দটি এসেছে কার নাটক থেকে?'], o: [['Isaac Asimov', 'আইজ্যাক আসিমভ'], ['Karel Čapek', 'কারেল চাপেক'], ['H. G. Wells', 'এইচ জি ওয়েলস'], ['Jules Verne', 'জুল ভার্ন']], a: 1, why: ['R.U.R., 1920.', 'R.U.R., ১৯২০।'] },
  { q: ['Getting a doctor\'s advice by video call from a village is…', 'গ্রাম থেকে ভিডিও কলে ডাক্তারের পরামর্শ নেওয়া হলো…'], o: [['Telemedicine', 'টেলিমেডিসিন'], ['E-commerce', 'ই-কমার্স'], ['Cryosurgery', 'ক্রায়োসার্জারি'], ['Outsourcing', 'আউটসোর্সিং']], a: 0, why: ['Medicine at a distance.', 'দূর থেকে চিকিৎসা।'] },
  { q: ['Bt brinjal is a product of…', 'বিটি বেগুন কিসের ফসল?'], o: [['Nanotechnology', 'ন্যানোপ্রযুক্তি'], ['Genetic engineering', 'জেনেটিক ইঞ্জিনিয়ারিং'], ['Robotics', 'রোবটিক্স'], ['Bioinformatics', 'বায়োইনফরমেটিক্স']], a: 1, why: ['A gene was added so it resists insects.', 'পোকা প্রতিরোধে একটি জিন যুক্ত করা হয়েছে।'] }
]

export default function Practice() {
  const t = useT()
  return (
    <>
      <p className="lede">{t(`${BANK.length} exam-style questions from the whole chapter, in random order. Every answer comes with a reason.`, `পুরো অধ্যায় থেকে ${bd(BANK.length)}টি পরীক্ষার মতো প্রশ্ন, এলোমেলো ক্রমে। প্রতিটি উত্তরের সাথে ব্যাখ্যা আছে।`)}</p>
      <McqQuiz bank={BANK} id="ict" />
    </>
  )
}
