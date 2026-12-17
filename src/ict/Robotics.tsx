import { useEffect, useRef, useState } from 'react'
import { T, useT } from '../lib/i18n'
import { Flips } from './kit'
import { bd } from './kit'

type Lv = { start: [number, number, number]; goal: [number, number]; walls: [number, number][] }
const LEVELS: Lv[] = [
  { start: [0, 2, 1], goal: [4, 2], walls: [] },
  { start: [0, 5, 1], goal: [5, 2], walls: [[2, 5], [2, 4], [2, 3]] },
  { start: [0, 0, 1], goal: [5, 5], walls: [[2, 0], [2, 1], [2, 2], [4, 3], [4, 4], [4, 5], [1, 4]] }
]
const N = 6
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]
type Cmd = 'F' | 'L' | 'R'

function Game() {
  const t = useT()
  const [lv, setLv] = useState(0)
  const L = LEVELS[lv]
  const [prog, setProg] = useState<Cmd[]>([])
  const [bot, setBot] = useState(L.start)
  const [step, setStep] = useState(-1)
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const reset = (l = lv) => { clearTimeout(timer.current); setBot(LEVELS[l].start); setStep(-1); setMsg(null) }
  const isWall = (x: number, y: number) => x < 0 || y < 0 || x >= N || y >= N || L.walls.some(w => w[0] === x && w[1] === y)

  function run() {
    reset()
    let b = L.start, i = 0
    const tick = () => {
      if (i >= prog.length) {
        setMsg(b[0] === L.goal[0] && b[1] === L.goal[1] ? { ok: true, t: t('Charged! The robot reached the battery.', 'চার্জ হয়েছে! রোবট ব্যাটারিতে পৌঁছেছে।') } : { ok: false, t: t('The program ended but the robot is not at the battery.', 'প্রোগ্রাম শেষ, কিন্তু রোবট ব্যাটারিতে পৌঁছায়নি।') })
        setStep(-1); return
      }
      const c = prog[i]
      let [x, y, d] = b
      if (c === 'L') d = (d + 3) % 4
      else if (c === 'R') d = (d + 1) % 4
      else { const nx = x + DX[d], ny = y + DY[d]; if (isWall(nx, ny)) { setStep(i); setMsg({ ok: false, t: t(`Bump! Step ${i + 1} hits a wall.`, `ধাক্কা! ${bd(i + 1)} নম্বর ধাপে দেয়ালে লেগেছে।`) }); return } x = nx; y = ny }
      b = [x, y, d]; setBot(b); setStep(i); i++
      timer.current = window.setTimeout(tick, 420)
    }
    timer.current = window.setTimeout(tick, 200)
  }
  const label: Record<Cmd, string> = { F: t('Forward', 'সামনে'), L: t('Turn left', 'বামে ঘোরো'), R: t('Turn right', 'ডানে ঘোরো') }
  return (
    <div className="tool">
      <div className="tool-h">{t('Program the robot to reach the battery', 'রোবটকে প্রোগ্রাম করো যেন ব্যাটারিতে পৌঁছায়')}</div>
      <div className="pills">{LEVELS.map((_, k) => <button key={k} aria-pressed={k === lv} onClick={() => { setLv(k); setProg([]); reset(k) }}>{t(`Level ${k + 1}`, `লেভেল ${bd(k + 1)}`)}</button>)}</div>
      <div className="robo">
        <div className="rgrid">
          {Array.from({ length: N * N }, (_, k) => {
            const x = k % N, y = Math.floor(k / N)
            const wall = L.walls.some(w => w[0] === x && w[1] === y), goal = L.goal[0] === x && L.goal[1] === y
            return <div key={k} className={'rc' + (wall ? ' wall' : '') + (goal ? ' goal' : '')}>{goal && '🔋'}</div>
          })}
          <div className="bot" style={{ left: `${(bot[0] / N) * 100}%`, top: `${(bot[1] / N) * 100}%` }}>
            <svg viewBox="0 0 40 40" style={{ transform: `rotate(${bot[2] * 90}deg)` }}><rect x="8" y="10" width="24" height="22" rx="6" fill="#3d9a78" /><rect x="13" y="15" width="5" height="5" rx="1" fill="#fff" /><rect x="22" y="15" width="5" height="5" rx="1" fill="#fff" /><path d="M20 10 V4" stroke="#22302b" strokeWidth="2" /><circle cx="20" cy="4" r="2.5" fill="#e0a300" /><rect x="5" y="16" width="3" height="12" rx="1" fill="#22302b" /><rect x="32" y="16" width="3" height="12" rx="1" fill="#22302b" /></svg>
          </div>
        </div>
        <div className="rprog">
          <div className="rbtns">{(['F', 'L', 'R'] as Cmd[]).map(c => <button key={c} className="btn ghost" onClick={() => prog.length < 30 && setProg([...prog, c])}>{c === 'F' ? '⬆' : c === 'L' ? '↺' : '↻'} {label[c]}</button>)}</div>
          <ol className="rlist">{prog.map((c, k) => <li key={k} className={k === step ? 'on' : ''}><span>{label[c]}</span><button onClick={() => setProg(prog.filter((_, j) => j !== k))} aria-label="remove">×</button></li>)}</ol>
          {!prog.length && <p className="note">{t('Add commands. The robot starts facing the arrow direction of its antenna.', 'কমান্ড যোগ করো। রোবটের অ্যান্টেনা যেদিকে, সে সেদিকে মুখ করে আছে।')}</p>}
          <div className="row">
            <button className="btn" onClick={run} disabled={!prog.length}>▶ {t('Run', 'চালাও')}</button>
            <button className="btn ghost" onClick={() => { setProg([]); reset() }}>{t('Clear', 'মুছে ফেলো')}</button>
          </div>
          {msg && <p className={'verdict ' + (msg.ok ? 'yes' : 'no')}>{msg.t}{msg.ok && lv < LEVELS.length - 1 && <> <button className="btn small" onClick={() => { setLv(lv + 1); setProg([]); reset(lv + 1) }}>{t('Next level', 'পরের লেভেল')} →</button></>}</p>}
        </div>
      </div>
      <p className="note">{t('This list of exact steps is an algorithm. Real robots run programs like this, but also read sensors to react to the world.', 'নির্দিষ্ট ধাপের এই তালিকাই অ্যালগরিদম। আসল রোবটও এমন প্রোগ্রাম চালায়, সাথে সেন্সর দিয়ে চারপাশ বুঝে প্রতিক্রিয়া দেখায়।')}</p>
    </div>
  )
}

export default function Robotics() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">A <b>robot</b> is a programmable machine that can sense its surroundings, decide, and act, often doing work that is dangerous, dull or very precise. <b>Robotics</b> is the technology of designing, building and programming robots. The word "robot" comes from Karel Čapek's 1920 play R.U.R.</p>}
         bn={<p className="lede"><b>রোবট</b> হলো প্রোগ্রামযোগ্য যন্ত্র যা চারপাশ অনুভব করে, সিদ্ধান্ত নেয় এবং কাজ করে; প্রায়ই বিপজ্জনক, একঘেয়ে বা অতি সূক্ষ্ম কাজ। রোবটের নকশা, নির্মাণ ও প্রোগ্রামিংয়ের প্রযুক্তিকে <b>রোবটিক্স</b> বলে। "রোবট" শব্দটি এসেছে কারেল চাপেকের ১৯২০ সালের নাটক R.U.R. থেকে।</p>} />
      <Game />
      <h2>{t('Parts of a robot', 'রোবটের অংশ')}</h2>
      <div className="flow">
        {[['Sensors', 'সেন্সর', 'Eyes and ears: camera, touch, distance', 'চোখ-কান: ক্যামেরা, স্পর্শ, দূরত্ব'], ['Controller', 'কন্ট্রোলার', 'The brain: a computer running a program', 'মস্তিষ্ক: প্রোগ্রাম চালানো কম্পিউটার'], ['Actuators', 'অ্যাকচুয়েটর', 'Muscles: motors, arms, wheels', 'পেশি: মোটর, বাহু, চাকা'], ['Power', 'শক্তি', 'Battery or electric supply', 'ব্যাটারি বা বিদ্যুৎ'], ['Software', 'সফটওয়্যার', 'Instructions that decide what to do', 'কী করবে তা ঠিক করার নির্দেশনা']].map(([a, b, c, d], k) => <div key={k}><span>{k + 1}</span><b>{t(a, b)}</b><small>{t(c, d)}</small></div>)}
      </div>
      <h2>{t('Where robots work', 'রোবট কোথায় কাজ করে')}</h2>
      <Flips items={[
        { icon: '🏭', t: ['Factories', 'কারখানা'], d: ['Welding, painting and assembling cars and electronics, day and night.', 'গাড়ি ও ইলেকট্রনিক্সে ওয়েল্ডিং, রং ও সংযোজন, দিনরাত।'] },
        { icon: '🩺', t: ['Surgery', 'অস্ত্রোপচার'], d: ['Robot arms guided by surgeons make tiny, precise cuts.', 'সার্জনের নিয়ন্ত্রণে রোবটিক বাহু অতি সূক্ষ্ম কাটা দেয়।'] },
        { icon: '🚀', t: ['Space', 'মহাকাশ'], d: ['Rovers explore Mars where humans cannot go yet.', 'রোভার মঙ্গল গ্রহে অনুসন্ধান করে, যেখানে মানুষ এখনো যেতে পারে না।'] },
        { icon: '🚒', t: ['Rescue & defence', 'উদ্ধার ও প্রতিরক্ষা'], d: ['Search collapsed buildings, defuse bombs.', 'ধসে পড়া ভবনে খোঁজ, বোমা নিষ্ক্রিয় করা।'] },
        { icon: '🧹', t: ['Homes', 'বাসাবাড়ি'], d: ['Robot vacuum cleaners map the room and clean it.', 'রোবট ভ্যাকুয়াম ঘরের মানচিত্র বানিয়ে পরিষ্কার করে।'] },
        { icon: '🌾', t: ['Agriculture', 'কৃষি'], d: ['Drones spray crops; robots pick fruit.', 'ড্রোন দিয়ে ফসলে স্প্রে; রোবট ফল তোলে।'] }
      ]} />
    </>
  )
}
