/* =========================================================
   GTO Poker Academy TH — Domain Data (6-Max 100 BB GTO)
   ========================================================= */

const RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];

// ---------------------------------------------------------
// 1. 6-Max Position Guide Data
// ---------------------------------------------------------
const POSITION_DATA = {
  UTG: {
    name: 'UTG (Under the Gun)',
    tag: 'Early Position • ต้นโต๊ะ',
    rfi: '~18% ของไพ่ทั้งหมด',
    advantage: 'เสียเปรียบตำแหน่ง (OOP)',
    desc: 'ตำแหน่งที่ต้องตัดสินใจเป็นคนแรกสุดในรอบ Preflop เนื่องจากยังมีผู้เล่นรออยู่อีกถึง 5 คนข้างหลัง โอกาสชนไพ่ Premium จึงสูงที่สุด คุณจึงต้องเปิดด้วย Range ที่แข็งแกร่งและแน่นที่สุด (Tight & Strong)',
    tips: [
      'หลีกเลี่ยงการเปิดไพ่ Offsuit ที่อ่อน เช่น ATo, KJo, QJo เพราะมักโดน Dominate',
      'ไพ่ Suited Ax ที่ดีอย่าง A5s, A4s สามารถผสมเปิดได้เพราะมี Nut Flush & Wheel Straight',
      'เมื่อโดน 3-Bet จากตำแหน่งหลัง ให้ป้องกันด้วยไพ่ที่มี Playability สูง'
    ]
  },
  HJ: {
    name: 'HJ (Hijack)',
    tag: 'Middle Position • กลางโต๊ะ',
    rfi: '~23% ของไพ่ทั้งหมด',
    advantage: 'กลางๆ',
    desc: 'ตำแหน่งถัดจาก UTG เหลือผู้เล่นข้างหลัง 4 คน ทำให้เริ่มขยาย Range ได้กว้างขึ้น สามารถเพิ่มไพ่คู่กลาง (55-66), Suited Connectors (76s, 87s) และ Broadway Offsuit อย่าง ATo, KJo เข้ามาได้',
    tips: [
      'เริ่มเปิดไพ่ Suited Broadways และ Suited Connectors มากขึ้น',
      'ระวัง CO และ BTN ที่พร้อมจะ 3-Bet Light กดดันตำแหน่งของคุณ',
      'ขนาดการเปิดมาตรฐาน 6-Max 100 BB คือ 2.2 - 2.5 BB'
    ]
  },
  CO: {
    name: 'CO (Cutoff)',
    tag: 'Late Position • ท้ายโต๊ะ',
    rfi: '~30% ของไพ่ทั้งหมด',
    advantage: 'ได้เปรียบตำแหน่งสูง',
    desc: 'ตำแหน่งที่ทำกำไรได้มากเป็นอันดับ 2 รองจาก Button เหลือผู้เล่นข้างหลังเพียง 3 คน มีโอกาสขโมย Blinds (Steal) สูงมาก และมักจะได้เล่นเป็นคนหลังๆ ในรอบ Postflop',
    tips: [
      'สามารถเปิดไพ่ Suited Ax ได้เกือบทุกใบ และไพ่คู่ได้ตั้งแต่ 22 ขึ้นไป',
      'เป็นตำแหน่งยอดเยี่ยมในการ 3-Bet ใส่ UTG/HJ เพื่อชิงอำนาจ (Initiative)',
      'เตรียมแผนรับมือการ 3-Bet จาก BTN ด้วยการ 4-Bet Bluff บ้าง (เช่น A5s, KQs)'
    ]
  },
  BTN: {
    name: 'BTN (Button / Dealer)',
    tag: 'Best Position • ตำแหน่งทองคำ',
    rfi: '~45% ของไพ่ทั้งหมด',
    advantage: 'ได้เปรียบสูงสุด (IP ทุก Street)',
    desc: 'ตำแหน่งที่ทำกำไรได้สูงที่สุดในโป๊กเกอร์! เพราะคุณจะได้ตัดสินใจเป็น "คนสุดท้าย" เสมอในรอบ Flop, Turn และ River ทำให้ควบคุมขนาด Pot, เห็นการกระทำของคู่แข่งก่อน และ Bluff ได้อย่างมีประสิทธิภาพสูงสุด',
    tips: [
      'เปิด Range กว้างได้ถึง ~45% เพื่อกดดัน SB และ BB',
      'ใช้ขนาดการเปิด 2.0 - 2.5 BB เพื่อเสี่ยงน้อยแต่ได้ผลตอบแทนคุ้มค่า',
      'ได้เปรียบในการ Realize Equity สูงสุด ทำให้ไพ่ Suited และ Connected เล่นง่ายมาก'
    ]
  },
  SB: {
    name: 'SB (Small Blind)',
    tag: 'Blinds • เสียเปรียบ Postflop',
    rfi: '~42% (Raise or Fold)',
    advantage: 'เสียเปรียบตำแหน่ง (OOP ตลอดเกม)',
    desc: 'แม้จะวางเงินไปแล้ว 0.5 BB แต่ SB เป็นตำแหน่งที่เล่นยากที่สุดในรอบ Postflop เพราะต้องพูดเป็นคนแรกเสมอในทุก Street หากทุกคนหมอบมาถึงเรา GTO แนะนำให้ใช้กลยุทธ์ "Raise or Fold" (เปิด 3 BB) เป็นหลักเมื่อเล่นในเกมที่มี Rake',
    tips: [
      'หลีกเลี่ยงการ Call (Flat) จาก SB เมื่อเจอคนเปิด ให้เน้น 3-Bet หรือ Fold (3-Bet or Fold Strategy)',
      'เมื่อเปิดสู้ BB (Blind vs Blind) ให้ใช้ Sizing 3 BB เพื่อลด Pot Odds ของ BB',
      'ต้องระวังการ Check-Call บ่อยๆ เพราะจะถูก BB ใช้ตำแหน่งกดดันได้ง่าย'
    ]
  },
  BB: {
    name: 'BB (Big Blind)',
    tag: 'Defender • ป้อมปราการสุดท้าย',
    rfi: 'Defend 40-55% vs BTN',
    advantage: 'ได้ Pot Odds ดีเยี่ยม',
    desc: 'คุณวางเงินไปแล้ว 1 BB และปิด Action ในรอบ Preflop ทำให้ได้ราคา Call (Pot Odds) ที่คุ้มค่ามาก GTO จึงกำหนดให้ BB ต้องป้องกัน (Defend) ด้วย Range ที่กว้างมากโดยเฉพาะเมื่อเจอกับ BTN ที่เปิดกว้าง',
    tips: [
      'ใช้กลยุทธ์ Polarized 3-Bet: 3-Bet ด้วยไพ่ Premium (QQ+, AK) ผสมกับไพ่ Blocker/Suited ที่มี Playability (เช่น A5s, K7s, 75s)',
      'Call ด้วยไพ่กลางๆ ที่มี Equity ดี เช่น ไพ่คู่เล็ก, Suited Connectors, และ Broadway กลางๆ',
      'บนบอร์ดต่ำๆ (เช่น 7-5-4) BB มักจะมี Nut Advantage เหนือคนเปิดต้นโต๊ะ'
    ]
  }
};

// ---------------------------------------------------------
// 2. GTO Preflop 13x13 Range Definitions
// Helper converts compact notation into { raise, call, fold } for all 169 hands
// ---------------------------------------------------------
const RANGE_META = {
  UTG: {
    title: 'UTG — Raise First In (RFI)',
    subtitle: 'เปิดเกมคนแรกจากตำแหน่งต้นโต๊ะ (6-Max 100 BB) ใช้ Range ที่แข็งแกร่งและมี Equity สูง',
    raiseLabel: 'Raise 2.5 BB',
    callLabel: 'Call',
    hands: {
      // Pairs
      'AA': [100,0], 'KK': [100,0], 'QQ': [100,0], 'JJ': [100,0], 'TT': [100,0],
      '99': [100,0], '88': [100,0], '77': [100,0], '66': [75,0], '55': [40,0],
      // Suited Ax
      'AKs': [100,0], 'AQs': [100,0], 'AJs': [100,0], 'ATs': [100,0], 'A9s': [50,0],
      'A5s': [100,0], 'A4s': [80,0], 'A3s': [35,0],
      // Suited Broadways & Connectors
      'KQs': [100,0], 'KJs': [100,0], 'KTs': [100,0], 'K9s': [45,0],
      'QJs': [100,0], 'QTs': [100,0], 'Q9s': [30,0],
      'JTs': [100,0], 'J9s': [40,0],
      'T9s': [100,0], '98s': [65,0], '87s': [50,0], '76s': [40,0], '65s': [30,0],
      // Offsuit
      'AKo': [100,0], 'AQo': [100,0], 'AJo': [100,0], 'ATo': [35,0],
      'KQo': [100,0], 'KJo': [40,0]
    }
  },
  HJ: {
    title: 'HJ — Raise First In (RFI)',
    subtitle: 'ตำแหน่งกลางโต๊ะ เหลือผู้เล่น 4 คนข้างหลัง ขยายไพ่ Suited และ Offsuit Broadway เพิ่มขึ้น',
    raiseLabel: 'Raise 2.5 BB',
    callLabel: 'Call',
    hands: {
      'AA': [100,0], 'KK': [100,0], 'QQ': [100,0], 'JJ': [100,0], 'TT': [100,0],
      '99': [100,0], '88': [100,0], '77': [100,0], '66': [100,0], '55': [85,0], '44': [45,0],
      'AKs': [100,0], 'AQs': [100,0], 'AJs': [100,0], 'ATs': [100,0], 'A9s': [100,0],
      'A8s': [75,0], 'A7s': [50,0], 'A6s': [40,0], 'A5s': [100,0], 'A4s': [100,0], 'A3s': [75,0], 'A2s': [50,0],
      'KQs': [100,0], 'KJs': [100,0], 'KTs': [100,0], 'K9s': [100,0], 'K8s': [40,0],
      'QJs': [100,0], 'QTs': [100,0], 'Q9s': [90,0],
      'JTs': [100,0], 'J9s': [100,0], 'T9s': [100,0], 'T8s': [55,0],
      '98s': [100,0], '87s': [85,0], '76s': [75,0], '65s': [65,0], '54s': [45,0],
      'AKo': [100,0], 'AQo': [100,0], 'AJo': [100,0], 'ATo': [100,0],
      'KQo': [100,0], 'KJo': [100,0], 'KTo': [40,0], 'QJo': [65,0]
    }
  },
  CO: {
    title: 'CO — Raise First In (RFI)',
    subtitle: 'ตำแหน่งท้ายโต๊ะก่อน Button เปิดได้กว้าง ~30% เพื่อชิง Pot และใช้ความได้เปรียบด้านตำแหน่ง',
    raiseLabel: 'Raise 2.5 BB',
    callLabel: 'Call',
    hands: {
      'AA': [100,0], 'KK': [100,0], 'QQ': [100,0], 'JJ': [100,0], 'TT': [100,0],
      '99': [100,0], '88': [100,0], '77': [100,0], '66': [100,0], '55': [100,0], '44': [100,0], '33': [70,0], '22': [50,0],
      'AKs': [100,0], 'AQs': [100,0], 'AJs': [100,0], 'ATs': [100,0], 'A9s': [100,0], 'A8s': [100,0],
      'A7s': [100,0], 'A6s': [100,0], 'A5s': [100,0], 'A4s': [100,0], 'A3s': [100,0], 'A2s': [100,0],
      'KQs': [100,0], 'KJs': [100,0], 'KTs': [100,0], 'K9s': [100,0], 'K8s': [100,0], 'K7s': [80,0], 'K6s': [75,0], 'K5s': [50,0],
      'QJs': [100,0], 'QTs': [100,0], 'Q9s': [100,0], 'Q8s': [85,0], 'Q7s': [35,0],
      'JTs': [100,0], 'J9s': [100,0], 'J8s': [90,0],
      'T9s': [100,0], 'T8s': [100,0], '98s': [100,0], '97s': [65,0],
      '87s': [100,0], '86s': [50,0], '76s': [100,0], '65s': [100,0], '54s': [85,0],
      'AKo': [100,0], 'AQo': [100,0], 'AJo': [100,0], 'ATo': [100,0], 'A9o': [70,0],
      'KQo': [100,0], 'KJo': [100,0], 'KTo': [100,0],
      'QJo': [100,0], 'QTo': [75,0], 'JTo': [80,0]
    }
  },
  BTN: {
    title: 'BTN — Raise First In (RFI)',
    subtitle: 'ตำแหน่งดีที่สุดบนโต๊ะ เปิดกว้าง ~45% เพื่อขโมย Blinds และใช้ความได้เปรียบ IP ตลอด Postflop',
    raiseLabel: 'Raise 2.5 BB',
    callLabel: 'Call',
    hands: {
      'AA': [100,0], 'KK': [100,0], 'QQ': [100,0], 'JJ': [100,0], 'TT': [100,0], '99': [100,0], '88': [100,0],
      '77': [100,0], '66': [100,0], '55': [100,0], '44': [100,0], '33': [100,0], '22': [100,0],
      'AKs': [100,0], 'AQs': [100,0], 'AJs': [100,0], 'ATs': [100,0], 'A9s': [100,0], 'A8s': [100,0],
      'A7s': [100,0], 'A6s': [100,0], 'A5s': [100,0], 'A4s': [100,0], 'A3s': [100,0], 'A2s': [100,0],
      'KQs': [100,0], 'KJs': [100,0], 'KTs': [100,0], 'K9s': [100,0], 'K8s': [100,0], 'K7s': [100,0],
      'K6s': [100,0], 'K5s': [100,0], 'K4s': [100,0], 'K3s': [85,0], 'K2s': [75,0],
      'QJs': [100,0], 'QTs': [100,0], 'Q9s': [100,0], 'Q8s': [100,0], 'Q7s': [100,0], 'Q6s': [100,0], 'Q5s': [85,0], 'Q4s': [60,0],
      'JTs': [100,0], 'J9s': [100,0], 'J8s': [100,0], 'J7s': [100,0], 'J6s': [55,0],
      'T9s': [100,0], 'T8s': [100,0], 'T7s': [100,0], 'T6s': [50,0],
      '98s': [100,0], '97s': [100,0], '96s': [75,0],
      '87s': [100,0], '86s': [100,0], '85s': [50,0],
      '76s': [100,0], '75s': [85,0], '65s': [100,0], '64s': [65,0], '54s': [100,0], '53s': [50,0], '43s': [40,0],
      'AKo': [100,0], 'AQo': [100,0], 'AJo': [100,0], 'ATo': [100,0], 'A9o': [100,0], 'A8o': [100,0], 'A7o': [75,0], 'A6o': [45,0], 'A5o': [75,0], 'A4o': [50,0],
      'KQo': [100,0], 'KJo': [100,0], 'KTo': [100,0], 'K9o': [100,0], 'K8o': [50,0],
      'QJo': [100,0], 'QTo': [100,0], 'Q9o': [90,0],
      'JTo': [100,0], 'J9o': [85,0], 'T9o': [80,0], '98o': [45,0]
    }
  },
  SB: {
    title: 'SB — Raise First In (3 BB)',
    subtitle: 'เมื่อทุกคนหมอบมาถึง SB เหลือสู้แค่ BB คนเดียว ใช้กลยุทธ์ Raise 3 BB เป็นหลักเพื่อลด Pot Odds ของ BB',
    raiseLabel: 'Raise 3 BB',
    callLabel: 'Limp / Call',
    hands: {
      'AA': [100,0], 'KK': [100,0], 'QQ': [100,0], 'JJ': [100,0], 'TT': [100,0], '99': [100,0], '88': [100,0],
      '77': [100,0], '66': [100,0], '55': [100,0], '44': [90,0], '33': [75,0], '22': [65,0],
      'AKs': [100,0], 'AQs': [100,0], 'AJs': [100,0], 'ATs': [100,0], 'A9s': [100,0], 'A8s': [100,0],
      'A7s': [100,0], 'A6s': [100,0], 'A5s': [100,0], 'A4s': [100,0], 'A3s': [100,0], 'A2s': [100,0],
      'KQs': [100,0], 'KJs': [100,0], 'KTs': [100,0], 'K9s': [100,0], 'K8s': [100,0], 'K7s': [100,0],
      'K6s': [100,0], 'K5s': [100,0], 'K4s': [80,0], 'K3s': [65,0], 'K2s': [55,0],
      'QJs': [100,0], 'QTs': [100,0], 'Q9s': [100,0], 'Q8s': [100,0], 'Q7s': [90,0], 'Q6s': [80,0], 'Q5s': [60,0],
      'JTs': [100,0], 'J9s': [100,0], 'J8s': [100,0], 'J7s': [80,0],
      'T9s': [100,0], 'T8s': [100,0], 'T7s': [75,0],
      '98s': [100,0], '97s': [85,0], '87s': [100,0], '86s': [75,0], '76s': [100,0], '75s': [60,0], '65s': [100,0], '54s': [90,0],
      'AKo': [100,0], 'AQo': [100,0], 'AJo': [100,0], 'ATo': [100,0], 'A9o': [100,0], 'A8o': [90,0], 'A7o': [65,0], 'A5o': [60,0],
      'KQo': [100,0], 'KJo': [100,0], 'KTo': [100,0], 'K9o': [85,0],
      'QJo': [100,0], 'QTo': [100,0], 'Q9o': [70,0],
      'JTo': [100,0], 'J9o': [65,0], 'T9o': [60,0]
    }
  },
  BB_VS_BTN: {
    title: 'BB Defense vs BTN Open (2.5 BB)',
    subtitle: 'ตัวอย่าง Mixed Strategy จริงของ GTO! มีทั้งการ 3-Bet (สีแดง) ด้วยไพ่ Polarized และการ Call (สีเขียว) เพื่อรักษา Pot Odds',
    raiseLabel: '3-Bet (11 BB)',
    callLabel: 'Call',
    hands: {
      // Pairs: QQ+ pure 3-bet, 99-JJ mix, low pairs call
      'AA': [100,0], 'KK': [100,0], 'QQ': [100,0], 'JJ': [85,15], 'TT': [65,35], '99': [45,55],
      '88': [25,75], '77': [15,85], '66': [0,100], '55': [0,100], '44': [0,100], '33': [0,100], '22': [0,100],
      // Suited Ax: Value + Blocker 3-bet bluffs (A5s, A4s, A3s)
      'AKs': [100,0], 'AQs': [100,0], 'AJs': [85,15], 'ATs': [60,40], 'A9s': [25,75], 'A8s': [15,85],
      'A7s': [15,85], 'A6s': [20,80], 'A5s': [65,35], 'A4s': [55,45], 'A3s': [35,65], 'A2s': [20,80],
      // Suited Kx
      'KQs': [90,10], 'KJs': [70,30], 'KTs': [40,60], 'K9s': [20,80], 'K8s': [10,90],
      'K7s': [35,65], 'K6s': [30,70], 'K5s': [25,75], 'K4s': [0,100], 'K3s': [0,100], 'K2s': [0,90],
      // Suited Qx
      'QJs': [60,40], 'QTs': [35,65], 'Q9s': [15,85], 'Q8s': [0,100], 'Q7s': [20,80], 'Q6s': [15,85], 'Q5s': [0,90], 'Q4s': [0,75], 'Q3s': [0,65], 'Q2s': [0,50],
      // Suited Jx & Connectors
      'JTs': [40,60], 'J9s': [20,80], 'J8s': [0,100], 'J7s': [0,100], 'J6s': [0,85], 'J5s': [0,60],
      'T9s': [30,70], 'T8s': [15,85], 'T7s': [0,100], 'T6s': [0,85],
      '98s': [25,75], '97s': [15,85], '96s': [0,90],
      '87s': [25,75], '86s': [15,85], '85s': [0,75],
      '76s': [30,70], '75s': [20,80], '65s': [30,70], '64s': [0,85], '54s': [25,75], '53s': [0,70], '43s': [0,60],
      // Offsuit
      'AKo': [100,0], 'AQo': [85,15], 'AJo': [45,55], 'ATo': [20,80], 'A9o': [0,100], 'A8o': [0,100], 'A7o': [0,90], 'A6o': [0,75], 'A5o': [15,70], 'A4o': [0,60],
      'KQo': [50,50], 'KJo': [25,75], 'KTo': [0,100], 'K9o': [0,90], 'K8o': [0,60],
      'QJo': [20,80], 'QTo': [0,100], 'Q9o': [0,80],
      'JTo': [15,85], 'J9o': [0,85], 'T9o': [0,80], '98o': [0,60]
    }
  }
};

// Dynamic GTO explanation generator for any of the 169 hands
function getHandExplanation(hand, rangeKey, r, c, f) {
  const isPair = hand.length === 2;
  const isSuited = hand.endsWith('s');
  const isBB = rangeKey === 'BB_VS_BTN';

  if (r === 100 && c === 0) {
    if (['AA', 'KK', 'QQ', 'AKs', 'AKo'].includes(hand)) {
      return `ไพ่ระดับ Premium สูงสุด! มี Equity เหนือกว่าช่วงไพ่ของคู่แข่งอย่างมหาศาล ต้อง ${isBB ? '3-Bet เพื่อสร้าง Pot ใหญ่' : 'Raise 100%'} ทุกสถานการณ์`;
    }
    if (isPair) {
      return `ไพ่คู่ ${hand} มี Showdown Value และโอกาสติด Set (~12%) ที่ทำกำไรได้สูงมากในเกม 100 BB จึงคุ้มค่าที่จะเปิด Raise 100% จากตำแหน่งนี้`;
    }
    if (isSuited && hand.startsWith('A')) {
      return `${hand} เป็นไพ่ Suited Ace ที่ยอดเยี่ยมใน GTO เพราะมีทั้ง Ace Blocker (ลดโอกาสที่คู่แข่งถือ AA/AK) และโอกาสติด Nut Flush`;
    }
    if (isSuited) {
      return `${hand} เป็นไพ่ดอกเดียวกันที่มี Playability สูงมากในรอบ Postflop สามารถติด Flush/Straight และใช้เป็น Semi-Bluff ได้ดี`;
    }
    return `${hand} มีไพ่สูง (High Card Strength) ที่แข็งแกร่งพอสำหรับตำแหน่ง ${rangeKey} สามารถเก็บ Value จากคู่ที่ต่ำกว่าได้`;
  }

  if (r > 0 && c > 0) {
    if (isBB && (hand === 'A5s' || hand === 'A4s' || hand === 'K7s' || hand === '76s')) {
      return `ตัวอย่างคลาสสิกของ GTO Polarized 3-Bet Bluff! ${hand} มีความสามารถในการเล่น Postflop ดีและมี Blocker จึงถูกนำมาผสม 3-Bet (${r}%) และ Call (${c}%) เพื่อไม่ให้ Range 3-Bet ของ BB มีแต่ไพ่ใหญ่`;
    }
    return `ไพ่ ${hand} อยู่ในจุด Mixed Strategy (${r}% Raise / ${c}% Call) เพราะ EV ของทั้งสองทางเลือกใกล้เคียงกันมาก การผสมความถี่ช่วยให้คู่แข่งอ่านช่วงไพ่ของคุณไม่ออก`;
  }

  if (c > 0 && r === 0) {
    return `ในตำแหน่ง BB คุณวางเงินไปแล้ว 1 BB ทำให้ได้ Pot Odds ที่ดีมาก ไพ่ ${hand} แม้ไม่แข็งแรงพอจะ 3-Bet แต่มี Equity เพียงพอที่จะ Call (${c}%) เพื่อดู Flop ได้อย่างคุ้มค่า`;
  }

  if (r > 0 && f > 0) {
    return `ไพ่ ${hand} อยู่บริเวณ "ขอบของ Range" (Threshold Hand) สำหรับตำแหน่ง ${rangeKey} ที่มี EV ใกล้เคียง 0 จึงใช้ Mixed Strategy เปิด Raise ${r}% และ Fold ${f}%`;
  }

  return `ไพ่ ${hand} มี Equity และ Playability ต่ำเกินไปสำหรับตำแหน่ง ${rangeKey} การฝืนเล่นจะทำให้เสีย EV ในระยะยาว (มักโดน Dominate หรือเล่นยากในรอบ Postflop) ควร Fold 100%`;
}

// ---------------------------------------------------------
// 3. Postflop Board Texture Data (BTN vs BB Single Raised Pot)
// ---------------------------------------------------------
const TEXTURE_DATA = {
  dry_high: {
    name: 'Dry High Card (บอร์ดแห้ง ไพ่สูง)',
    cards: [{ r: 'A', s: 'spade', sym: '♠' }, { r: '7', s: 'diamond', sym: '♦' }, { r: '2', s: 'club', sym: '♣' }],
    strategyBadge: 'แนะนำ: Range C-Bet 33% Pot (ความถี่สูง 80-90%)',
    btnRangeAdv: 84,
    btnNutAdv: 78,
    summary: 'บอร์ดที่ไม่มีตัวต่อ Straight และไม่มี Flush Draw (Rainbow) พร้อมไพ่ Ace สูง ทำให้ฝั่งเปิดเกม (BTN) ได้เปรียบทั้ง Range และ Nuts อย่างชัดเจน',
    details: [
      '<strong>ทำไมถึง Bet เล็ก (33% Pot)?</strong> เพราะ BB มีไพ่ที่ต่อกรได้น้อยมาก การ Bet แค่ 1/3 Pot ก็เพียงพอที่จะบีบให้ BB หมอบไพ่ที่ไม่มี Equity (เช่น KQ, JT) แล้ว',
      '<strong>ความถี่สูง (High Frequency):</strong> คุณสามารถ C-Bet ได้เกือบทั้ง Range แม้กระทั่งไพ่ที่พลาดบอร์ดอย่าง KQ หรือ 55 ก็ทำกำไรได้ทันที',
      '<strong>ฝั่ง BB รับมืออย่างไร?</strong> Check-Call ด้วย Ax ทุกตัว, 7x, คู่กลาง-เล็ก และ Backdoor Draws ที่มี Overcard; Check-Raise น้อยมาก (~8%) เฉพาะ Two Pair/Set ผสม Gutshot/Backdoor'
    ]
  },
  wet_conn: {
    name: 'Wet Connected (บอร์ดเปียก ไพ่เรียง)',
    cards: [{ r: '9', s: 'heart', sym: '♥' }, { r: '8', s: 'heart', sym: '♥' }, { r: '6', s: 'club', sym: '♣' }],
    strategyBadge: 'แนะนำ: Check บ่อย (65%) หรือ Bet ใหญ่ 75% แบบ Polarized',
    btnRangeAdv: 44,
    btnNutAdv: 38,
    summary: 'บอร์ดต่ำและเชื่อมติดกันพร้อม Flush Draw เอื้อประโยชน์ให้ฝั่ง BB ที่ Call Preflop ด้วยไพ่กลางๆ อย่าง 98s, 75s, T7s, 66 มากกว่า',
    details: [
      '<strong>ระวังโดน Check-Raise:</strong> บนบอร์ดนี้ BB มี Two Pair, Set และ Straight มากกว่าหรือเท่ากับ BTN หากคุณ C-Bet มั่วๆ จะโดน Check-Raise กดดันหนัก',
      '<strong>กลยุทธ์ GTO (IP):</strong> เน้น Check Back เพื่อควบคุมขนาด Pot ด้วยไพ่กลางๆ และเลือก Bet ขนาดใหญ่ (66-75%) เฉพาะไพ่แข็งแรงมาก (Overpair, Set) ผสมกับ Draw แรงๆ',
      '<strong>ฝั่ง BB รับมืออย่างไร?</strong> สามารถ Check-Raise ดุดันขึ้น (18-24%) ด้วย Straight, Two Pair, Set ผสม Flush Draw / OESD และบางครั้งสามารถ Lead (Donk Bet) ได้'
    ]
  },
  paired: {
    name: 'Paired Board (บอร์ดไพ่คู่)',
    cards: [{ r: 'K', s: 'diamond', sym: '♦' }, { r: 'K', s: 'spade', sym: '♠' }, { r: '4', s: 'club', sym: '♣' }],
    strategyBadge: 'แนะนำ: C-Bet เล็ก 25-33% Pot (ความถี่สูง 85%)',
    btnRangeAdv: 80,
    btnNutAdv: 75,
    summary: 'บอร์ดที่มีไพ่คู่สูง (K-K-x) ยากมากที่ฝั่ง BB จะติดไพ่ตอง (Trips) และใน Range ของ BTN มีไพ่ Kx ที่แข็งแกร่งกว่า (AK, KQ, KJ) เยอะกว่ามาก',
    details: [
      '<strong>ใช้ Sizing เล็กสุด (25-33%):</strong> เมื่อบอร์ดแห้งและคู่แข่งติดยาก การ Bet เล็กช่วยสร้างแรงกดดันมหาศาลต่อไพ่ Ace-high และคู่เล็กของ BB',
      '<strong>Slowplay บางส่วน:</strong> หากถือ Trips แรงๆ อย่าง AK หรือ KQ สามารถ Check กลับในบางความถี่เพื่อหลอกให้คู่แข่ง Bluff ในรอบ Turn',
      '<strong>ฝั่ง BB รับมืออย่างไร?</strong> ต้อง Float Call ด้วยไพ่ A-high, Q-high ที่มี Backdoor และคู่ทุกคู่ (4x, 55-QQ) เพราะถ้าหมอบง่ายเกินไปจะถูก BTN ขโมย Pot ฟรีทุกตา'
    ]
  },
  monotone: {
    name: 'Monotone Board (บอร์ด 3 ดอกเดียวกัน)',
    cards: [{ r: 'Q', s: 'spade', sym: '♠' }, { r: '8', s: 'spade', sym: '♠' }, { r: '3', s: 'spade', sym: '♠' }],
    strategyBadge: 'แนะนำ: Check สูง (60%) หรือ Bet เล็ก 33% Pot',
    btnRangeAdv: 55,
    btnNutAdv: 52,
    summary: 'บอร์ดที่เปิดโอกาสให้ติด Flush ได้ทันทีตั้งแต่ Flop ทำให้ความได้เปรียบของไพ่คู่ใหญ่ (เช่น AA, KK ที่ไม่มีโพดำ) ลดลงอย่างมาก',
    details: [
      '<strong>ห้าม Bet ใหญ่พร่ำเพรื่อ:</strong> การ Bet ใหญ่บนบอร์ด Monotone จะทำให้คู่แข่งหมอบไพ่แย่หมด เหลือแต่ Flush หรือ Flush Draw ที่แข็งแกร่ง',
      '<strong>ความสำคัญของ Blocker:</strong> ไพ่ที่มี A♠ หรือ K♠ ใบเดียวจะมีค่ามากในการ Bluff หรือ Call เพราะช่วยบล็อก Nut Flush ของคู่แข่ง',
      '<strong>ฝั่ง BB รับมืออย่างไร?</strong> ป้องกันด้วยการ Call ด้วยคู่ที่มีโพดำ 1 ใบ (เช่น Qx♠, 8x♠, A♠x) และ Check-Raise ด้วย Flush กลาง-ต่ำหรือ Set ผสม A♠/K♠ Blocker'
    ]
  }
};

// ---------------------------------------------------------
// 3B. Turn Runout Analyzer Data (Base Flop: J♠ 8♦ 4♣ | BTN vs BB)
// ---------------------------------------------------------
const TURN_BASE_FLOP = [
  { r: 'J', s: 'spade', sym: '♠' },
  { r: '8', s: 'diamond', sym: '♦' },
  { r: '4', s: 'club', sym: '♣' }
];

const TURN_RUNOUT_DATA = {
  brick: {
    label: 'Brick / Blank (ใบตาย)',
    card: { r: '2', s: 'heart', sym: '♥' },
    badge: 'แนะนำ: Overbet 125–150% Pot (Polarized)',
    btnAdv: 76,
    bbAdv: 24,
    mix: [
      { label: 'Overbet 125%', pct: 38, cls: 'seg-raise' },
      { label: 'Bet 66%', pct: 18, cls: 'seg-gold' },
      { label: 'Check', pct: 44, cls: 'seg-call' }
    ],
    summary: 'ไพ่ 2♥ ไม่เปลี่ยนโครงสร้างบอร์ดและไม่ช่วยให้ Draw ใดๆ ติด! ฝั่ง BB ที่ Check-Call Flop มักมี Range แบบ Capped (ส่วนใหญ่เป็น Jx, 8x, 99-TT, Draws และมักจะ Check-Raise Sets/Two Pair ไปแล้วตั้งแต่ Flop) ขณะที่ BTN ยังมี Overpair (AA-QQ), Sets และ AJ ครบ',
    valueHands: 'AA, KK, QQ, JJ, 88, 44, AJ (ไพ่ที่เหนือกว่า Top Pair ทั่วไปของ BB)',
    checkHands: 'KJ/QJ (บางส่วน), 8x, 99-TT (ไพ่ Showdown Value เก็บไว้ Pot Control)',
    bluffHands: 'QT, T9, 76, 65 (Open-Ended / Gutshot ที่มี Equity สูงเมื่อโดน Call)',
    keyTakeaway: 'เมื่อ Turn ออกใบตายและเรามี Nut Advantage เหนือ Capped Range ของคู่แข่ง GTO จะใช้ <strong>Overbet 125–150%</strong> เพื่อบังคับให้ Top Pair/Middle Pair ของ BB ตกอยู่ในจุดที่ตัดสินใจยากที่สุด'
  },
  overcard: {
    label: 'Overcard ช่วยฝั่งบุก (A♣)',
    card: { r: 'A', s: 'club', sym: '♣' },
    badge: 'แนะนำ: Double Barrel ความถี่สูง (66–75% Pot)',
    btnAdv: 82,
    bbAdv: 18,
    mix: [
      { label: 'Bet 75%', pct: 54, cls: 'seg-raise' },
      { label: 'Bet 33%', pct: 18, cls: 'seg-gold' },
      { label: 'Check', pct: 28, cls: 'seg-call' }
    ],
    summary: 'ไพ่ A♣ คือ "Scare Card" ที่เข้าทาง Range ของ BTN อย่างมหาศาล! BTN มีไพ่ AK, AQ, AJ, AT, A8 ครบทุกตัว ในขณะที่ BB ต้องถือไพ่ Ax ที่อ่อนกว่าหรือโดนบังคับให้หมอบ Jx/8x เมื่อโดนยิงต่อ',
    valueHands: 'AK, AQ, AJ, A8, A4, Sets (ยิงเก็บ Value หนักจาก Jx และ Ax ที่แย่กว่า)',
    checkHands: 'KK, QQ, QJ, T8 (คู่ที่ตกชั้นเป็น Second/Third Pair ควร Check เพื่อ Pot Control)',
    bluffHands: 'K9, QT, T9, 76s, 65s (ยิงกดดันให้ BB หมอบคู่ 8x และคู่เล็ก 55-77)',
    keyTakeaway: 'Overcard (A หรือ K) บน Turn เพิ่ม Range Advantage ให้ฝั่ง Pre-flop Aggressor ทันที สามารถยิง <strong>Double Barrel ความถี่สูง (~70%)</strong> ได้อย่างมีประสิทธิภาพ'
  },
  paired: {
    label: 'Board Pair (คู่กลางประกบ 8♠)',
    card: { r: '8', s: 'spade', sym: '♠' },
    badge: 'แนะนำ: Check Back สูง (~70%) หรือ Small Bet 33%',
    btnAdv: 46,
    bbAdv: 54,
    mix: [
      { label: 'Bet 33%', pct: 22, cls: 'seg-gold' },
      { label: 'Bet 75%', pct: 10, cls: 'seg-raise' },
      { label: 'Check Back', pct: 68, cls: 'seg-call' }
    ],
    summary: 'เมื่อไพ่คู่กลาง (8♠) ประกบบน Turn สัดส่วนไพ่ Trips (8x) ใน Range ของ BB จะพุ่งสูงขึ้นทันที เพราะ BB มัก Check-Call Flop ด้วย 8x เกือบทุกตัว (K8s, Q8s, T8s, 98s, 87s, 86s) ส่วน BTN จะมีสัดส่วน Jx และ Overcards มากกว่า',
    valueHands: 'JJ, 44, A8s, 98s, AA-QQ (เลือก Bet ขนาดเล็กหรือ Slowplay บางส่วน)',
    checkHands: 'AJ, KJ, QJ, 99-TT, High Cards (Check Back สูงมากเพื่อหลีกเลี่ยงการชน Trips แล้วโดน Check-Raise)',
    bluffHands: 'ลดปริมาณ Bluff ลงมาก เลือกเฉพาะ Draw แรงๆ อย่าง T9s หรือ QT ที่มี Backdoor',
    keyTakeaway: 'กฎทองของ Turn: <strong>ไพ่คู่กลาง/ล่างประกบมักช่วยฝั่ง Defender (BB)</strong> ฝั่งบุกต้องเหยียบเบรก Check Back บ่อยขึ้นและลดขนาด Bet ลง'
  },
  completing: {
    label: 'Draw Completing (ครบเรียง T♥)',
    card: { r: 'T', s: 'heart', sym: '♥' },
    badge: 'แนะนำ: Check Back สูง (~75%) เพื่อ Pot Control',
    btnAdv: 42,
    bbAdv: 58,
    mix: [
      { label: 'Bet 66%', pct: 18, cls: 'seg-raise' },
      { label: 'Bet 33%', pct: 9, cls: 'seg-gold' },
      { label: 'Check Back', pct: 73, cls: 'seg-call' }
    ],
    summary: 'ไพ่ T♥ ทำให้ไพ่เรียง Q9 และ 97 ติด Straight ทันที รวมถึงทำให้ JT, T8 กลายเป็น Two Pair! ซึ่งทั้งหมดนี้เป็นไพ่หลักที่ BB Call มาจาก Flop ทำให้ Nut Advantage พลิกมาอยู่ฝั่ง BB',
    valueHands: 'Q9s, 97s, JJ, TT, JT (Bet ขนาดกลาง-ใหญ่แบบ Polarized เฉพาะกลุ่ม Nuts)',
    checkHands: 'AA, KK, QQ, AJ, KJ, 8x (Overpair และ Top Pair กลายเป็นไพ่ Medium Strength ต้อง Check Back ทันที)',
    bluffHands: 'หยุด Bluff ด้วยไพ่ไม่มี Equity ใช้เฉพาะ Combo ที่บล็อก Straight เช่น K9s, A9s',
    keyTakeaway: 'เมื่อ Turn เปลี่ยนโครงสร้างบอร์ดให้ Draw ของคู่แข่งติด <strong>ห้ามยิง Double Barrel ด้วย Overpair/Top Pair โดยอัตโนมัติ</strong> แต่ให้ Check Back เพื่อควบคุมขนาด Pot และดู River'
  }
};

// ---------------------------------------------------------
// 3C. River Decision & Blocker Lab Data
// ---------------------------------------------------------
const RIVER_SPOTS_DATA = {
  block_bet: {
    label: 'Block Bet (Thin Value)',
    tag: 'OOP • Thin Value & Pot Control',
    position: 'BB (คุณ) vs BTN • Pot 12 BB',
    board: [
      { r: 'K', s: 'spade', sym: '♠' },
      { r: '9', s: 'diamond', sym: '♦' },
      { r: '5', s: 'club', sym: '♣' },
      { r: '2', s: 'heart', sym: '♥' },
      { r: '4', s: 'spade', sym: '♠' }
    ],
    heroCards: [
      { r: 'K', s: 'diamond', sym: '♦' },
      { r: 'T', s: 'diamond', sym: '♦' }
    ],
    badge: 'แนะนำ: Block Bet 25–33% Pot (3.5 BB)',
    mix: [
      { label: 'Bet 33%', pct: 68, cls: 'seg-emerald' },
      { label: 'Check', pct: 26, cls: 'seg-call' },
      { label: 'Bet 75%', pct: 6, cls: 'seg-raise' }
    ],
    summary: 'สถานการณ์ Flop Bet/Call แล้ว Turn Check-Check มาถึง River บอร์ดแห้งมาก คุณถือ Top Pair Kicker กลาง (KT) ซึ่งดีเกินกว่าจะ Check-Fold แต่ไม่แข็งพอจะ Bet ใหญ่ 75% (ถ้า Bet ใหญ่คู่แข่งจะ Call แค่ KQ/KJ ที่ชนะเรา)',
    blockerGood: 'เก็บ Thin Value จาก 9x, QQ, JJ, TT, A5s ที่พร้อมจ่ายราคาถูก 33% Pot',
    blockerAvoid: 'ช่วยป้องกันไม่ให้ BTN ใช้โอกาสที่เรา Check ยิง Overbet 125% บีบให้เราต้องเดาใจ',
    mathNote: 'ที่ Sizing 33% Pot คุณต้องการ Value ~80% : Bluff ~20% (อัตราส่วน 4:1) ทำให้สามารถนำ Kx กลางๆ มาเก็บกำไรได้มหาศาลโดยเสี่ยงน้อยมาก'
  },
  overbet_bluff: {
    label: 'Overbet Blocker Bluff',
    tag: 'IP • Polarized Overbet 150%',
    position: 'BTN (คุณ) vs BB • Pot 24 BB',
    board: [
      { r: 'Q', s: 'spade', sym: '♠' },
      { r: '8', s: 'spade', sym: '♠' },
      { r: '4', s: 'diamond', sym: '♦' },
      { r: '2', s: 'club', sym: '♣' },
      { r: '3', s: 'spade', sym: '♠' }
    ],
    heroCards: [
      { r: 'A', s: 'spade', sym: '♠' },
      { r: '7', s: 'heart', sym: '♥' }
    ],
    badge: 'แนะนำ: Overbet Bluff 150% Pot (36 BB)',
    mix: [
      { label: 'Overbet 150%', pct: 78, cls: 'seg-raise' },
      { label: 'Bet 75%', pct: 12, cls: 'seg-gold' },
      { label: 'Check (Give Up)', pct: 10, cls: 'seg-fold' }
    ],
    summary: 'River ออก 3♠ ครบ Flush โพดำ! คุณพลาดบอร์ดโดยสิ้นเชิง (Ace High) มี Showdown Value ต่ำมาก แต่คุณถือ A♠ ซึ่งคือ "Nut Flush Blocker" ตัวที่ทรงพลังที่สุดในสำรับ',
    blockerGood: 'ถือ A♠ บล็อก Nut Flush (A♠x♠) ของ BB ไป 100% เต็ม ทำให้ BB แทบไม่มีไพ่ระดับ Nuts ไว้ Call หรือ Raise',
    blockerAvoid: 'ถือ 7♥ ไม่ได้บล็อกไพ่ Qx/8x ที่ไม่มีโพดำซึ่งเป็นกลุ่มไพ่ที่ BB จะยอมหมอบเมื่อเจอ Overbet',
    mathNote: 'เมื่อยิง Overbet 150% Pot ตามหลัก GTO คุณสามารถผสม Bluff ได้สูงถึง <strong>37.5%</strong> ของ Range การ Bet (คู่แข่งต้อง Fold ได้ถึง 60% ตามค่า Alpha)'
  },
  bluff_catcher: {
    label: 'Bluff Catcher (Unblocking)',
    tag: 'OOP • เลือกไพ่ Call ด้วย Blocker',
    position: 'BB (คุณ) vs BTN Bet 75% Pot • Pot 30 BB',
    board: [
      { r: 'T', s: 'heart', sym: '♥' },
      { r: '8', s: 'heart', sym: '♥' },
      { r: '3', s: 'club', sym: '♣' },
      { r: '2', s: 'diamond', sym: '♦' },
      { r: '6', s: 'club', sym: '♣' }
    ],
    heroCards: [
      { r: 'A', s: 'club', sym: '♣' },
      { r: 'T', s: 'diamond', sym: '♦' }
    ],
    badge: 'แนะนำ: Call 100% (A♣T♦ ดีกว่า T♠9♥ มหาศาล!)',
    mix: [
      { label: 'Call (A♣T♦)', pct: 95, cls: 'seg-emerald' },
      { label: 'Fold', pct: 5, cls: 'seg-fold' }
    ],
    summary: 'หัวใจ Flush Draw (♥) และ Straight Draw (J9/97) พลาดหมดบน River 6♣ แล้ว BTN ยิง 75% Pot! บนจุดนี้ Top Pair ของคุณคือ Bluff Catcher แต่ทำไม GTO ถึงให้ Call <strong>A♣T♦</strong> เกือบ 100% แต่เริ่ม Fold <strong>T♠9♥</strong>?',
    blockerGood: 'A♣T♦ ไม่ถือไพ่หัวใจ (♥) เลย = <strong>Unblock Bluffs!</strong> เปิดโอกาสเต็มที่ให้คู่แข่งถือ Missed Heart Flush Draw (เช่น A♥Q♥, K♥J♥, 9♥7♥) มายิง Bluff',
    blockerAvoid: 'หากถือ T♠9♥ ไพ่ 9♥ จะไปบล็อกทั้ง Missed Flush Draw (♥) และ Missed Straight Draw (J9/97) ของคู่แข่ง ทำให้สัดส่วนที่คู่แข่งถือ Value จริงสูงขึ้นมาก',
    mathNote: 'กฎทอง Bluff Catching: <strong>อยากบล็อก Value ของคู่แข่ง และห้ามบล็อก Bluff (Missed Draws) ของคู่แข่ง!</strong>'
  },
  check_raise: {
    label: 'River Check-Raise Polarized',
    tag: 'OOP • สร้างกำไรสูงสุด & สมดุล Bluff',
    position: 'BB (คุณ) vs BTN Bet 66% Pot • Pot 36 BB',
    board: [
      { r: 'A', s: 'diamond', sym: '♦' },
      { r: 'J', s: 'club', sym: '♣' },
      { r: '7', s: 'spade', sym: '♠' },
      { r: '4', s: 'diamond', sym: '♦' },
      { r: '2', s: 'club', sym: '♣' }
    ],
    heroCards: [
      { r: '7', s: 'diamond', sym: '♦' },
      { r: '7', s: 'heart', sym: '♥' }
    ],
    badge: 'แนะนำ: Check-Raise All-In (Value) ผสม Blocker Bluff',
    mix: [
      { label: 'Check-Raise', pct: 84, cls: 'seg-raise' },
      { label: 'Check-Call', pct: 16, cls: 'seg-call' }
    ],
    summary: 'บอร์ดแห้งและ Diamond Draw พลาดบน River 2♣ ฝั่ง BTN ยิง Value Bet 3 Barrels ด้วย AK/AQ/AJ/Two Pair คุณถือ Set 77 จึงควร Check-Raise เพื่อดึง Value สูงสุดจาก Range ที่แข็งแกร่งของคู่แข่ง',
    blockerGood: 'Value Range สำหรับ River Check-Raise: Sets (77, 44, 22), Two Pair แรงๆ (AJ) ที่ชนะ Range การ Bet 3 Barrels ของคู่แข่ง',
    blockerAvoid: 'Bluff Range ที่นำมาบาลานซ์: ไพ่ที่ไม่มี Showdown Value แต่บล็อกไพ่ Call ของคู่แข่ง เช่น K♦Q♦ หรือ J♦T♦ (บล็อก AJ/JJ และพลาด Flush Draw)',
    mathNote: 'River Check-Raise เป็น Action ที่ <strong>Polarized ที่สุดในโป๊กเกอร์</strong> — ผู้เล่นทั่วไปมัก Under-bluff จุดนี้ ทำให้ในเกมจริงต้องรู้จักหา Blocker Bluff มาผสมให้สมดุล'
  }
};

// ---------------------------------------------------------
// 3D. Full Hand Walkthrough: Flop -> Turn -> River Progression
// ---------------------------------------------------------
const HAND_WALKTHROUGH = [
  {
    street: 'FLOP',
    subtitle: 'วางรากฐาน Range & เก็บ Equity',
    pot: '5.5 BB',
    stack: '97.5 BB',
    spr: '17.7',
    villainAction: 'BB Check',
    heroAction: 'BTN C-Bet 33% Pot (1.8 BB)',
    board: [
      { r: 'K', s: 'spade', sym: '♠' },
      { r: '7', s: 'diamond', sym: '♦' },
      { r: '4', s: 'spade', sym: '♠' }
    ],
    heroCards: [
      { r: 'A', s: 'spade', sym: '♠' },
      { r: 'Q', s: 'spade', sym: '♠' }
    ],
    rangeNote: 'BTN มี Range Advantage สูงมากบนบอร์ด K-high แห้งกึ่งมี Flush Draw จึงใช้ Small C-Bet (33% Pot) ด้วยความถี่สูง (~75%)',
    whyAction: 'A♠Q♠ มี Nut Flush Draw (9 Outs) + Ace Overcard (3 Outs) รวม Equity สูงมาก การ Bet 33% ช่วยเริ่มขยาย Pot ตั้งแต่ Flop และกดดันคู่เล็ก/ไพ่พลาดของ BB ทันที'
  },
  {
    street: 'TURN',
    subtitle: 'Polarize Range & ยิง Overbet กดดัน Capped Range',
    pot: '9.1 BB',
    stack: '95.7 BB',
    spr: '10.5',
    villainAction: 'BB Check (หลัง Call Flop)',
    heroAction: 'BTN Overbet 125% Pot (11.4 BB)',
    board: [
      { r: 'K', s: 'spade', sym: '♠' },
      { r: '7', s: 'diamond', sym: '♦' },
      { r: '4', s: 'spade', sym: '♠' },
      { r: '2', s: 'club', sym: '♣' }
    ],
    heroCards: [
      { r: 'A', s: 'spade', sym: '♠' },
      { r: 'Q', s: 'spade', sym: '♠' }
    ],
    rangeNote: 'ใบ 2♣ เป็น Brick สนิท! BB ที่แค่ Call Flop มี Range แบบ Capped (ส่วนใหญ่เป็น Kx กลางๆ, 7x, Flush Draw) ส่วน BTN ยังมี AK, AA, KK, 77, 44 ครบ',
    whyAction: 'นี่คือจุด Semi-Bluff Overbet ระดับตำรา! เรายิง 125% Pot เพื่อบีบให้ 7x, 4x และคู่ 55-QQ ของ BB ต้องหมอบ และหากโดน Kx Call เรายังมี 12 Outs (Nut Flush + Ace) ลุ้นชนะบน River!'
  },
  {
    street: 'RIVER',
    subtitle: 'ดึง Value สูงสุดเมื่อติด Nuts (Geometric Sizing)',
    pot: '31.9 BB',
    stack: '84.3 BB',
    spr: '2.6',
    villainAction: 'BB Check (หลัง Call Turn)',
    heroAction: 'BTN Overbet Value 125% Pot (40 BB)',
    board: [
      { r: 'K', s: 'spade', sym: '♠' },
      { r: '7', s: 'diamond', sym: '♦' },
      { r: '4', s: 'spade', sym: '♠' },
      { r: '2', s: 'club', sym: '♣' },
      { r: '9', s: 'spade', sym: '♠' }
    ],
    heroCards: [
      { r: 'A', s: 'spade', sym: '♠' },
      { r: 'Q', s: 'spade', sym: '♠' }
    ],
    rangeNote: 'ใบ 9♠ ทำให้ Nut Flush ของเราติดสมบูรณ์! ด้วย SPR ที่เหลือแค่ 2.6 จากการขยาย Pot บน Turn ทำให้เรามีพื้นที่ยิง Value ขนาดใหญ่ได้เต็มที่',
    whyAction: 'เมื่อเราถือ Absolute Nuts (A♠Q♠) เราจะยิง Value ขนาดใหญ่ 125% Pot เพื่อเก็บกำไรสูงสุดจาก Kx แข็งแรง, Two Pair, Sets และ Flush ที่ต่ำกว่าของ BB โดยบาลานซ์กับ Bluff ที่ถือโพดำ Blocker เช่น J♠T♥ หรือ 6♦5♦'
  }
];

// ---------------------------------------------------------
// 4. Interactive GTO Trainer Scenarios
// ---------------------------------------------------------
const TRAINER_SCENARIOS = [
  {
    street: 'preflop',
    category: 'Preflop • 3-Bet Light',
    villainPos: 'CO',
    villainStack: '97.5 BB',
    villainAction: 'Raise 2.5 BB',
    heroPos: 'BTN (คุณ)',
    heroStack: '100 BB',
    pot: '4.0 BB',
    board: [],
    heroCards: [{ r: 'A', s: 'heart', sym: '♥' }, { r: '5', s: 'heart', sym: '♥' }],
    title: 'CO เปิด Raise 2.5 BB — คุณอยู่ที่ BTN ถือ A♥5♥ ควรทำอย่างไร?',
    desc: 'เกม 6-Max Cash Game (100 BB) ทุกคนก่อนหน้าหมอบหมด ถึงตาคุณตัดสินใจที่ปุ่ม Button',
    options: [
      { id: 'fold', label: 'Fold (หมอบ)', style: 'style-fold' },
      { id: 'call', label: 'Call 2.5 BB', style: 'style-call' },
      { id: '3bet', label: '3-Bet 7.5 BB', style: 'style-raise' }
    ],
    correctId: '3bet',
    freqs: 'GTO Mix: 3-Bet 85% • Call 15% • Fold 0%',
    explanation: 'A5s คือไพ่ "3-Bet Bluff" ที่ดีที่สุดในโลกของ GTO! เพราะ (1) มี Ace Blocker ลดโอกาสที่ CO จะถือ AA/AK (2) หากโดน Call ยังเล่น Postflop ง่ายมากด้วยโอกาสติด Nut Flush และ Wheel Straight (A-2-3-4-5) และ (3) หากโดน 4-Bet ก็สามารถหมอบได้ง่ายโดยไม่เสียดาย Equity'
  },
  {
    street: 'flop',
    category: 'Flop • Dry Board C-Bet',
    villainPos: 'BB',
    villainStack: '97.5 BB',
    villainAction: 'Check',
    heroPos: 'BTN (คุณ)',
    heroStack: '97.5 BB',
    pot: '5.5 BB',
    board: [
      { r: 'K', s: 'spade', sym: '♠' },
      { r: '7', s: 'diamond', sym: '♦' },
      { r: '2', s: 'club', sym: '♣' }
    ],
    heroCards: [{ r: 'Q', s: 'heart', sym: '♥' }, { r: 'J', s: 'heart', sym: '♥' }],
    title: 'คุณเปิดจาก BTN แล้ว BB Call — Flop ออก K♠7♦2♣ BB Check คุณถือ Q♥J♥',
    desc: 'คุณพลาดบอร์ดโดยสิ้นเชิง มีเพียง Backdoor Flush/Straight Draw และไพ่สูง Q-J',
    options: [
      { id: 'check', label: 'Check Back', style: 'style-call' },
      { id: 'bet33', label: 'Bet 33% Pot (1.8 BB)', style: 'style-raise' },
      { id: 'bet100', label: 'Bet 100% Pot (5.5 BB)', style: 'style-raise' }
    ],
    correctId: 'bet33',
    freqs: 'GTO Mix: Bet 33% (88%) • Check (12%) • Bet 100% (0%)',
    explanation: 'บอร์ด K-7-2 Rainbow แห้งมากและเอื้อให้ BTN มี Range Advantage มหาศาล GTO จึงใช้กลยุทธ์ "Range C-Bet เล็ก 33%" เพื่อทำกำไรทันทีจากไพ่ที่ BB พลาดบอร์ด และยังกดดันให้คู่แข่งที่มีคู่เล็กหรือ Ace-high เล่นลำบาก โดยที่เราลงทุนน้อยมาก'
  },
  {
    street: 'flop',
    category: 'Flop • Wet Board Pot Control',
    villainPos: 'BB',
    villainStack: '97.5 BB',
    villainAction: 'Check',
    heroPos: 'UTG (คุณ)',
    heroStack: '97.5 BB',
    pot: '5.5 BB',
    board: [
      { r: '8', s: 'club', sym: '♣' },
      { r: '7', s: 'club', sym: '♣' },
      { r: '5', s: 'diamond', sym: '♦' }
    ],
    heroCards: [{ r: 'A', s: 'spade', sym: '♠' }, { r: 'K', s: 'heart', sym: '♥' }],
    title: 'คุณเปิดจาก UTG แล้ว BB Call — Flop ออก 8♣7♣5♦ BB Check คุณถือ A♠K♥',
    desc: 'บอร์ดต่ำและเชื่อมติดกันมาก มีทั้ง Straight Draw และ Flush Draw',
    options: [
      { id: 'check', label: 'Check Back', style: 'style-call' },
      { id: 'bet33', label: 'Bet 33% Pot', style: 'style-raise' },
      { id: 'bet75', label: 'Bet 75% Pot', style: 'style-raise' }
    ],
    correctId: 'check',
    freqs: 'GTO Mix: Check 82% • Bet 33% (18%) • Bet 75% (0%)',
    explanation: 'บนบอร์ด 8-7-5 ฝั่ง BB มีความได้เปรียบทั้ง Range และ Nuts (BB มี 96s, 64s, 87s, 75s, 55 เยอะมาก ขณะที่ UTG แทบไม่มีเลย) การ C-Bet ด้วย AK ที่ไม่มี Backdoor Flush Draw จะเสี่ยงโดน Check-Raise ทิ้ง Equity ฟรีๆ GTO จึงให้ Check Back เป็นหลัก'
  },
  {
    street: 'flop',
    category: 'Flop • BB Check-Raise',
    villainPos: 'BTN',
    villainStack: '95.7 BB',
    villainAction: 'C-Bet 33% Pot (1.8 BB)',
    heroPos: 'BB (คุณ)',
    heroStack: '97.5 BB',
    pot: '7.3 BB',
    board: [
      { r: '7', s: 'heart', sym: '♥' },
      { r: '6', s: 'heart', sym: '♥' },
      { r: '4', s: 'club', sym: '♣' }
    ],
    heroCards: [{ r: '9', s: 'heart', sym: '♥' }, { r: '5', s: 'heart', sym: '♥' }],
    title: 'BTN C-Bet 33% บนบอร์ดต่ำเปียก 7♥6♥4♣ — คุณอยู่ที่ BB ถือ 9♥5♥ (Combo Draw)',
    desc: 'คุณมีทั้ง Flush Draw + Gutshot + Backdoor และบอร์ดนี้เอื้อ Nut Advantage ให้ BB เต็มที่',
    options: [
      { id: 'fold', label: 'Fold (หมอบ)', style: 'style-fold' },
      { id: 'call', label: 'Check-Call 1.8 BB', style: 'style-call' },
      { id: 'raise', label: 'Check-Raise 7.5 BB', style: 'style-raise' }
    ],
    correctId: 'raise',
    freqs: 'GTO Mix: Check-Raise 80% • Check-Call 20% • Fold 0%',
    explanation: 'บนบอร์ดต่ำเชื่อมติดกัน (7-6-4) ฝั่ง BB มีความได้เปรียบด้าน Nuts (85s, 76s, 64s, 44, 66, 77) สูงมาก การ Check-Raise ด้วย Combo Draw อย่าง 9♥5♥ (Flush Draw + Gutshot 8) ช่วยทั้งสร้าง Fold Equity ทันทีและขยาย Pot เมื่อ Draw ของคุณติด รวมถึงบาลานซ์กับไพ่ Value Sets/Two Pair ของ BB'
  },
  {
    street: 'turn',
    category: 'Turn • Overbet on Brick',
    villainPos: 'BB',
    villainStack: '95.7 BB',
    villainAction: 'Check',
    heroPos: 'BTN (คุณ)',
    heroStack: '95.7 BB',
    pot: '9.1 BB',
    board: [
      { r: 'J', s: 'spade', sym: '♠' },
      { r: '8', s: 'diamond', sym: '♦' },
      { r: '4', s: 'club', sym: '♣' },
      { r: '2', s: 'heart', sym: '♥' }
    ],
    heroCards: [{ r: 'K', s: 'spade', sym: '♠' }, { r: 'K', s: 'heart', sym: '♥' }],
    title: 'Flop J♠8♦4♣ คุณ C-Bet 33% แล้ว BB Call — Turn ออก 2♥ (ใบตาย) คุณถือ K♠K♥',
    desc: 'BB Check ให้คุณอีกครั้ง Range ของ BB เป็น Capped Range ขณะที่คุณถือ Overpair แรงมาก',
    options: [
      { id: 'check', label: 'Check Back', style: 'style-call' },
      { id: 'bet33', label: 'Bet 33% Pot (3 BB)', style: 'style-call' },
      { id: 'overbet', label: 'Overbet 125% Pot (11.4 BB)', style: 'style-raise' }
    ],
    correctId: 'overbet',
    freqs: 'GTO Mix: Overbet 125% (78%) • Bet 75% (20%) • Check (2%)',
    explanation: 'บน Turn ใบตาย (2♥) ฝั่ง BTN มี Nut Advantage เหนือ Capped Range ของ BB อย่างชัดเจน (BB มัก Check-Raise Sets/Two Pair ไปแล้วตั้งแต่ Flop) การยิง Overbet 125% ด้วย KK จะดึง Value มหาศาลจาก Jx, 8x และ Straight Draws รวมถึงเตรียม SPR ให้พร้อม All-In บน River'
  },
  {
    street: 'turn',
    category: 'Turn • Board Pair Pot Control',
    villainPos: 'BB',
    villainStack: '95.7 BB',
    villainAction: 'Check',
    heroPos: 'BTN (คุณ)',
    heroStack: '95.7 BB',
    pot: '9.1 BB',
    board: [
      { r: 'A', s: 'spade', sym: '♠' },
      { r: '9', s: 'diamond', sym: '♦' },
      { r: '4', s: 'club', sym: '♣' },
      { r: '9', s: 'spade', sym: '♠' }
    ],
    heroCards: [{ r: 'A', s: 'heart', sym: '♥' }, { r: 'T', s: 'heart', sym: '♥' }],
    title: 'Flop A♠9♦4♣ คุณ C-Bet 33% แล้ว BB Call — Turn ออก 9♠ ประกบคู่กลาง คุณถือ A♥T♥',
    desc: 'BB Check มาให้คุณอีกครั้ง บอร์ดมีคู่ 99 ประกบซึ่งเข้าทาง Calling Range ของ BB มาก',
    options: [
      { id: 'check', label: 'Check Back (Pot Control)', style: 'style-call' },
      { id: 'bet75', label: 'Bet 75% Pot (6.8 BB)', style: 'style-raise' },
      { id: 'overbet', label: 'Overbet 125% Pot (11.4 BB)', style: 'style-raise' }
    ],
    correctId: 'check',
    freqs: 'GTO Mix: Check Back 76% • Bet 33% (24%) • Bet 75%+ (0%)',
    explanation: 'เมื่อไพ่คู่กลาง (9♠) ประกบบน Turn สัดส่วนไพ่ Trips (9x) ใน Range ของ BB จะเพิ่มขึ้นมาก (เช่น K9s, Q9s, J9s, T9s, 98s, A9) ไพ่ A♥T♥ จึงกลายเป็นไพ่ Showdown Value ที่ไม่ควรขยาย Pot ใหญ่ การ Check Back ช่วยป้องกันการโดน Check-Raise และยังเปิดโอกาสให้ BB Bluff บน River'
  },
  {
    street: 'preflop',
    category: 'Preflop • BB Defense',
    villainPos: 'BTN',
    villainStack: '97.5 BB',
    villainAction: 'Raise 2.5 BB',
    heroPos: 'BB (คุณ)',
    heroStack: '99 BB',
    pot: '4.0 BB',
    board: [],
    heroCards: [{ r: '8', s: 'diamond', sym: '♦' }, { r: '6', s: 'diamond', sym: '♦' }],
    title: 'BTN เปิด 2.5 BB, SB หมอบ — คุณอยู่ที่ BB ถือ 8♦6♦ ควรทำอย่างไร?',
    desc: 'คุณต้องจ่ายเพิ่มอีกแค่ 1.5 BB เพื่อชิง Pot รวม 5.5 BB (ต้องการ Equity แค่ ~27%)',
    options: [
      { id: 'fold', label: 'Fold (หมอบ)', style: 'style-fold' },
      { id: 'call', label: 'Call 1.5 BB', style: 'style-call' },
      { id: '3bet', label: '3-Bet 11 BB', style: 'style-raise' }
    ],
    correctId: 'call',
    freqs: 'GTO Mix: Call 85% • 3-Bet 15% • Fold 0%',
    explanation: 'ผู้เล่นมือใหม่มักจะหมอบไพ่อย่าง 86s บ่อยเกินไป (Over-folding) แต่ในหลัก GTO คุณได้ Pot Odds ดีมากเมื่ออยู่ BB และ BTN เปิดกว้างถึง ~45% ไพ่ Suited One-Gapper อย่าง 86s สามารถติด Straight/Flush ได้ดีจึงควร Call Defend เกือบ 100% (และผสม 3-Bet บ้างเล็กน้อย)'
  },
  {
    street: 'river',
    category: 'River • Blocker Bluff Catcher',
    villainPos: 'BTN',
    villainStack: '62 BB',
    villainAction: 'Bet 75% Pot (18 BB)',
    heroPos: 'BB (คุณ)',
    heroStack: '62 BB',
    pot: '42 BB',
    board: [
      { r: 'J', s: 'spade', sym: '♠' },
      { r: '9', s: 'spade', sym: '♠' },
      { r: '4', s: 'diamond', sym: '♦' },
      { r: '2', s: 'club', sym: '♣' },
      { r: '6', s: 'spade', sym: '♠' }
    ],
    heroCards: [{ r: 'A', s: 'spade', sym: '♠' }, { r: 'J', s: 'heart', sym: '♥' }],
    title: 'River ออก 6♠ ครบ Flush — BTN Bet 75% Pot คุณถือ Top Pair (A♠J♥)',
    desc: 'บอร์ดมีโพดำ 3 ใบ แต่คุณถือ A♠ อยู่ในมือ (Nut Flush Blocker)',
    options: [
      { id: 'fold', label: 'Fold (หมอบ)', style: 'style-fold' },
      { id: 'call', label: 'Call 18 BB', style: 'style-call' },
      { id: 'raise', label: 'Raise All-in', style: 'style-raise' }
    ],
    correctId: 'call',
    freqs: 'GTO Mix: Call 92% • Fold 8% • Raise 0%',
    explanation: 'นี่คือพลังของ Blocker ใน GTO! การที่คุณถือ A♠ อยู่กับตัวช่วยตัด Combo ที่คู่แข่งจะถือ Nut Flush ออกไปทั้งหมด ในขณะที่มือคุณยังชนะ Bluff ทุกตัวของคู่แข่ง (เช่น Missed Straight Draw อย่าง QT, T8) จึงเป็น Bluff Catcher เกรด A ที่ต้อง Call'
  },
  {
    street: 'river',
    category: 'River • Thin Value Block Bet',
    villainPos: 'BTN',
    villainStack: '94.5 BB',
    villainAction: 'รอตัดสินใจ (Turn Check-Check)',
    heroPos: 'BB (คุณ)',
    heroStack: '94.5 BB',
    pot: '5.5 BB',
    board: [
      { r: 'K', s: 'club', sym: '♣' },
      { r: '8', s: 'diamond', sym: '♦' },
      { r: '3', s: 'spade', sym: '♠' },
      { r: '5', s: 'heart', sym: '♥' },
      { r: '2', s: 'diamond', sym: '♦' }
    ],
    heroCards: [{ r: 'K', s: 'spade', sym: '♠' }, { r: 'J', s: 'spade', sym: '♠' }],
    title: 'Flop และ Turn ต่างฝ่ายต่าง Check — River 2♦ ถึงตาคุณ OOP (BB) ถือ K♠J♠',
    desc: 'บอร์ดแห้งมากและ BTN Check Back มา 2 ถนนแล้ว ทำให้ Range ของ BTN มักเป็นคู่กลาง (8x, 99-QQ) หรือ Ace-high',
    options: [
      { id: 'check', label: 'Check', style: 'style-call' },
      { id: 'bet33', label: 'Block Bet 33% Pot (1.8 BB)', style: 'style-raise' },
      { id: 'overbet', label: 'Overbet 150% Pot (8.3 BB)', style: 'style-raise' }
    ],
    correctId: 'bet33',
    freqs: 'GTO Mix: Block Bet 33% (72%) • Bet 66% (20%) • Check (8%)',
    explanation: 'เมื่อคู่แข่ง Check Back 2 ถนนบนบอร์ดแห้ง Range ของเขาจะเต็มไปด้วยไพ่ Showdown Value ระดับกลาง (8x, QQ-99, 5x) ที่จะไม่ยอมจ่าย Overbet 150% แต่พร้อมจ่ายราคาถูก 33% Pot! การใช้ Block Bet 33% จึงเป็นวิธีเก็บ Thin Value ที่มี EV สูงสุดตามหลัก GTO'
  },
  {
    street: 'river',
    category: 'River • MDF & Overbet Defense',
    villainPos: 'CO',
    villainStack: '50 BB',
    villainAction: 'Overbet 150% Pot (30 BB)',
    heroPos: 'BB (คุณ)',
    heroStack: '50 BB',
    pot: '50 BB',
    board: [
      { r: 'A', s: 'diamond', sym: '♦' },
      { r: 'T', s: 'club', sym: '♣' },
      { r: '5', s: 'heart', sym: '♥' },
      { r: '3', s: 'spade', sym: '♠' },
      { r: '2', s: 'diamond', sym: '♦' }
    ],
    heroCards: [{ r: 'T', s: 'heart', sym: '♥' }, { r: '9', s: 'heart', sym: '♥' }],
    title: 'CO ยิง Overbet 150% Pot บน River — คุณถือคู่กลาง (T♥9♥) ควรทำอย่างไร?',
    desc: 'ตามสูตร MDF เมื่อเจอ Overbet 150% Pot คุณต้องป้องกันเพียง 40% ของ Range เท่านั้น (สามารถ Fold ได้ถึง 60%)',
    options: [
      { id: 'fold', label: 'Fold (หมอบ)', style: 'style-fold' },
      { id: 'call', label: 'Call 30 BB', style: 'style-call' }
    ],
    correctId: 'fold',
    freqs: 'GTO Mix: Fold 98% • Call 2%',
    explanation: 'เมื่อคู่แข่งใช้ Sizing ใหญ่ระดับ Overbet (150% Pot) ค่า MDF ของคุณจะลดลงเหลือเพียง 40% เท่านั้น คุณสามารถหมอบไพ่ระดับกลาง-อ่อน (อย่าง Second Pair ที่ไม่มี Blocker ดีๆ) ได้อย่างสบายใจ แล้วเก็บเฉพาะไพ่ Top 40% ของ Range (เช่น Ax ดีๆ, Two Pair+) ไว้ Call เพื่อป้องกันไม่ให้ถูกเอาเปรียบ'
  }
];
