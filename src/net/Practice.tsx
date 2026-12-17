import { useT } from '../lib/i18n'
import { bd, McqQuiz, type MCQ } from '../ict/kit'

const BANK: MCQ[] = [
  { q: ['The set of rules for data communication is called…', 'ডেটা কমিউনিকেশনের নিয়মকানুনকে বলে…'], o: [['Medium', 'মাধ্যম'], ['Protocol', 'প্রোটোকল'], ['Bandwidth', 'ব্যান্ডউইথ'], ['Modem', 'মডেম']], a: 1, why: ['Both sides must follow the same protocol.', 'দুই পক্ষকে একই প্রোটোকল মানতে হয়।'] },
  { q: ['Bandwidth is measured in…', 'ব্যান্ডউইথ মাপা হয়…'], o: [['Hz only', 'শুধু Hz'], ['bps', 'bps'], ['bytes', 'বাইট'], ['watts', 'ওয়াট']], a: 1, why: ['Bits per second.', 'বিট পার সেকেন্ড।'] },
  { q: ['Voice band speed is up to…', 'ভয়েস ব্যান্ডের গতি সর্বোচ্চ…'], o: [['300 bps', '৩০০ bps'], ['9,600 bps', '৯,৬০০ bps'], ['1 Mbps', '১ Mbps'], ['1 Gbps', '১ Gbps']], a: 1, why: ['Used on telephone lines.', 'টেলিফোন লাইনে ব্যবহৃত।'] },
  { q: ['Start and stop bits are used in…', 'স্টার্ট ও স্টপ বিট ব্যবহৃত হয়…'], o: [['Synchronous', 'সিনক্রোনাস'], ['Asynchronous', 'অ্যাসিনক্রোনাস'], ['Isochronous', 'আইসোক্রোনাস'], ['Full-duplex', 'ফুল-ডুপ্লেক্স']], a: 1, why: ['Each character is framed by them.', 'প্রতিটি ক্যারেক্টার এগুলো দিয়ে ঘেরা।'] },
  { q: ['Which method is used for real-time video?', 'রিয়েল-টাইম ভিডিওতে কোন পদ্ধতি?'], o: [['Asynchronous', 'অ্যাসিনক্রোনাস'], ['Synchronous', 'সিনক্রোনাস'], ['Isochronous', 'আইসোক্রোনাস'], ['Simplex', 'সিমপ্লেক্স']], a: 2, why: ['Data must arrive at a steady rate.', 'ডেটা নির্দিষ্ট গতিতে পৌঁছাতে হয়।'] },
  { q: ['A walkie-talkie works in…', 'ওয়াকি-টকি কাজ করে…'], o: [['Simplex', 'সিমপ্লেক্স'], ['Half-duplex', 'হাফ-ডুপ্লেক্স'], ['Full-duplex', 'ফুল-ডুপ্লেক্স'], ['Broadcast only', 'শুধু ব্রডকাস্ট']], a: 1, why: ['Both ways, one at a time.', 'দুই দিকে, একবারে এক দিকে।'] },
  { q: ['Sending to a selected group of receivers is…', 'নির্দিষ্ট একদল প্রাপকের কাছে পাঠানো হলো…'], o: [['Unicast', 'ইউনিকাস্ট'], ['Broadcast', 'ব্রডকাস্ট'], ['Multicast', 'মাল্টিকাস্ট'], ['Simplex', 'সিমপ্লেক্স']], a: 2, why: ['Like a WhatsApp group.', 'হোয়াটসঅ্যাপ গ্রুপের মতো।'] },
  { q: ['Which medium carries light signals?', 'কোন মাধ্যম আলোক সংকেত বহন করে?'], o: [['Twisted pair', 'টুইস্টেড পেয়ার'], ['Coaxial', 'কো-এক্সিয়াল'], ['Optical fibre', 'অপটিক্যাল ফাইবার'], ['Radio wave', 'রেডিও ওয়েভ']], a: 2, why: ['Total internal reflection keeps light in the core.', 'পূর্ণ অভ্যন্তরীণ প্রতিফলনে আলো কোরে থাকে।'] },
  { q: ['The RJ-45 connector is used with…', 'RJ-45 কানেক্টর ব্যবহৃত হয়…'], o: [['Twisted pair', 'টুইস্টেড পেয়ার'], ['Coaxial', 'কো-এক্সিয়াল'], ['Optical fibre', 'অপটিক্যাল ফাইবার'], ['Infrared', 'ইনফ্রারেড']], a: 0, why: ['Ethernet LAN cables.', 'ইথারনেট LAN ক্যাবল।'] },
  { q: ['A TV remote uses…', 'টিভি রিমোট ব্যবহার করে…'], o: [['Microwave', 'মাইক্রোওয়েভ'], ['Infrared', 'ইনফ্রারেড'], ['Bluetooth', 'ব্লুটুথ'], ['WiMAX', 'ওয়াইম্যাক্স']], a: 1, why: ['Short range, line of sight.', 'কম দূরত্ব, সরাসরি দেখা লাগে।'] },
  { q: ['IEEE standard of Wi-Fi:', 'ওয়াই-ফাই এর IEEE স্ট্যান্ডার্ড:'], o: [['802.3', '802.3'], ['802.11', '802.11'], ['802.15', '802.15'], ['802.16', '802.16']], a: 1, why: ['802.15 is Bluetooth, 802.16 is WiMAX.', '802.15 ব্লুটুথ, 802.16 ওয়াইম্যাক্স।'] },
  { q: ['Which covers the largest area?', 'কোনটি সবচেয়ে বড় এলাকা কাভার করে?'], o: [['Bluetooth', 'ব্লুটুথ'], ['Wi-Fi', 'ওয়াই-ফাই'], ['WiMAX', 'ওয়াইম্যাক্স'], ['Infrared', 'ইনফ্রারেড']], a: 2, why: ['Up to about 50 km.', 'প্রায় ৫০ কিমি পর্যন্ত।'] },
  { q: ['SMS was first introduced in…', 'প্রথম SMS চালু হয়…'], o: [['1G', '1G'], ['2G', '2G'], ['3G', '3G'], ['4G', '4G']], a: 1, why: ['2G was the first digital generation.', '2G প্রথম ডিজিটাল জেনারেশন।'] },
  { q: ['Video calling became common with…', 'ভিডিও কল প্রচলিত হয়…'], o: [['1G', '1G'], ['2G', '2G'], ['3G', '3G'], ['5G', '5G']], a: 2, why: ['About 2 Mbps was enough for video.', 'প্রায় ২ Mbps ভিডিওর জন্য যথেষ্ট ছিল।'] },
  { q: ['A network inside a college building is a…', 'কলেজ ভবনের ভেতরের নেটওয়ার্ক হলো…'], o: [['PAN', 'PAN'], ['LAN', 'LAN'], ['MAN', 'MAN'], ['WAN', 'WAN']], a: 1, why: ['Local area.', 'স্থানীয় এলাকা।'] },
  { q: ['The Internet is the biggest example of…', 'ইন্টারনেট কিসের সবচেয়ে বড় উদাহরণ?'], o: [['LAN', 'LAN'], ['MAN', 'MAN'], ['WAN', 'WAN'], ['PAN', 'PAN']], a: 2, why: ['It spans the world.', 'এটি পৃথিবী জুড়ে বিস্তৃত।'] },
  { q: ['Which device converts digital signals to analog?', 'কোন যন্ত্র ডিজিটাল সংকেতকে অ্যানালগে রূপান্তর করে?'], o: [['Hub', 'হাব'], ['Switch', 'সুইচ'], ['Modem', 'মডেম'], ['Repeater', 'রিপিটার']], a: 2, why: ['Modulator-demodulator.', 'মডুলেটর-ডিমডুলেটর।'] },
  { q: ['Which device sends data only to the destination port?', 'কোন যন্ত্র শুধু গন্তব্য পোর্টে ডেটা পাঠায়?'], o: [['Hub', 'হাব'], ['Switch', 'সুইচ'], ['Repeater', 'রিপিটার'], ['Modem', 'মডেম']], a: 1, why: ['It uses a MAC address table.', 'এটি MAC অ্যাড্রেস টেবিল ব্যবহার করে।'] },
  { q: ['Connecting networks with different protocols needs a…', 'ভিন্ন প্রোটোকলের নেটওয়ার্ক যুক্ত করতে লাগে…'], o: [['Bridge', 'ব্রিজ'], ['Gateway', 'গেটওয়ে'], ['Hub', 'হাব'], ['NIC', 'NIC']], a: 1, why: ['It translates between protocols.', 'এটি প্রোটোকলের মধ্যে অনুবাদ করে।'] },
  { q: ['In which topology does the failure of the central device stop the network?', 'কোন টপোলজিতে কেন্দ্রীয় যন্ত্র নষ্ট হলে নেটওয়ার্ক বন্ধ হয়?'], o: [['Bus', 'বাস'], ['Ring', 'রিং'], ['Star', 'স্টার'], ['Mesh', 'মেশ']], a: 2, why: ['Everything goes through the hub/switch.', 'সবকিছু হাব/সুইচের মধ্য দিয়ে যায়।'] },
  { q: ['How many links does a mesh of 6 computers need?', '৬টি কম্পিউটারের মেশে কয়টি সংযোগ লাগে?'], o: [['6', '৬'], ['12', '১২'], ['15', '১৫'], ['30', '৩০']], a: 2, why: ['6×5/2 = 15.', '৬×৫/২ = ১৫।'] },
  { q: ['Terminators are needed in…', 'টার্মিনেটর লাগে…'], o: [['Bus topology', 'বাস টপোলজিতে'], ['Star topology', 'স্টার টপোলজিতে'], ['Ring topology', 'রিং টপোলজিতে'], ['Mesh topology', 'মেশ টপোলজিতে']], a: 0, why: ['At both ends of the backbone.', 'ব্যাকবোনের দুই প্রান্তে।'] },
  { q: ['Gmail is an example of…', 'জিমেইল কিসের উদাহরণ?'], o: [['IaaS', 'IaaS'], ['PaaS', 'PaaS'], ['SaaS', 'SaaS'], ['Private cloud', 'প্রাইভেট ক্লাউড']], a: 2, why: ['Finished software over the internet.', 'ইন্টারনেটে সম্পূর্ণ তৈরি সফটওয়্যার।'] },
  { q: ['Renting virtual machines is…', 'ভার্চুয়াল মেশিন ভাড়া নেওয়া হলো…'], o: [['IaaS', 'IaaS'], ['PaaS', 'PaaS'], ['SaaS', 'SaaS'], ['On-premise', 'অন-প্রিমিস']], a: 0, why: ['Infrastructure as a Service.', 'Infrastructure as a Service।'] },
  { q: ['Routers work at which OSI layer?', 'রাউটার OSI এর কোন স্তরে কাজ করে?'], o: [['Physical', 'ফিজিক্যাল'], ['Data link', 'ডেটা লিংক'], ['Network', 'নেটওয়ার্ক'], ['Application', 'অ্যাপ্লিকেশন']], a: 2, why: ['Layer 3, using IP addresses.', 'স্তর ৩, IP অ্যাড্রেস ব্যবহার করে।'] }
]

export default function Practice() {
  const t = useT()
  return (
    <>
      <p className="lede">{t(`${BANK.length} exam-style questions from the whole chapter, in random order. Every answer comes with a reason.`, `পুরো অধ্যায় থেকে ${bd(BANK.length)}টি পরীক্ষার মতো প্রশ্ন, এলোমেলো ক্রমে। প্রতিটি উত্তরের সাথে ব্যাখ্যা আছে।`)}</p>
      <McqQuiz bank={BANK} id="network" />
    </>
  )
}
