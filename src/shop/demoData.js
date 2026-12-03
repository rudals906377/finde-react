export const ARTISTS = ['곽두철', '이서연', '담당 없음'];
export const PAYMENT_METHODS = ['카드', '현금', '계좌이체', '회원권'];
export const PROCEDURES = [
  { name: '여성 커트', price: 25000, cycleDays: 35 },
  { name: '앞머리 커트', price: 8000, cycleDays: 21 },
  { name: '셋팅펌', price: 120000, cycleDays: 90 },
  { name: '뿌리 염색', price: 60000, cycleDays: 42 },
  { name: '두피 클리닉', price: 40000, cycleDays: 28 },
  { name: '집중 클리닉', price: 45000, cycleDays: 28 },
];

export function todayKey(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function won(value) {
  return `${Number(value || 0).toLocaleString('ko-KR')}원`;
}

export function createInitialState() {
  return {
    shop: {
      name: '파인드 헤어',
      category: '헤어',
      address: '경기도 파주시 해올로 20',
      phone: '031-000-0000',
      hours: '매일 10:00 ~ 20:00',
      intro: '편하게 이야기 나누며 나에게 맞는 스타일을 찾아드려요.',
      reservationLink: '',
      code: 'fd7k2q',
    },
    onboarding: {
      profile: true,
      prices: true,
      artists: true,
      qr: false,
      import: false,
    },
    customers: [
      { id: 'u1', name: '김하린', phone: '010-1234-5678', artist: '곽두철', connected: true, memo: '두피가 예민해요' },
      { id: 'u2', name: '정우진', phone: '010-2222-3333', artist: '곽두철', connected: true, memo: '' },
      { id: 'u3', name: '한지민', phone: '010-4444-5555', artist: '이서연', connected: true, memo: '펌 유지 기간이 짧은 편' },
      { id: 'u4', name: '박서준', phone: '010-6666-7777', artist: '담당 없음', connected: false, memo: '' },
      { id: 'u5', name: '오수아', phone: '010-8888-9999', artist: '이서연', connected: false, memo: '' },
    ],
    reservations: [
      { id: 'r1', date: todayKey(), time: '11:00', customerId: 'u2', artist: '곽두철', procedure: '두피 클리닉', status: 'done', recorded: true },
      { id: 'r2', date: todayKey(), time: '13:00', customerId: 'u1', artist: '곽두철', procedure: '앞머리 커트', status: 'booked' },
      { id: 'r3', date: todayKey(), time: '13:00', customerId: 'u3', artist: '이서연', procedure: '셋팅펌', status: 'booked' },
      { id: 'r4', date: todayKey(), time: '15:00', customerId: 'u1', artist: '곽두철', procedure: '여성 커트', status: 'booked' },
      { id: 'r5', date: todayKey(1), time: '14:00', customerId: 'u5', artist: '이서연', procedure: '뿌리 염색', status: 'booked' },
    ],
    sales: [
      { id: 's1', date: todayKey(), customerId: 'u2', procedure: '두피 클리닉', artist: '곽두철', method: '카드', amount: 40000 },
      { id: 's2', date: todayKey(-1), customerId: 'u3', procedure: '셋팅펌', artist: '이서연', method: '계좌이체', amount: 120000 },
      { id: 's3', date: todayKey(-3), customerId: 'u1', procedure: '집중 클리닉', artist: '곽두철', method: '회원권', amount: 45000 },
      { id: 's4', date: todayKey(-6), customerId: 'u4', procedure: '여성 커트', artist: '담당 없음', method: '현금', amount: 25000 },
      { id: 's5', date: todayKey(-9), customerId: 'u1', procedure: '여성 커트', artist: '곽두철', method: '회원권', amount: 25000 },
      { id: 's6', date: todayKey(-12), customerId: 'u5', procedure: '뿌리 염색', artist: '이서연', method: '카드', amount: 60000 },
    ],
    passes: [
      {
        id: 'p1',
        customerId: 'u1',
        name: '정액권 30만 원',
        total: 300000,
        history: [
          { id: 'h1', date: todayKey(-30), amount: 155000, memo: '셋팅펌·클리닉' },
          { id: 'h2', date: todayKey(-9), amount: 25000, memo: '여성 커트' },
          { id: 'h3', date: todayKey(-3), amount: 45000, memo: '집중 클리닉' },
        ],
      },
      { id: 'p2', customerId: 'u3', name: '정액권 20만 원', total: 200000, history: [] },
    ],
    threads: [
      {
        id: 't1',
        customerId: 'u1',
        unread: 2,
        messages: [
          { id: 'm1', from: 'shop', text: '하린님, 지난번 클리닉 뒤로 두피는 괜찮으세요?', at: '어제 18:02' },
          { id: 'm2', from: 'customer', text: '네 훨씬 좋아요!', at: '어제 20:15' },
          { id: 'm3', from: 'customer', text: '오늘 1시 예약 맞죠? 조금 일찍 가도 될까요?', at: '오늘 09:41' },
        ],
      },
      {
        id: 't2',
        customerId: 'u3',
        unread: 0,
        messages: [
          { id: 'm4', from: 'customer', text: '펌 하고 머리 감아도 되나요?', at: '그제 21:10' },
          { id: 'm5', from: 'shop', text: '하루 지나고 감으시면 돼요 :)', at: '그제 21:30' },
        ],
      },
    ],
  };
}
