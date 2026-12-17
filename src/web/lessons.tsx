import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { CodeLab, type Task } from './CodeLab'
import { ASSETS } from './assets'

type Tag = [string, string, string]
function Tags({ items }: { items: Tag[] }) {
  const t = useT()
  return <div className="tags">{items.map(([c, en, bn]) => <div key={c}><code>{c}</code><span>{t(en, bn)}</span></div>)}</div>
}
const q = (d: Document, s: string) => d.querySelector(s)
const qa = (d: Document, s: string) => [...d.querySelectorAll(s)]
const txt = (d: Document, s: string) => (q(d, s)?.textContent ?? '').trim()

// ---------------------------------------------------------------- structure
const S_START = `<!DOCTYPE html>
<html>
<head>
  <title>My first page</title>
</head>
<body>
  <h1>Hello, world!</h1>
  <p>This is my first web page.</p>
</body>
</html>`

export function Structure() {
  const tasks: Task[] = [
    { en: 'Change the <title> to your own name', bn: '<title> এ নিজের নাম লেখো', ok: d => !!d.title.trim() && d.title.trim() !== 'My first page' },
    { en: 'Change the <h1> text', bn: '<h1> এর লেখা বদলাও', ok: d => !!txt(d, 'h1') && txt(d, 'h1') !== 'Hello, world!' },
    { en: 'Add a second paragraph <p>', bn: 'আরেকটি প্যারাগ্রাফ <p> যোগ করো', ok: d => qa(d, 'body p').length >= 2 },
    { en: 'Add a <header> and a <footer> to the body', bn: 'body তে একটি <header> ও একটি <footer> যোগ করো', ok: d => !!q(d, 'header') && !!q(d, 'footer') }
  ]
  return (
    <>
      <T en={<>
        <p className="lede">HTML (HyperText Markup Language) describes the structure of a web page. Tim Berners-Lee created it in 1991. A browser reads the HTML and draws the page.</p>
        <h2>Tags, elements and attributes</h2>
        <p>A <b>tag</b> is a keyword in angle brackets: <code>&lt;p&gt;</code>. Most come in pairs, an opening and a closing tag (<b>container tags</b>). A few stand alone (<b>empty tags</b>): <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;img&gt;</code>. An <b>element</b> is the tags plus what is between them. An <b>attribute</b> adds information inside the opening tag: <code>&lt;img src="flag.png" width="200"&gt;</code>.</p>
      </>} bn={<>
        <p className="lede">HTML (HyperText Markup Language) দিয়ে ওয়েব পেজের গঠন বর্ণনা করা হয়। টিম বার্নার্স-লি ১৯৯১ সালে এটি তৈরি করেন। ব্রাউজার HTML পড়ে পেজটি দেখায়।</p>
        <h2>ট্যাগ, এলিমেন্ট ও অ্যাট্রিবিউট</h2>
        <p>কৌণিক বন্ধনীর মধ্যে লেখা কি-ওয়ার্ডকে <b>ট্যাগ</b> বলে: <code>&lt;p&gt;</code>। বেশিরভাগ ট্যাগ জোড়ায় থাকে, শুরু ও শেষ ট্যাগ (<b>কন্টেইনার ট্যাগ</b>)। কিছু ট্যাগ একা থাকে (<b>এম্পটি ট্যাগ</b>): <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;img&gt;</code>। শুরু ও শেষ ট্যাগসহ ভেতরের অংশকে <b>এলিমেন্ট</b> বলে। শুরুর ট্যাগের ভেতরে অতিরিক্ত তথ্যকে <b>অ্যাট্রিবিউট</b> বলে: <code>&lt;img src="flag.png" width="200"&gt;</code>।</p>
      </>} />
      <Tags items={[
        ['<!DOCTYPE html>', 'Tells the browser this is HTML5', 'ব্রাউজারকে জানায় এটি HTML5'],
        ['<html>', 'Root: wraps the whole page', 'রুট: পুরো পেজকে ধারণ করে'],
        ['<head>', 'Information about the page, not shown', 'পেজের তথ্য, দেখা যায় না'],
        ['<title>', 'Text on the browser tab', 'ব্রাউজারের ট্যাবে দেখানো লেখা'],
        ['<body>', 'Everything visible on the page', 'পেজে দৃশ্যমান সবকিছু'],
        ['<!-- -->', 'Comment, ignored by the browser', 'কমেন্ট, ব্রাউজার উপেক্ষা করে']
      ]} />
      <CodeLab id="structure" starter={S_START} tasks={tasks} />
      <T en={<>
        <h2>Page layout</h2>
        <p>Most pages share one layout: a <code>&lt;header&gt;</code> with the logo and title, a <code>&lt;nav&gt;</code> menu, the <code>&lt;main&gt;</code> content, sometimes an <code>&lt;aside&gt;</code> sidebar, and a <code>&lt;footer&gt;</code> with contact and copyright.</p>
      </>} bn={<>
        <h2>পেজ লেআউট</h2>
        <p>বেশিরভাগ পেজের লেআউট একই রকম: লোগো ও শিরোনামসহ <code>&lt;header&gt;</code>, মেনুর জন্য <code>&lt;nav&gt;</code>, মূল বিষয়বস্তুর <code>&lt;main&gt;</code>, কখনো পাশে <code>&lt;aside&gt;</code> সাইডবার, এবং যোগাযোগ ও কপিরাইটের জন্য <code>&lt;footer&gt;</code>।</p>
      </>} />
      <div className="layout-demo"><div className="h">header</div><div className="n">nav</div><div className="m">main</div><div className="a">aside</div><div className="f">footer</div></div>
      <T en={<>
        <h2>Advantages and disadvantages of HTML</h2>
        <div className="grid2">
          <div className="box"><h3>Advantages</h3><ul><li>Easy to learn, free, needs only a text editor</li><li>Works in every browser and on every device</li><li>Search engines can read it</li></ul></div>
          <div className="box"><h3>Disadvantages</h3><ul><li>Only makes static pages; needs other languages (JavaScript, PHP) for logic</li><li>Styling needs CSS</li><li>Long code for big sites</li></ul></div>
        </div>
      </>} bn={<>
        <h2>HTML এর সুবিধা ও অসুবিধা</h2>
        <div className="grid2">
          <div className="box"><h3>সুবিধা</h3><ul><li>শেখা সহজ, বিনামূল্যে, শুধু টেক্সট এডিটর লাগে</li><li>সব ব্রাউজার ও ডিভাইসে চলে</li><li>সার্চ ইঞ্জিন সহজে পড়তে পারে</li></ul></div>
          <div className="box"><h3>অসুবিধা</h3><ul><li>শুধু স্ট্যাটিক পেজ তৈরি হয়; লজিকের জন্য অন্য ভাষা (জাভাস্ক্রিপ্ট, PHP) লাগে</li><li>সাজানোর জন্য CSS লাগে</li><li>বড় সাইটে কোড অনেক লম্বা হয়</li></ul></div>
        </div>
      </>} />
    </>
  )
}

// ---------------------------------------------------------------- text
const TX_START = `<h1>Water</h1>
<h2>Formula</h2>
<p>The formula of water is H2O.</p>
<p>This is <b>bold</b>, this is <i>italic</i> and this is <u>underlined</u>.</p>
<p>First line<br>Second line</p>
<hr>
<p>Write the maths here: a2 + b2</p>`

export function Text() {
  const tasks: Task[] = [
    { en: 'Write H₂O with <sub>', bn: '<sub> দিয়ে H₂O লেখো', ok: d => qa(d, 'sub').some(s => s.textContent?.trim() === '2') },
    { en: 'Write a² + b² with <sup>', bn: '<sup> দিয়ে a² + b² লেখো', ok: d => qa(d, 'sup').length >= 2 },
    { en: 'Add an <h3> heading', bn: 'একটি <h3> হেডিং যোগ করো', ok: d => !!q(d, 'h3') },
    { en: 'Highlight a word with <mark>', bn: '<mark> দিয়ে একটি শব্দ হাইলাইট করো', ok: d => !!q(d, 'mark') },
    { en: 'Use <strong> and <em>', bn: '<strong> ও <em> ব্যবহার করো', ok: d => !!q(d, 'strong') && !!q(d, 'em') }
  ]
  return (
    <>
      <T en={<p className="lede">Headings run from &lt;h1&gt; (largest, most important) to &lt;h6&gt;. Text sits in paragraphs, and formatting tags change how parts of it look.</p>}
         bn={<p className="lede">হেডিং &lt;h1&gt; (সবচেয়ে বড়, সবচেয়ে গুরুত্বপূর্ণ) থেকে &lt;h6&gt; পর্যন্ত। লেখা থাকে প্যারাগ্রাফে, আর ফরম্যাটিং ট্যাগ লেখার অংশবিশেষের চেহারা বদলায়।</p>} />
      <Tags items={[
        ['<h1> … <h6>', 'Headings, 6 levels', 'হেডিং, ৬টি স্তর'], ['<p>', 'Paragraph', 'প্যারাগ্রাফ'], ['<br>', 'Line break (empty tag)', 'লাইন ব্রেক (এম্পটি ট্যাগ)'], ['<hr>', 'Horizontal line', 'আনুভূমিক রেখা'],
        ['<b> / <strong>', 'Bold / important', 'বোল্ড / গুরুত্বপূর্ণ'], ['<i> / <em>', 'Italic / emphasis', 'ইটালিক / জোর দেওয়া'], ['<u>', 'Underline', 'আন্ডারলাইন'], ['<sub>', 'Subscript: H₂O', 'সাবস্ক্রিপ্ট: H₂O'],
        ['<sup>', 'Superscript: x²', 'সুপারস্ক্রিপ্ট: x²'], ['<mark>', 'Highlight', 'হাইলাইট'], ['<small>', 'Smaller text', 'ছোট লেখা'], ['<del> / <ins>', 'Deleted / inserted text', 'মুছে ফেলা / যোগ করা লেখা'],
        ['<pre>', 'Keeps spaces and line breaks', 'স্পেস ও লাইন ব্রেক যেমন আছে রাখে'], ['<blockquote>', 'Quotation block', 'উদ্ধৃতি'], ['<center>', 'Centred (old, use CSS)', 'মাঝখানে (পুরনো, CSS ব্যবহার করো)'], ['<font>', 'Font colour/size/face (old, use CSS)', 'ফন্টের রং/আকার (পুরনো, CSS ব্যবহার করো)']
      ]} />
      <CodeLab id="text" starter={TX_START} tasks={tasks} />
      <T en={<div className="tip">The browser joins spaces and line breaks in your code into one space. Use &lt;br&gt; for a new line, or &lt;pre&gt; to keep the layout.</div>}
         bn={<div className="tip">কোডের একাধিক স্পেস ও লাইন ব্রেক ব্রাউজার একটি স্পেস হিসেবে দেখায়। নতুন লাইনের জন্য &lt;br&gt; ব্যবহার করো, অথবা হুবহু রাখতে &lt;pre&gt;।</div>} />
    </>
  )
}

// ---------------------------------------------------------------- lists
const L_START = `<h2>My favourite fruits</h2>
<ul>
  <li>Mango</li>
  <li>Jackfruit</li>
</ul>

<h2>Steps to make tea</h2>
<ol>
  <li>Boil water</li>
  <li>Add tea leaves</li>
  <li>Add milk and sugar</li>
</ol>`

export function Lists() {
  const tasks: Task[] = [
    { en: 'Add a third fruit to the unordered list', bn: 'আনঅর্ডার্ড লিস্টে তৃতীয় একটি ফল যোগ করো', ok: d => (q(d, 'ul')?.querySelectorAll(':scope > li').length ?? 0) >= 3 },
    { en: 'Make the ordered list use capital letters: type="A"', bn: 'অর্ডার্ড লিস্টে বড় হাতের অক্ষর দাও: type="A"', ok: d => q(d, 'ol')?.getAttribute('type') === 'A' },
    { en: 'Make the bullets squares: type="square"', bn: 'বুলেটকে বর্গাকার করো: type="square"', ok: d => q(d, 'ul')?.getAttribute('type') === 'square' },
    { en: 'Put a list inside a list item (nested list)', bn: 'একটি লিস্ট আইটেমের ভেতরে আরেকটি লিস্ট দাও (নেস্টেড লিস্ট)', ok: d => !!q(d, 'li ul, li ol') },
    { en: 'Add a description list with <dl>, <dt>, <dd>', bn: '<dl>, <dt>, <dd> দিয়ে একটি ডেসক্রিপশন লিস্ট যোগ করো', ok: d => !!q(d, 'dl dt') && !!q(d, 'dl dd') }
  ]
  return (
    <>
      <T en={<p className="lede">Three kinds of list: <b>unordered</b> (bullets), <b>ordered</b> (numbers or letters) and <b>description</b> (term and meaning).</p>}
         bn={<p className="lede">তিন ধরনের লিস্ট: <b>আনঅর্ডার্ড</b> (বুলেট), <b>অর্ডার্ড</b> (সংখ্যা বা অক্ষর) এবং <b>ডেসক্রিপশন</b> (শব্দ ও তার অর্থ)।</p>} />
      <Tags items={[
        ['<ul>', 'Unordered list. type = disc, circle, square', 'আনঅর্ডার্ড লিস্ট। type = disc, circle, square'], ['<ol>', 'Ordered list. type = 1, A, a, I, i; start = first number', 'অর্ডার্ড লিস্ট। type = 1, A, a, I, i; start = শুরুর সংখ্যা'],
        ['<li>', 'One list item', 'লিস্টের একটি আইটেম'], ['<dl> <dt> <dd>', 'Description list: term, description', 'ডেসক্রিপশন লিস্ট: শব্দ, বর্ণনা']
      ]} />
      <CodeLab id="lists" starter={L_START} tasks={tasks} />
    </>
  )
}

// ---------------------------------------------------------------- links
const LK_START = `<h1 id="top">Useful links</h1>
<p><a href="https://www.google.com">Search on Google</a></p>
<p><a href="about.html">About me</a> (another page of my site)</p>

<h2>Contact</h2>
<p>Email: <a href="mailto:student@example.com">student@example.com</a></p>

<p style="margin-top:600px">The end of the page.</p>`

export function Links() {
  const tasks: Task[] = [
    { en: 'Make the Google link open in a new tab: target="_blank"', bn: 'Google লিংকটি নতুন ট্যাবে খোলো: target="_blank"', ok: d => qa(d, 'a').some(a => (a.getAttribute('href') ?? '').includes('google') && a.getAttribute('target') === '_blank') },
    { en: 'Add a link to https://www.educationboard.gov.bd', bn: 'https://www.educationboard.gov.bd এর একটি লিংক যোগ করো', ok: d => qa(d, 'a').some(a => (a.getAttribute('href') ?? '').includes('educationboard.gov.bd')) },
    { en: 'At the bottom, add "Back to top" linking to #top', bn: 'নিচে "উপরে যাও" লিংক দাও যা #top এ যায়', ok: d => !!q(d, 'a[href="#top"]') },
    { en: 'Give a link a tooltip with the title attribute', bn: 'title অ্যাট্রিবিউট দিয়ে একটি লিংকে টুলটিপ দাও', ok: d => !!q(d, 'a[title]') }
  ]
  return (
    <>
      <T en={<>
        <p className="lede">A hyperlink takes the reader to another page, another site, or another place on the same page. It is what makes the web a web.</p>
        <div className="grid2">
          <div className="box"><h3>Absolute URL</h3><p>Full address with protocol and domain.</p><div className="ex">href="https://www.example.com/page.html"</div></div>
          <div className="box"><h3>Relative URL</h3><p>A file of the same site, from the current folder.</p><div className="ex">href="about.html"<br />href="images/photo.jpg"</div></div>
        </div>
      </>} bn={<>
        <p className="lede">হাইপারলিংক পাঠককে অন্য পেজ, অন্য সাইট বা একই পেজের অন্য জায়গায় নিয়ে যায়। এর জন্যই ওয়েবকে "ওয়েব" বলা হয়।</p>
        <div className="grid2">
          <div className="box"><h3>অ্যাবসোলিউট URL</h3><p>প্রোটোকল ও ডোমেইনসহ পূর্ণ ঠিকানা।</p><div className="ex">href="https://www.example.com/page.html"</div></div>
          <div className="box"><h3>রিলেটিভ URL</h3><p>একই সাইটের ফাইল, বর্তমান ফোল্ডার থেকে।</p><div className="ex">href="about.html"<br />href="images/photo.jpg"</div></div>
        </div>
      </>} />
      <Tags items={[
        ['<a href="…">', 'The link and its destination', 'লিংক ও তার গন্তব্য'], ['target="_blank"', 'Open in a new tab', 'নতুন ট্যাবে খোলে'], ['title="…"', 'Tooltip on hover', 'মাউস রাখলে টুলটিপ'],
        ['href="#id"', 'Jump to the element with that id (bookmark)', 'ঐ id এর এলিমেন্টে যায় (বুকমার্ক)'], ['href="mailto:…"', 'Opens the email app', 'ইমেইল অ্যাপ খোলে'], ['href="tel:…"', 'Calls a phone number', 'ফোন নম্বরে কল করে']
      ]} />
      <CodeLab id="links" starter={LK_START} tasks={tasks} />
      <p className="note"><T en="In the preview, clicking a link to another page shows where it would go. Build real multi-page sites in the website simulator." bn="প্রিভিউতে অন্য পেজের লিংকে চাপ দিলে দেখাবে সেটি কোথায় যেত। একাধিক পেজের আসল সাইট বানাতে ওয়েবসাইট সিমুলেটর ব্যবহার করো।" /></p>
    </>
  )
}

// ---------------------------------------------------------------- images
const IM_START = `<h1>Bangladesh</h1>
<img src="flag.png" alt="Flag of Bangladesh" width="250">
<p>Our national flower is the shapla.</p>
`

export function Images() {
  const t = useT()
  const tasks: Task[] = [
    { en: 'Add the shapla.jpg image', bn: 'shapla.jpg ছবিটি যোগ করো', ok: d => !!q(d, 'img[src="shapla.jpg"]') },
    { en: 'Give it alt text', bn: 'এতে alt লেখা দাও', ok: d => !!(q(d, 'img[src="shapla.jpg"]')?.getAttribute('alt') ?? '').trim() },
    { en: 'Set its width to 200', bn: 'এর width 200 করো', ok: d => q(d, 'img[src="shapla.jpg"]')?.getAttribute('width') === '200' },
    { en: 'Make boat.jpg a clickable link (img inside <a>)', bn: 'boat.jpg কে লিংক বানাও (<a> এর ভেতরে img)', ok: d => !!q(d, 'a img[src="boat.jpg"]') },
    { en: 'Put an image in <figure> with a <figcaption>', bn: '<figure> ও <figcaption> দিয়ে ছবির ক্যাপশন দাও', ok: d => !!q(d, 'figure img') && !!q(d, 'figure figcaption') }
  ]
  return (
    <>
      <T en={<p className="lede"><code>&lt;img&gt;</code> is an empty tag. <code>src</code> says which file to show and <code>alt</code> describes it for screen readers and for when the image cannot load.</p>}
         bn={<p className="lede"><code>&lt;img&gt;</code> একটি এম্পটি ট্যাগ। <code>src</code> বলে কোন ফাইল দেখাবে, আর <code>alt</code> ছবির বর্ণনা দেয়, যা স্ক্রিন রিডার পড়ে এবং ছবি না এলে দেখা যায়।</p>} />
      <Tags items={[
        ['src', 'Image file or URL', 'ছবির ফাইল বা URL'], ['alt', 'Text description', 'বর্ণনামূলক লেখা'], ['width / height', 'Size in pixels', 'পিক্সেলে আকার'], ['title', 'Tooltip', 'টুলটিপ'],
        ['border', 'Border thickness (old)', 'বর্ডারের পুরুত্ব (পুরনো)'], ['align', 'left / right (old, use CSS)', 'বামে / ডানে (পুরনো, CSS ব্যবহার করো)']
      ]} />
      <h3>{t('Images you can use here', 'এখানে যে ছবিগুলো ব্যবহার করা যাবে')}</h3>
      <div className="assets">{Object.entries(ASSETS).map(([k, a]) => <figure key={k}><img src={a.uri} alt={t(a.en, a.bn)} /><figcaption><code>{k}</code></figcaption></figure>)}</div>
      <CodeLab id="images" starter={IM_START} tasks={tasks} height={420} />
      <T en={<div className="tip">Formats: JPG for photos, PNG for graphics with sharp edges or transparency, GIF for simple animations, SVG for logos and icons that must stay sharp at any size.</div>}
         bn={<div className="tip">ফরম্যাট: ছবির জন্য JPG, ধারালো প্রান্ত বা স্বচ্ছতার জন্য PNG, সাধারণ অ্যানিমেশনের জন্য GIF, যেকোনো আকারে ঝকঝকে থাকা লোগো ও আইকনের জন্য SVG।</div>} />
    </>
  )
}

// ---------------------------------------------------------------- tables
const TB_START = `<table border="1" cellpadding="8">
  <caption>Class routine</caption>
  <tr>
    <th>Day</th>
    <th>9:00</th>
    <th>10:00</th>
  </tr>
  <tr>
    <td>Sunday</td>
    <td>Physics</td>
    <td>ICT</td>
  </tr>
  <tr>
    <td>Monday</td>
    <td>Chemistry</td>
    <td>Maths</td>
  </tr>
</table>`

export function Tables() {
  const tasks: Task[] = [
    { en: 'Add a row for Tuesday', bn: 'মঙ্গলবারের জন্য একটি সারি যোগ করো', ok: d => qa(d, 'tr').length >= 4 },
    { en: 'Add an 11:00 column (every row needs one more cell)', bn: '১১:০০ এর একটি কলাম যোগ করো (প্রতিটি সারিতে একটি করে ঘর বাড়াও)', ok: d => { const r = qa(d, 'tr'); return r.length > 0 && r.every(x => [...x.children].reduce((s, c) => s + (Number(c.getAttribute('colspan')) || 1), 0) >= 4) } },
    { en: 'Make one cell span two columns: colspan="2"', bn: 'একটি ঘরকে দুই কলাম জুড়ে দাও: colspan="2"', ok: d => !!q(d, '[colspan="2"]') },
    { en: 'Make one cell span two rows: rowspan="2"', bn: 'একটি ঘরকে দুই সারি জুড়ে দাও: rowspan="2"', ok: d => !!q(d, '[rowspan="2"]') },
    { en: 'Give the header row a background colour with bgcolor', bn: 'bgcolor দিয়ে হেডার সারিতে রং দাও', ok: d => !!q(d, 'tr[bgcolor], th[bgcolor], tr[style*="background"], th[style*="background"]') }
  ]
  return (
    <>
      <T en={<p className="lede">A table is built row by row. Each <code>&lt;tr&gt;</code> is a row, and inside it each <code>&lt;td&gt;</code> (or <code>&lt;th&gt;</code> for a heading) is a cell.</p>}
         bn={<p className="lede">টেবিল সারি ধরে তৈরি হয়। প্রতিটি <code>&lt;tr&gt;</code> একটি সারি, আর তার ভেতরে প্রতিটি <code>&lt;td&gt;</code> (হেডিং হলে <code>&lt;th&gt;</code>) একটি ঘর।</p>} />
      <Tags items={[
        ['<table>', 'The table', 'টেবিল'], ['<tr>', 'Table row', 'টেবিলের সারি'], ['<th>', 'Header cell (bold, centred)', 'হেডার ঘর (বোল্ড, মাঝখানে)'], ['<td>', 'Data cell', 'ডেটা ঘর'], ['<caption>', 'Table title', 'টেবিলের শিরোনাম'],
        ['border', 'Border width', 'বর্ডারের পুরুত্ব'], ['cellpadding', 'Space inside cells', 'ঘরের ভেতরের ফাঁকা'], ['cellspacing', 'Space between cells', 'ঘরগুলোর মাঝের ফাঁকা'], ['colspan', 'Cell spans columns', 'ঘর একাধিক কলাম জুড়ে'],
        ['rowspan', 'Cell spans rows', 'ঘর একাধিক সারি জুড়ে'], ['bgcolor', 'Background colour', 'পটভূমির রং'], ['align', 'left / center / right', 'বামে / মাঝে / ডানে']
      ]} />
      <CodeLab id="tables" starter={TB_START} tasks={tasks} height={440} />
      <T en={<div className="tip">With colspan or rowspan, count carefully: a merged cell takes the place of the cells it covers, so those rows need fewer &lt;td&gt;.</div>}
         bn={<div className="tip">colspan বা rowspan দিলে হিসাব করে লেখো: একত্রিত ঘরটি যতগুলো ঘরের জায়গা নেয়, ঐ সারিগুলোতে ততগুলো &lt;td&gt; কম লাগে।</div>} />
    </>
  )
}

// ---------------------------------------------------------------- colours
const BASIC: [string, string][] = [['black', '#000000'], ['white', '#FFFFFF'], ['red', '#FF0000'], ['lime', '#00FF00'], ['blue', '#0000FF'], ['yellow', '#FFFF00'], ['cyan / aqua', '#00FFFF'], ['magenta / fuchsia', '#FF00FF'], ['silver', '#C0C0C0'], ['gray', '#808080'], ['maroon', '#800000'], ['olive', '#808000'], ['green', '#008000'], ['purple', '#800080'], ['teal', '#008080'], ['navy', '#000080']]
const C_START = `<body bgcolor="#FFFFFF">
  <h1 style="color: green;">Colours</h1>
  <p style="color: #FF0000;">This text is red.</p>
  <p style="background-color: yellow;">Yellow background.</p>
  <p><font color="blue">Old way: the font tag.</font></p>
</body>`

export function Colors() {
  const t = useT()
  const [rgb, setRgb] = useState([0, 106, 78])
  const hex = '#' + rgb.map(v => v.toString(16).toUpperCase().padStart(2, '0')).join('')
  const tasks: Task[] = [
    { en: 'Change the page background (bgcolor) to a light colour', bn: 'পেজের পটভূমি (bgcolor) হালকা কোনো রঙে বদলাও', ok: d => { const b = d.body.getAttribute('bgcolor') ?? ''; return !!b && b.toUpperCase() !== '#FFFFFF' } },
    { en: 'Colour the h1 with a hex code like #006A4E', bn: '#006A4E এর মতো হেক্স কোড দিয়ে h1 এর রং দাও', ok: d => /#[0-9a-f]{6}/i.test(q(d, 'h1')?.getAttribute('style') ?? '') },
    { en: 'Use rgb(…) somewhere', bn: 'কোথাও rgb(…) ব্যবহার করো', ok: d => /rgb\s*\(/i.test(d.documentElement.innerHTML) }
  ]
  return (
    <>
      <T en={<p className="lede">Colours can be written three ways: a name (<code>red</code>), a hex code (<code>#FF0000</code>) or <code>rgb(255, 0, 0)</code>. Hex codes are the hexadecimal you learned in chapter 3: two digits each for red, green and blue, from 00 to FF (0 to 255).</p>}
         bn={<p className="lede">রং তিনভাবে লেখা যায়: নাম (<code>red</code>), হেক্স কোড (<code>#FF0000</code>) অথবা <code>rgb(255, 0, 0)</code>। হেক্স কোড হলো অধ্যায় ৩ এর হেক্সাডেসিমাল: লাল, সবুজ ও নীলের জন্য দুটি করে অঙ্ক, 00 থেকে FF (0 থেকে 255)।</p>} />
      <div className="tool">
        <div className="tool-h">{t('Mix a colour', 'রং মেশাও')}</div>
        <div className="mix">
          <div className="sw" style={{ background: hex }} />
          <div>
            {(['R', 'G', 'B'] as const).map((c, k) => (
              <label key={c} className="sl"><span>{c}</span>
                <input type="range" min={0} max={255} value={rgb[k]} onChange={e => setRgb(rgb.map((v, j) => (j === k ? +e.target.value : v)))} />
                <code>{rgb[k]} = {rgb[k].toString(16).toUpperCase().padStart(2, '0')}<sub>16</sub> = {rgb[k].toString(2).padStart(8, '0')}<sub>2</sub></code>
              </label>
            ))}
            <p className="math"><span className="hl">{hex}</span>  ·  rgb({rgb.join(', ')})</p>
          </div>
        </div>
      </div>
      <h2>{t('HTML colour chart', 'HTML কালার চার্ট')}</h2>
      <div className="cchart">{BASIC.map(([n, h]) => <button key={n} onClick={() => setRgb([1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)))}><i style={{ background: h }} /><b>{n}</b><code>{h}</code></button>)}</div>
      <Tags items={[
        ['bgcolor="…"', 'Page or table background (old attribute)', 'পেজ বা টেবিলের পটভূমি (পুরনো অ্যাট্রিবিউট)'], ['<font color="…">', 'Text colour (old tag)', 'লেখার রং (পুরনো ট্যাগ)'],
        ['style="color: …"', 'Text colour (CSS)', 'লেখার রং (CSS)'], ['style="background-color: …"', 'Background colour (CSS)', 'পটভূমির রং (CSS)']
      ]} />
      <CodeLab id="colors" starter={C_START} tasks={tasks} />
    </>
  )
}

// ---------------------------------------------------------------- forms
const F_START = `<h2>Admission form</h2>
<form>
  <label>Name: <input type="text" name="name"></label><br><br>
  <label>Email: <input type="email" name="email"></label><br><br>

  Gender:
  <label><input type="radio" name="gender" value="male"> Male</label>
  <label><input type="radio" name="gender" value="female"> Female</label><br><br>

  <input type="submit" value="Submit">
</form>`

export function Forms() {
  const tasks: Task[] = [
    { en: 'Add a password field', bn: 'একটি পাসওয়ার্ড ফিল্ড যোগ করো', ok: d => !!q(d, 'input[type="password"]') },
    { en: 'Add a group dropdown with <select> and at least 3 <option>s (Science, Commerce, Arts)', bn: '<select> ও অন্তত ৩টি <option> দিয়ে বিভাগের ড্রপডাউন (বিজ্ঞান, ব্যবসায়, মানবিক)', ok: d => (q(d, 'select')?.querySelectorAll('option').length ?? 0) >= 3 },
    { en: 'Add two checkboxes for hobbies', bn: 'শখের জন্য দুটি চেকবক্স যোগ করো', ok: d => qa(d, 'input[type="checkbox"]').length >= 2 },
    { en: 'Add a <textarea> for the address', bn: 'ঠিকানার জন্য একটি <textarea> যোগ করো', ok: d => !!q(d, 'textarea') },
    { en: 'Add a reset button', bn: 'একটি রিসেট বাটন যোগ করো', ok: d => !!q(d, 'input[type="reset"], button[type="reset"]') }
  ]
  return (
    <>
      <T en={<p className="lede">A form collects information from the visitor and sends it to a server. Fill in the form in the preview and press Submit to see what would be sent.</p>}
         bn={<p className="lede">ফর্ম দর্শকের কাছ থেকে তথ্য সংগ্রহ করে সার্ভারে পাঠায়। প্রিভিউতে ফর্ম পূরণ করে Submit চাপো, দেখবে কী পাঠানো হতো।</p>} />
      <Tags items={[
        ['<form action method>', 'The form; action = where to send, method = get or post', 'ফর্ম; action = কোথায় পাঠাবে, method = get বা post'], ['<input type="text">', 'One-line text', 'এক লাইনের লেখা'],
        ['type="password"', 'Hidden characters', 'লুকানো অক্ষর'], ['type="email" / "number"', 'Checked email / numbers', 'যাচাইকৃত ইমেইল / সংখ্যা'], ['type="radio"', 'Choose one (same name)', 'একটি বাছাই (একই name)'],
        ['type="checkbox"', 'Choose any number', 'যতগুলো খুশি বাছাই'], ['<select> <option>', 'Dropdown list', 'ড্রপডাউন তালিকা'], ['<textarea>', 'Multi-line text', 'একাধিক লাইনের লেখা'],
        ['type="submit"', 'Sends the form', 'ফর্ম পাঠায়'], ['type="reset"', 'Clears the form', 'ফর্ম মুছে দেয়'], ['<label>', 'Text tied to a field', 'ফিল্ডের সাথে যুক্ত লেখা'], ['name="…"', 'The field\'s name in the sent data', 'পাঠানো ডেটায় ফিল্ডের নাম']
      ]} />
      <CodeLab id="forms" starter={F_START} tasks={tasks} height={440} />
    </>
  )
}
