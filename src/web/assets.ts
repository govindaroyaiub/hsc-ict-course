// Built-in sample images students can use offline: <img src="shapla.jpg">
const svg = (s: string) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s)

export const ASSETS: Record<string, { uri: string; en: string; bn: string }> = {
  'shapla.jpg': {
    en: 'Shapla (water lily)', bn: 'শাপলা',
    uri: svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4e4"/><stop offset="1" stop-color="#2b7fae"/></linearGradient><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd1e6"/><stop offset="1" stop-color="#e2558f"/></linearGradient></defs><rect width="400" height="300" fill="url(#w)"/><ellipse cx="110" cy="250" rx="90" ry="26" fill="#2f8a3e"/><ellipse cx="320" cy="215" rx="70" ry="20" fill="#3a9a49"/><path d="M110 250 L200 250" stroke="#1f6b2c" stroke-width="3"/><ellipse cx="200" cy="215" rx="95" ry="22" fill="#256f33"/><g transform="translate(200 175)"><path d="M0 30 C-60 20 -75 -20 -55 -40 C-30 -15 -15 0 0 30Z" fill="url(#p)"/><path d="M0 30 C60 20 75 -20 55 -40 C30 -15 15 0 0 30Z" fill="url(#p)"/><path d="M0 30 C-35 0 -35 -45 -18 -70 C0 -40 5 -10 0 30Z" fill="url(#p)"/><path d="M0 30 C35 0 35 -45 18 -70 C0 -40 -5 -10 0 30Z" fill="url(#p)"/><path d="M0 30 C-12 -10 -8 -60 0 -82 C8 -60 12 -10 0 30Z" fill="#ffe1ee"/><circle cx="0" cy="10" r="9" fill="#ffd84a"/></g></svg>`)
  },
  'boat.jpg': {
    en: 'Boat on a river', bn: 'নদীতে নৌকা',
    uri: svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a5a"/><stop offset="1" stop-color="#ffd27a"/></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d98b5f"/><stop offset="1" stop-color="#5a6f8c"/></linearGradient></defs><rect width="400" height="190" fill="url(#s)"/><circle cx="290" cy="150" r="36" fill="#fff2c4"/><path d="M0 170 Q60 150 120 168 T240 165 T400 160 V190 H0Z" fill="#4f7a4a"/><rect y="190" width="400" height="110" fill="url(#r)"/><path d="M110 230 Q200 262 300 230 L285 250 Q200 272 125 250Z" fill="#3b2416"/><path d="M200 230 V120" stroke="#3b2416" stroke-width="4"/><path d="M204 124 Q250 160 240 226 L204 226Z" fill="#f3e3c3"/><path d="M196 130 Q160 170 168 226 L196 226Z" fill="#e8d2a8"/><path d="M60 270 H140 M240 280 H340 M150 290 H230" stroke="#c9d6e6" stroke-width="3" opacity=".6"/></svg>`)
  },
  'flag.png': {
    en: 'Flag of Bangladesh', bn: 'বাংলাদেশের পতাকা',
    uri: svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300"><rect width="500" height="300" fill="#006a4e"/><circle cx="225" cy="150" r="100" fill="#f42a41"/></svg>`)
  },
  'avatar.png': {
    en: 'Profile picture', bn: 'প্রোফাইল ছবি',
    uri: svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#dcefe8"/><circle cx="100" cy="78" r="38" fill="#8a5a3c"/><path d="M62 70 Q100 20 138 70 Q130 45 100 42 Q70 45 62 70Z" fill="#1d1d1d"/><path d="M30 200 Q30 130 100 128 Q170 130 170 200Z" fill="#006a4e"/></svg>`)
  }
}
