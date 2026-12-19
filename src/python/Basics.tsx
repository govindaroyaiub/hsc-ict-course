import { T, useT } from '../lib/i18n'
import { Flips, SortGame } from '../ict/kit'
import { outHas, outIs, PyLab } from './PyLab'

export default function Basics() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Python</b> is a high-level, interpreted language: you write lines that look almost like English, and the Python <b>interpreter</b> runs them one by one. Facebook's Instagram, YouTube and many Bangladeshi start-ups use it. Every box on this page runs real Python inside your browser.</p>}
         bn={<p className="lede"><b>পাইথন</b> একটি উচ্চস্তরের, ইন্টারপ্রেটেড ভাষা: প্রায় ইংরেজির মতো লাইন লেখো, আর পাইথন <b>ইন্টারপ্রেটার</b> সেগুলো একে একে চালায়। ইনস্টাগ্রাম, ইউটিউব ও বাংলাদেশের অনেক স্টার্ট-আপ এটি ব্যবহার করে। এই পেজের প্রতিটি বক্সে তোমার ব্রাউজারের ভেতরেই আসল পাইথন চলে।</p>} />

      <h2>{t('Where Python code is written', 'পাইথন কোড কোথায় লেখা হয়')}</h2>
      <T en={<p>To program on your own computer you need the <b>Python interpreter</b> (free from python.org; tick “Add Python to PATH” while installing on Windows) and a <b>code editor or IDE</b> (Integrated Development Environment) that colours the code, finds mistakes and runs it with one click.</p>}
         bn={<p>নিজের কম্পিউটারে প্রোগ্রাম লিখতে লাগে <b>পাইথন ইন্টারপ্রেটার</b> (python.org থেকে বিনামূল্যে; উইন্ডোজে ইনস্টলের সময় “Add Python to PATH” টিক দাও) এবং একটি <b>কোড এডিটর বা IDE</b> (Integrated Development Environment), যা কোড রঙিন করে দেখায়, ভুল ধরে ও এক ক্লিকে চালায়।</p>} />
      <Flips items={[
        { icon: '🐍', t: ['IDLE', 'IDLE'], d: ['Comes with Python. Simple: good for the first day.', 'পাইথনের সাথেই আসে। সহজ: প্রথম দিনের জন্য ভালো।'] },
        { icon: '🟦', t: ['VS Code', 'VS Code'], d: ['Free editor from Microsoft; add the Python extension. Used by most professionals.', 'মাইক্রোসফটের বিনামূল্যের এডিটর; Python এক্সটেনশন যোগ করতে হয়। বেশিরভাগ পেশাদার এটি ব্যবহার করেন।'] },
        { icon: '🧠', t: ['PyCharm', 'PyCharm'], d: ['A full IDE made only for Python.', 'শুধু পাইথনের জন্য তৈরি পূর্ণাঙ্গ IDE।'] },
        { icon: '📓', t: ['Jupyter / Google Colab', 'Jupyter / Google Colab'], d: ['Runs code in small cells in the browser. Colab needs no installation: good on a weak PC.', 'ব্রাউজারে ছোট ছোট সেলে কোড চালায়। Colab এ কিছু ইনস্টল লাগে না: দুর্বল পিসিতেও চলে।'] },
        { icon: '📱', t: ['On a phone', 'ফোনে'], d: ['Apps like Pydroid 3 run Python on Android.', 'Pydroid 3 এর মতো অ্যাপ দিয়ে অ্যান্ড্রয়েডে পাইথন চালানো যায়।'] }
      ]} />

      <h2>{t('Your first program', 'তোমার প্রথম প্রোগ্রাম')}</h2>
      <T en={<p><code>print()</code> shows something on the screen. Text goes in quotes. A line starting with <code>#</code> is a <b>comment</b>: Python ignores it; it is a note for people.</p>}
         bn={<p><code>print()</code> স্ক্রিনে কিছু দেখায়। টেক্সট উদ্ধৃতিচিহ্নের ভেতরে লিখতে হয়। <code>#</code> দিয়ে শুরু লাইন হলো <b>কমেন্ট</b>: পাইথন এটি উপেক্ষা করে; এটি মানুষের জন্য নোট।</p>} />
      <PyLab id="hello" height={130} starter={'# my first program\nprint("Hello, Bangladesh!")\nprint("HSC", 2026)'} tasks={[
        outHas('Run the program as it is.', 'প্রোগ্রামটি যেমন আছে তেমন চালাও।', ['Hello, Bangladesh!']),
        { en: 'Add a third print line with your college name.', bn: 'তোমার কলেজের নাম দিয়ে তৃতীয় একটি print লাইন যোগ করো।', ok: (r, c) => !r.error && (c.match(/print\(/g) || []).length >= 3 && r.prog.trim().split('\n').length >= 3 }
      ]} />

      <h2>{t('Variables: named boxes', 'ভেরিয়েবল: নাম দেওয়া বাক্স')}</h2>
      <T en={<p>A <b>variable</b> is a name for a value kept in memory: <code>price = 120</code> puts 120 in a box called <code>price</code>. Rules for names: letters, digits and <code>_</code> only; cannot start with a digit; no spaces; not a keyword like <code>if</code> or <code>for</code>. <code>Price</code> and <code>price</code> are different.</p>}
         bn={<p><b>ভেরিয়েবল</b> হলো মেমোরিতে রাখা কোনো মানের নাম: <code>price = 120</code> লিখলে <code>price</code> নামের বাক্সে ১২০ রাখা হয়। নামের নিয়ম: শুধু অক্ষর, অঙ্ক ও <code>_</code>; অঙ্ক দিয়ে শুরু নয়; স্পেস নয়; <code>if</code> বা <code>for</code> এর মতো কিওয়ার্ড নয়। <code>Price</code> ও <code>price</code> আলাদা।</p>} />
      <SortGame bins={[['Valid name', 'সঠিক নাম'], ['Invalid', 'ভুল নাম']]} items={[
        { t: ['total_marks', 'total_marks'], bin: 0, why: ['Letters and underscore.', 'অক্ষর ও আন্ডারস্কোর।'] },
        { t: ['2nd_roll', '2nd_roll'], bin: 1, why: ['Starts with a digit.', 'অঙ্ক দিয়ে শুরু।'] },
        { t: ['bkash balance', 'bkash balance'], bin: 1, why: ['Has a space.', 'স্পেস আছে।'] },
        { t: ['gpa5', 'gpa5'], bin: 0, why: ['A digit is fine after the first letter.', 'প্রথম অক্ষরের পরে অঙ্ক চলে।'] },
        { t: ['for', 'for'], bin: 1, why: ['A keyword.', 'এটি কিওয়ার্ড।'] },
        { t: ['_count', '_count'], bin: 0, why: ['May start with _.', '_ দিয়ে শুরু করা যায়।'] },
        { t: ['price-tk', 'price-tk'], bin: 1, why: ['A minus sign is not allowed.', 'মাইনাস চিহ্ন চলবে না।'] }
      ]} />

      <h2>{t('Data types', 'ডেটা টাইপ')}</h2>
      <T en={<p>Every value has a <b>type</b>. <code>type(x)</code> tells you which.</p>}
         bn={<p>প্রতিটি মানের একটি <b>টাইপ</b> আছে। <code>type(x)</code> দিয়ে জানা যায় কোনটি।</p>} />
      <table className="t left">
        <thead><tr><th>{t('Type', 'টাইপ')}</th><th>{t('What', 'কী')}</th><th>{t('Real-life example', 'বাস্তব উদাহরণ')}</th></tr></thead>
        <tbody>
          <tr><td className="m">int</td><td>{t('whole number', 'পূর্ণসংখ্যা')}</td><td className="m">roll = 110104</td></tr>
          <tr><td className="m">float</td><td>{t('number with a decimal point', 'দশমিক সংখ্যা')}</td><td className="m">gpa = 4.83</td></tr>
          <tr><td className="m">str</td><td>{t('text, in quotes', 'টেক্সট, উদ্ধৃতিচিহ্নে')}</td><td className="m">name = "Nusrat"</td></tr>
          <tr><td className="m">bool</td><td>{t('True or False', 'True অথবা False')}</td><td className="m">passed = True</td></tr>
        </tbody>
      </table>
      <PyLab id="types" height={170} starter={'roll = 110104\ngpa = 4.67\nname = "Sadia Islam"\npassed = gpa >= 1\n\nprint(name, "roll", roll, "GPA", gpa)\nprint(type(roll), type(gpa), type(name), type(passed))'} tasks={[
        outHas('Run it and read the four types.', 'চালাও এবং চারটি টাইপ পড়ো।', ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"]),
        outHas("Change gpa to 0.0 (a fail). What does passed become?", 'gpa কে 0.0 (ফেল) করো। passed কী হয়?', ['False'])
      ]} />

      <h2>{t('Input and output: a shop bill', 'ইনপুট ও আউটপুট: দোকানের বিল')}</h2>
      <T en={<p><code>input()</code> waits for the user to type something and always gives back <b>text</b>. To do arithmetic, convert it: <code>int()</code> for whole numbers, <code>float()</code> for decimals. Here the Input box plays the user: one value per line.</p>}
         bn={<p><code>input()</code> ব্যবহারকারীর লেখার জন্য অপেক্ষা করে এবং সবসময় <b>টেক্সট</b> ফেরত দেয়। হিসাব করতে হলে রূপান্তর করতে হয়: পূর্ণসংখ্যার জন্য <code>int()</code>, দশমিকের জন্য <code>float()</code>। এখানে Input বক্সটি ব্যবহারকারীর কাজ করে: প্রতি লাইনে একটি মান।</p>} />
      <PyLab id="bill" height={190} stdin={'Miniket rice\n780\n2'} starter={'item = input("Item: ")\nprice = int(input("Price per kg: "))\nqty = int(input("How many kg: "))\n\ntotal = price * qty\nprint("Total for", item, "=", total, "Tk")'} tasks={[
        outHas('Run it: 2 kg of rice at 780 Tk.', 'চালাও: ৭৮০ টাকা কেজি দরে ২ কেজি চাল।', ['1560']),
        outHas('Change the input to 5 kg of onion at 120 Tk.', 'ইনপুট বদলে ১২০ টাকা কেজি দরে ৫ কেজি পেঁয়াজ দাও।', ['600']),
        { en: 'Remove int() around the price input and run it: read the TypeError. (Then put int() back.)', bn: 'price এর input থেকে int() সরিয়ে চালাও: TypeError টি পড়ো। (তারপর int() আবার বসাও।)', ok: r => !!r.error?.includes('TypeError') }
      ]} />

      <h2>{t('Your turn: GPA to percentage', 'এবার তুমি: GPA থেকে শতাংশ')}</h2>
      <T en={<p>Write a program that reads a name and two marks (Bangla and English), then prints the average. For input <code>Rahim</code>, <code>80</code>, <code>90</code> it should print exactly <code>Rahim average 85.0</code>.</p>}
         bn={<p>একটি প্রোগ্রাম লেখো যা একটি নাম ও দুটি নম্বর (বাংলা ও ইংরেজি) পড়ে গড় প্রিন্ট করে। ইনপুট <code>Rahim</code>, <code>80</code>, <code>90</code> হলে ঠিক এটি প্রিন্ট করবে: <code>Rahim average 85.0</code>।</p>} />
      <PyLab id="avg" height={170} stdin={'Rahim\n80\n90'} starter={'name = input()\n# read two marks here\n\n# print the average\n'} tasks={[
        outIs('Prints “Rahim average 85.0”.', '“Rahim average 85.0” প্রিন্ট করে।', 'Rahim average 85.0')
      ]} />
    </>
  )
}
