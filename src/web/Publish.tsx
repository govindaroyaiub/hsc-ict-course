import { T, useT } from '../lib/i18n'

export default function Publish() {
  const t = useT()
  const steps = [
    [t('Plan', 'পরিকল্পনা'), t('Purpose, audience, what pages are needed', 'উদ্দেশ্য, দর্শক, কোন কোন পেজ লাগবে')],
    [t('Design', 'ডিজাইন'), t('Structure, layout, colours, sketch each page', 'কাঠামো, লেআউট, রং, প্রতিটি পেজের খসড়া')],
    [t('Develop', 'ডেভেলপ'), t('Write the HTML, add text and images', 'HTML লেখা, লেখা ও ছবি যোগ')],
    [t('Test', 'পরীক্ষা'), t('Check links, browsers, phones', 'লিংক, ব্রাউজার ও মোবাইলে যাচাই')],
    [t('Publish', 'পাবলিশ'), t('Buy a domain, rent hosting, upload files', 'ডোমেইন কেনা, হোস্টিং ভাড়া, ফাইল আপলোড')],
    [t('Maintain', 'রক্ষণাবেক্ষণ'), t('Update content, fix problems, keep backups', 'তথ্য হালনাগাদ, সমস্যা সমাধান, ব্যাকআপ')]
  ]
  return (
    <>
      <p className="lede">{t('Building a site on your computer is half the job. Publishing puts it on a server so anyone can open it by name.', 'নিজের কম্পিউটারে সাইট বানানো অর্ধেক কাজ। পাবলিশ করলে এটি সার্ভারে যায়, আর যে কেউ নাম লিখে খুলতে পারে।')}</p>
      <h2>{t('Steps in designing and developing a website', 'ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্টের ধাপ')}</h2>
      <div className="flow six">{steps.map(([a, b], k) => <div key={k}><span>{k + 1}</span><b>{a}</b><small>{b}</small></div>)}</div>

      <T en={<>
        <h2>Domain name registration</h2>
        <p>Search that the name is free, then register it with a registrar for one or more years and renew it on time. For .com and .net there are many registrars; for .bd and .com.bd, the government's BTCL. The name points to your hosting through DNS settings.</p>
        <h2>Web hosting</h2>
        <p>Hosting is rented space on a server that is always on and connected, where your website files live.</p>
      </>} bn={<>
        <h2>ডোমেইন নেম নিবন্ধন</h2>
        <p>নামটি খালি আছে কিনা খুঁজে দেখো, তারপর একটি রেজিস্ট্রারের কাছে এক বা একাধিক বছরের জন্য নিবন্ধন করো এবং সময়মতো নবায়ন করো। .com ও .net এর জন্য অনেক রেজিস্ট্রার আছে; .bd ও .com.bd এর জন্য সরকারি প্রতিষ্ঠান BTCL। DNS সেটিংস দিয়ে নামটি তোমার হোস্টিংয়ের সাথে যুক্ত হয়।</p>
        <h2>ওয়েব হোস্টিং</h2>
        <p>সবসময় চালু ও ইন্টারনেটে যুক্ত একটি সার্ভারে ভাড়া নেওয়া জায়গা, যেখানে তোমার ওয়েবসাইটের ফাইলগুলো থাকে, তাকে হোস্টিং বলে।</p>
      </>} />
      <div className="meth3">
        {[[t('Shared', 'শেয়ার্ড'), t('Many sites share one server. Cheapest; for small sites.', 'একটি সার্ভারে অনেক সাইট। সবচেয়ে সস্তা; ছোট সাইটের জন্য।')],
          [t('VPS / dedicated', 'VPS / ডেডিকেটেড'), t('A slice of a server, or a whole one, just for you. For busy sites.', 'সার্ভারের একটি অংশ বা পুরো সার্ভার শুধু তোমার। ব্যস্ত সাইটের জন্য।')],
          [t('Cloud', 'ক্লাউড'), t('Runs across many servers and grows with traffic. Pay for what you use.', 'অনেক সার্ভারে চলে, ভিজিটর বাড়লে বাড়ে। যতটুকু ব্যবহার ততটুকু খরচ।')]].map(([a, b]) => <div key={a} className="box"><h3>{a}</h3><p>{b}</p></div>)}
      </div>
      <T en={<p>Files are uploaded with an FTP program or the host's control panel (such as cPanel). The home page must be named <code>index.html</code>.</p>}
         bn={<p>FTP প্রোগ্রাম বা হোস্টের কন্ট্রোল প্যানেল (যেমন cPanel) দিয়ে ফাইল আপলোড করা হয়। হোম পেজের নাম অবশ্যই <code>index.html</code> হতে হবে।</p>} />

      <h2>{t('Domain name vs web hosting', 'ডোমেইন নেম ও ওয়েব হোস্টিংয়ের পার্থক্য')}</h2>
      <div className="scroll">
        <table className="t left">
          <thead><tr><th></th><th>{t('Domain name', 'ডোমেইন নেম')}</th><th>{t('Web hosting', 'ওয়েব হোস্টিং')}</th></tr></thead>
          <tbody>
            {[[t('What it is', 'কী'), t('The address of the site', 'সাইটের ঠিকানা'), t('The space where the files live', 'ফাইল রাখার জায়গা')],
              [t('Like', 'তুলনা'), t('A house address', 'বাড়ির ঠিকানা'), t('The house itself', 'বাড়িটি নিজে')],
              [t('Bought from', 'কোথা থেকে'), t('A domain registrar', 'ডোমেইন রেজিস্ট্রার'), t('A hosting company', 'হোস্টিং কোম্পানি')],
              [t('Example', 'উদাহরণ'), 'myschool.edu.bd', t('2 GB space, 99.9% uptime', '২ GB জায়গা, ৯৯.৯% আপটাইম')]].map((r, k) => <tr key={k}><th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}
          </tbody>
        </table>
      </div>

      <T en={<>
        <h2>Submitting a website to search engines</h2>
        <p>Search engines find new sites by following links, but you can ask them directly:</p>
        <ol><li>Add your site to Google Search Console (and Bing Webmaster Tools) and prove you own it.</li><li>Submit a sitemap: a file listing all your pages.</li><li>Use a clear <code>&lt;title&gt;</code>, headings and <code>&lt;meta name="description"&gt;</code> on every page, and alt text on images. This is search engine optimisation (SEO).</li></ol>
      </>} bn={<>
        <h2>সার্চ ইঞ্জিনে ওয়েবসাইট সাবমিট করা</h2>
        <p>সার্চ ইঞ্জিন লিংক অনুসরণ করে নতুন সাইট খুঁজে পায়, তবে সরাসরিও জানানো যায়:</p>
        <ol><li>Google Search Console (ও Bing Webmaster Tools) এ সাইট যোগ করে মালিকানা প্রমাণ করো।</li><li>সাইটম্যাপ সাবমিট করো: সব পেজের তালিকাসহ একটি ফাইল।</li><li>প্রতিটি পেজে স্পষ্ট <code>&lt;title&gt;</code>, হেডিং ও <code>&lt;meta name="description"&gt;</code> এবং ছবিতে alt লেখা দাও। একে সার্চ ইঞ্জিন অপটিমাইজেশন (SEO) বলে।</li></ol>
      </>} />
      <div className="tip">{t('Try it: build a site in the website simulator, then publish it for free on a static host such as GitHub Pages, Netlify or Vercel.', 'চেষ্টা করো: ওয়েবসাইট সিমুলেটরে একটি সাইট বানাও, তারপর GitHub Pages, Netlify বা Vercel এর মতো স্ট্যাটিক হোস্টে বিনামূল্যে পাবলিশ করো।')}</div>
    </>
  )
}
