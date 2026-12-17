import { T, useT } from '../lib/i18n'
import { Flips, Scenarios, SortGame } from './kit'

export default function Ethics() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Ethics</b> are the rules of right and wrong. <b>ICT ethics</b> are the moral rules for using computers, the internet and information: respect privacy, do not steal software or content, do not harm others, tell the truth online.</p>}
         bn={<p className="lede">ভালো-মন্দ বিচারের নীতিকে <b>নৈতিকতা</b> বলে। কম্পিউটার, ইন্টারনেট ও তথ্য ব্যবহারের নৈতিক নিয়মই <b>ICT নৈতিকতা</b>: গোপনীয়তাকে সম্মান করা, সফটওয়্যার বা কনটেন্ট চুরি না করা, অন্যের ক্ষতি না করা, অনলাইনে সত্য বলা।</p>} />
      <h2>{t('What would you do?', 'তুমি কী করতে?')}</h2>
      <Scenarios items={[
        { q: ['Your friend left Facebook logged in on your phone.', 'তোমার বন্ধু তোমার ফোনে ফেসবুক লগইন অবস্থায় রেখে গেছে।'], opts: [
          { t: ['Read the messages, just for fun', 'মজা করে মেসেজগুলো পড়ি'], good: false, fb: ['That invades privacy. Reading someone\'s messages without permission is unethical and can be a crime.', 'এটি গোপনীয়তা লঙ্ঘন। অনুমতি ছাড়া অন্যের মেসেজ পড়া অনৈতিক এবং অপরাধও হতে পারে।'] },
          { t: ['Log out and tell them', 'লগআউট করে বন্ধুকে জানাই'], good: true, fb: ['Right. You protected their privacy.', 'ঠিক। তুমি বন্ধুর গোপনীয়তা রক্ষা করেছ।'] },
          { t: ['Post something funny as them', 'তার নামে মজার কিছু পোস্ট করি'], good: false, fb: ['Pretending to be someone else is identity misuse.', 'অন্যের পরিচয়ে পোস্ট করা পরিচয়ের অপব্যবহার।'] }] },
        { q: ['You get an SMS: "You won 50,000 Tk in bKash! Send your PIN to claim."', 'একটি SMS এসেছে: "আপনি বিকাশে ৫০,০০০ টাকা জিতেছেন! দাবি করতে আপনার পিন পাঠান।"'], opts: [
          { t: ['Send the PIN quickly', 'দ্রুত পিন পাঠিয়ে দিই'], good: false, fb: ['This is phishing. No real company ever asks for your PIN. You would lose your money.', 'এটি ফিশিং। কোনো আসল প্রতিষ্ঠান কখনো পিন চায় না। তোমার টাকা হারিয়ে যেত।'] },
          { t: ['Ignore it, never share the PIN, warn family', 'উপেক্ষা করি, কখনো পিন দিই না, পরিবারকে সতর্ক করি'], good: true, fb: ['Correct. Keep PINs and OTPs secret, always.', 'সঠিক। পিন ও OTP সবসময় গোপন রাখো।'] }] },
        { q: ['You need Photoshop for a project. A site offers a cracked copy.', 'প্রজেক্টের জন্য ফটোশপ দরকার। একটি সাইটে ক্র্যাক কপি পাওয়া যাচ্ছে।'], opts: [
          { t: ['Download the crack', 'ক্র্যাক ডাউনলোড করি'], good: false, fb: ['That is software piracy: it breaks copyright law and cracks often carry viruses.', 'এটি সফটওয়্যার পাইরেসি: কপিরাইট আইন ভঙ্গ, আর ক্র্যাকে প্রায়ই ভাইরাস থাকে।'] },
          { t: ['Use a free alternative such as GIMP or Photopea', 'GIMP বা Photopea এর মতো ফ্রি বিকল্প ব্যবহার করি'], good: true, fb: ['Good choice. Free and open-source software is legal to use.', 'ভালো সিদ্ধান্ত। ফ্রি ও ওপেন সোর্স সফটওয়্যার বৈধভাবে ব্যবহার করা যায়।'] }] },
        { q: ['A classmate is being mocked in a group chat with an edited photo.', 'গ্রুপ চ্যাটে একজন সহপাঠীকে এডিট করা ছবি দিয়ে উপহাস করা হচ্ছে।'], opts: [
          { t: ['Laugh and forward it', 'হাসি এবং ফরোয়ার্ড করি'], good: false, fb: ['Forwarding spreads cyberbullying and hurts a real person.', 'ফরোয়ার্ড করলে সাইবার বুলিং ছড়ায়, একজন মানুষ কষ্ট পায়।'] },
          { t: ['Don\'t share it, support the classmate, report it', 'শেয়ার করি না, সহপাঠীর পাশে দাঁড়াই, রিপোর্ট করি'], good: true, fb: ['Right. Report it to the platform, a teacher or a parent.', 'ঠিক। প্ল্যাটফর্ম, শিক্ষক বা অভিভাবককে জানাও।'] },
          { t: ['Stay silent', 'চুপ থাকি'], good: false, fb: ['Silence lets it continue. Reporting helps.', 'চুপ থাকলে এটি চলতেই থাকে। রিপোর্ট করলে সাহায্য হয়।'] }] },
        { q: ['You copy a paragraph from a website into your assignment.', 'তুমি একটি ওয়েবসাইট থেকে একটি অনুচ্ছেদ কপি করে অ্যাসাইনমেন্টে দিয়েছ।'], opts: [
          { t: ['Submit it as my own', 'নিজের লেখা বলে জমা দিই'], good: false, fb: ['That is plagiarism: presenting someone else\'s work as yours.', 'এটি প্লেজিয়ারিজম: অন্যের লেখা নিজের বলে চালানো।'] },
          { t: ['Rewrite in my words and cite the source', 'নিজের ভাষায় লিখি এবং উৎস উল্লেখ করি'], good: true, fb: ['Correct. Always credit the original author.', 'সঠিক। সবসময় মূল লেখকের কৃতিত্ব দাও।'] }] }
      ]} />
      <h2>{t('Cyber crime', 'সাইবার অপরাধ')}</h2>
      <Flips items={[
        { icon: '🎣', t: ['Phishing', 'ফিশিং'], d: ['Fake messages or sites trick people into giving passwords, PINs or card numbers.', 'ভুয়া মেসেজ বা সাইট দিয়ে প্রতারণা করে পাসওয়ার্ড, পিন বা কার্ড নম্বর নেওয়া।'] },
        { icon: '🕳️', t: ['Hacking', 'হ্যাকিং'], d: ['Breaking into a computer or account without permission.', 'অনুমতি ছাড়া কম্পিউটার বা অ্যাকাউন্টে প্রবেশ।'] },
        { icon: '🦠', t: ['Virus & malware', 'ভাইরাস ও ম্যালওয়্যার'], d: ['Harmful programs that damage files or steal data. Ransomware locks files and demands money.', 'ক্ষতিকর প্রোগ্রাম যা ফাইল নষ্ট করে বা তথ্য চুরি করে। র‍্যানসমওয়্যার ফাইল আটকে টাকা দাবি করে।'] },
        { icon: '📧', t: ['Spam', 'স্প্যাম'], d: ['Unwanted bulk messages and email, often ads or scams.', 'অপ্রত্যাশিত গণ-বার্তা বা ইমেইল, প্রায়ই বিজ্ঞাপন বা প্রতারণা।'] },
        { icon: '🏴‍☠️', t: ['Software piracy', 'সফটওয়্যার পাইরেসি'], d: ['Copying or using software, films or music without paying or permission.', 'বিনা অনুমতিতে বা মূল্য না দিয়ে সফটওয়্যার, সিনেমা বা গান কপি ও ব্যবহার।'] },
        { icon: '😠', t: ['Cyberbullying', 'সাইবার বুলিং'], d: ['Harassing, threatening or shaming someone online.', 'অনলাইনে কাউকে হয়রানি, হুমকি বা অপমান করা।'] },
        { icon: '🎭', t: ['Identity theft', 'পরিচয় চুরি'], d: ['Using someone\'s personal details to pretend to be them.', 'অন্যের ব্যক্তিগত তথ্য ব্যবহার করে তার পরিচয়ে কাজ করা।'] },
        { icon: '⚖️', t: ['The law', 'আইন'], d: ['Bangladesh punishes cyber crime under the ICT Act 2006 and the Cyber Security Act 2023. Report to the police or the national 999 helpline.', 'বাংলাদেশে তথ্য ও যোগাযোগ প্রযুক্তি আইন ২০০৬ এবং সাইবার নিরাপত্তা আইন ২০২৩ অনুযায়ী সাইবার অপরাধের শাস্তি হয়। পুলিশ বা জাতীয় হেল্পলাইন ৯৯৯ এ জানাও।'] }
      ]} />
      <h2>{t('Impact of ICT on society', 'সমাজে ICT এর প্রভাব')}</h2>
      <SortGame bins={[['Positive', 'ইতিবাচক'], ['Negative', 'নেতিবাচক']]} items={[
        { t: ['Freelancers earn foreign currency from home', 'ফ্রিল্যান্সাররা ঘরে বসে বৈদেশিক মুদ্রা আয় করেন'], bin: 0, why: ['New jobs and income.', 'নতুন কর্মসংস্থান ও আয়।'] },
        { t: ['Fake news spreads quickly on social media', 'সামাজিক মাধ্যমে ভুয়া খবর দ্রুত ছড়ায়'], bin: 1, why: ['Misinformation creates confusion and conflict.', 'ভুল তথ্য বিভ্রান্তি ও সংঘাত তৈরি করে।'] },
        { t: ['Farmers check crop prices and weather on mobile', 'কৃষকরা মোবাইলে ফসলের দাম ও আবহাওয়া জানেন'], bin: 0, why: ['Better decisions.', 'ভালো সিদ্ধান্ত।'] },
        { t: ['Teenagers addicted to games and phones', 'কিশোর-কিশোরীরা গেম ও ফোনে আসক্ত'], bin: 1, why: ['Harms health and studies.', 'স্বাস্থ্য ও পড়াশোনার ক্ষতি।'] },
        { t: ['Bills and fees paid online, no queues', 'লাইন ছাড়াই অনলাইনে বিল ও ফি পরিশোধ'], bin: 0, why: ['Saves time and money.', 'সময় ও টাকা বাঁচে।'] },
        { t: ['Old phones and computers pile up as e-waste', 'পুরোনো ফোন ও কম্পিউটার ই-বর্জ্য হিসেবে জমে'], bin: 1, why: ['Toxic metals pollute soil and water.', 'বিষাক্ত ধাতু মাটি ও পানি দূষিত করে।'] },
        { t: ['Some manual jobs are replaced by machines', 'কিছু হাতে-কলমে কাজ যন্ত্র দখল করে'], bin: 1, why: ['Unemployment for unskilled workers.', 'অদক্ষ শ্রমিকদের বেকারত্ব।'] },
        { t: ['Telemedicine reaches remote villages', 'টেলিমেডিসিন দুর্গম গ্রামে পৌঁছায়'], bin: 0, why: ['Health care for everyone.', 'সবার জন্য স্বাস্থ্যসেবা।'] },
        { t: ['Personal data leaks and privacy loss', 'ব্যক্তিগত তথ্য ফাঁস ও গোপনীয়তা হারানো'], bin: 1, why: ['Data can be misused.', 'তথ্যের অপব্যবহার হতে পারে।'] }
      ]} />
      <T en={<>
        <h2>ICT and the economy</h2>
        <p>ICT creates whole new industries: software and IT-enabled services (call centres, data entry, design), e-commerce, mobile financial services and freelancing. Bangladesh exports software and IT services, and is one of the largest suppliers of online freelance work in the world. Digital services like union digital centres bring government services to villages.</p>
      </>} bn={<>
        <h2>অর্থনীতিতে ICT</h2>
        <p>ICT সম্পূর্ণ নতুন শিল্প তৈরি করে: সফটওয়্যার ও আইটি-নির্ভর সেবা (কল সেন্টার, ডেটা এন্ট্রি, ডিজাইন), ই-কমার্স, মোবাইল আর্থিক সেবা ও ফ্রিল্যান্সিং। বাংলাদেশ সফটওয়্যার ও আইটি সেবা রপ্তানি করে, এবং অনলাইন ফ্রিল্যান্স কাজের বিশ্বের অন্যতম বড় সরবরাহকারী। ইউনিয়ন ডিজিটাল সেন্টারের মতো সেবা সরকারি সেবা গ্রামে পৌঁছে দেয়।</p>
      </>} />
    </>
  )
}
