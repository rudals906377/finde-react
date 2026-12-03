import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCustomerName, useShop } from './ShopContext.jsx';
import { todayKey, won } from './demoData.js';
import Modal from './Modal.jsx';
import { asset } from '../asset.js';

const onboardingSteps = [
  { key: 'profile', title: '매장 프로필 채우기', desc: '사진·주소·영업시간이 있으면 고객이 찾기 쉬워요', to: '../profile' },
  { key: 'prices', title: '시술·가격 올리기', desc: '고객이 가격을 미리 볼 수 있어요', to: '../profile' },
  { key: 'artists', title: '아티스트 초대하기', desc: '혼자 운영하면 건너뛰어도 돼요', to: '../profile' },
  { key: 'qr', title: '매장 QR 붙이기', desc: '고객이 찍으면 앱에 우리 매장이 추가돼요' },
  { key: 'import', title: '고객 명단 가져오기', desc: '쓰던 고객 명단을 옮겨요', to: '../customers' },
];

export default function TodayPage() {
  const { state, dispatch } = useShop();
  const nameOf = useCustomerName();
  const [qrOpen, setQrOpen] = useState(false);
  const today = todayKey();

  const summary = useMemo(() => {
    const todays = state.reservations.filter((r) => r.date === today).sort((a, b) => a.time.localeCompare(b.time));
    return {
      reservations: todays,
      left: todays.filter((r) => r.status === 'booked').length,
      needRecord: todays.filter((r) => r.status === 'done' && !r.recorded),
      sales: state.sales.filter((s) => s.date === today).reduce((sum, s) => sum + s.amount, 0),
      unread: state.threads.reduce((sum, t) => sum + t.unread, 0),
    };
  }, [state, today]);

  const done = onboardingSteps.filter((step) => state.onboarding[step.key]).length;

  const cards = [
    { label: '오늘 예약', value: `${summary.reservations.length}건`, sub: `남은 예약 ${summary.left}건`, to: '../board' },
    { label: '오늘 매출', value: won(summary.sales), sub: '열어서 확인', to: '../sales' },
    { label: '답장 기다리는 문의', value: `${summary.unread}건`, sub: '고객이 보낸 문의', to: '../inbox' },
    { label: '오늘 기록 보완하기', value: `${summary.needRecord.length}건`, sub: '방문 완료 뒤 매출 입력', to: '../sales' },
  ];

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{state.shop.name} 매장 업무</h1>
          <p>오늘 한눈에 보고, 지금 할 일부터 끝내요.</p>
        </div>
        <button type="button" className="button" onClick={() => setQrOpen(true)}>
          매장 QR 보기
        </button>
      </div>

      <section aria-label="오늘 한눈에">
        <h2 className="section-title">오늘 한눈에</h2>
        <div className="stat-grid">
          {cards.map((card) => (
            <Link className="stat-card" to={card.to} key={card.label}>
              <span>{card.label}</span>
              <strong>{card.value}</strong>
              <small>{card.sub} ›</small>
            </Link>
          ))}
        </div>
      </section>

      <div className="two-col">
        <section className="panel">
          <div className="panel-head">
            <h2>처음 할 일 · {done}/{onboardingSteps.length}</h2>
            <div className="progress" aria-hidden="true">
              <span style={{ width: `${(done / onboardingSteps.length) * 100}%` }} />
            </div>
          </div>
          <ul className="check-list">
            {onboardingSteps.map((step) => {
              const checked = state.onboarding[step.key];
              return (
                <li key={step.key} className={checked ? 'is-done' : ''}>
                  <button
                    type="button"
                    className="check"
                    aria-pressed={checked}
                    aria-label={`${step.title} ${checked ? '완료 취소' : '완료로 표시'}`}
                    onClick={() => dispatch({ type: 'toggleOnboarding', key: step.key })}
                  >
                    {checked ? '✓' : ''}
                  </button>
                  <div>
                    <strong>{step.title}</strong>
                    <small>{step.desc}</small>
                  </div>
                  {checked ? (
                    <span className="tag">완료</span>
                  ) : step.to ? (
                    <Link className="text-button" to={step.to}>
                      하기 ›
                    </Link>
                  ) : (
                    <button type="button" className="text-button" onClick={() => setQrOpen(true)}>
                      하기 ›
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>오늘 방문</h2>
            <Link className="text-button" to="../board">
              예약판 ›
            </Link>
          </div>
          {summary.reservations.length === 0 ? (
            <p className="empty">오늘 예약이 없어요.</p>
          ) : (
            <ul className="visit-list">
              {summary.reservations.map((r) => (
                <li key={r.id}>
                  <time>{r.time}</time>
                  <div>
                    <strong>{nameOf(r.customerId)}</strong>
                    <small>
                      {r.procedure} · {r.artist}
                    </small>
                  </div>
                  <span className={`status status-${r.status}`}>{r.status === 'done' ? '방문 완료' : '예약'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {qrOpen && (
        <Modal title={`${state.shop.name} 고객용 FINDE QR`} onClose={() => setQrOpen(false)}>
          <div className="qr-box">
            <img src={asset('mark.svg')} alt="" width="96" />
            <p>
              발급 코드: <strong>{state.shop.code.toUpperCase()}</strong>
            </p>
            <p className="muted">고객이 FINDE 앱에서 이 코드를 입력하거나 QR을 찍으면 우리 매장이 추가돼요.</p>
            <button
              type="button"
              className="button is-primary"
              onClick={() => {
                navigator.clipboard?.writeText(state.shop.code.toUpperCase());
                if (!state.onboarding.qr) dispatch({ type: 'toggleOnboarding', key: 'qr' });
                setQrOpen(false);
              }}
            >
              코드 복사하고 완료로 표시
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
