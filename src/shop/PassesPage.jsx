import { useState } from 'react';
import { passRemaining, useCustomerName, useShop } from './ShopContext.jsx';
import { todayKey, won } from './demoData.js';
import Modal from './Modal.jsx';

const PRESETS = [100000, 200000, 300000, 500000];

export default function PassesPage() {
  const { state, dispatch } = useShop();
  const nameOf = useCustomerName();
  const [selling, setSelling] = useState(false);
  const [sale, setSale] = useState({ customerId: state.customers[0]?.id, total: PRESETS[2] });
  const [openId, setOpenId] = useState(null);

  const totalRemaining = state.passes.reduce((sum, p) => sum + passRemaining(p), 0);

  const sell = (event) => {
    event.preventDefault();
    const total = Number(sale.total);
    dispatch({
      type: 'addPass',
      pass: { customerId: sale.customerId, total, name: `정액권 ${total / 10000}만 원` },
    });
    dispatch({
      type: 'addSale',
      sale: { date: todayKey(), customerId: sale.customerId, procedure: '회원권 판매', artist: '담당 없음', method: '카드', amount: total },
    });
    setSelling(false);
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>회원권</h1>
          <p>판매·잔액·사용 내역. 고객 앱에도 같은 숫자로 보여요.</p>
        </div>
        <button type="button" className="button is-primary" onClick={() => setSelling(true)}>
          회원권 판매
        </button>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span>판매한 회원권</span>
          <strong>{state.passes.length}개</strong>
        </div>
        <div className="stat-card">
          <span>고객에게 남은 잔액 합계</span>
          <strong>{won(totalRemaining)}</strong>
        </div>
      </div>

      <ul className="pass-list">
        {state.passes.map((p) => {
          const remaining = passRemaining(p);
          const open = openId === p.id;
          return (
            <li key={p.id} className="panel">
              <button type="button" className="pass-head" aria-expanded={open} onClick={() => setOpenId(open ? null : p.id)}>
                <div>
                  <strong>{nameOf(p.customerId)}</strong>
                  <small>{p.name}</small>
                </div>
                <div className="pass-amount">
                  <strong>남은 {won(remaining)}</strong>
                  <small>/ {won(p.total)}</small>
                </div>
              </button>
              <div className="bar">
                <i style={{ width: `${(remaining / p.total) * 100}%` }} />
              </div>
              {open && (
                <div className="pass-history">
                  <h3>쓴 내역 {p.history.length}건</h3>
                  {p.history.length === 0 ? (
                    <p className="empty">아직 쓴 내역이 없어요.</p>
                  ) : (
                    <ul className="history-list">
                      {p.history.map((h) => (
                        <li key={h.id}>
                          <time>{h.date.slice(5).replace('-', '.')}</time>
                          <span>{h.memo}</span>
                          <strong>-{won(h.amount)}</strong>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="muted">회원권 차감은 매출 화면에서 결제수단을 「회원권」으로 고르면 돼요.</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {selling && (
        <Modal title="회원권 판매" onClose={() => setSelling(false)}>
          <form className="form" onSubmit={sell}>
            <label className="field">
              고객
              <select value={sale.customerId} onChange={(e) => setSale({ ...sale, customerId: e.target.value })}>
                {state.customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="field">
              금액
              <div className="chip-row">
                {PRESETS.map((v) => (
                  <button
                    type="button"
                    key={v}
                    className={`chip${Number(sale.total) === v ? ' is-active' : ''}`}
                    onClick={() => setSale({ ...sale, total: v })}
                  >
                    {v / 10000}만 원
                  </button>
                ))}
              </div>
            </div>
            <p className="muted">판매하면 매출에도 「회원권 판매」로 함께 남아요.</p>
            <button type="submit" className="button is-primary is-block">
              {won(sale.total)} 판매
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
