import { useMemo, useState } from 'react';
import { passRemaining, useShop } from './ShopContext.jsx';
import { ARTISTS, PROCEDURES, won } from './demoData.js';
import Modal from './Modal.jsx';

function daysBetween(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

function CustomerDetail({ customer }) {
  const { state, dispatch } = useShop();
  const visits = state.sales.filter((s) => s.customerId === customer.id).sort((a, b) => b.date.localeCompare(a.date));
  const passes = state.passes.filter((p) => p.customerId === customer.id);
  const total = visits.reduce((sum, v) => sum + v.amount, 0);

  let cycle = null;
  if (visits.length >= 2) {
    const gaps = visits.slice(0, -1).map((v, i) => daysBetween(visits[i + 1].date, v.date));
    cycle = Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length);
  }
  const last = visits[0];
  const procedureCycle = last ? PROCEDURES.find((p) => p.name === last.procedure)?.cycleDays : null;
  let nextCare = null;
  if (last && procedureCycle) {
    const next = new Date(last.date);
    next.setDate(next.getDate() + procedureCycle);
    nextCare = `${next.getMonth() + 1}월 ${next.getDate()}일쯤`;
  }

  return (
    <div className="customer-detail">
      <div className="detail-head">
        <div className="avatar">{customer.name.slice(0, 1)}</div>
        <div>
          <h2>{customer.name}</h2>
          <p>
            {customer.phone} · 담당 {customer.artist}
          </p>
        </div>
        <span className={`tag${customer.connected ? ' is-brand' : ''}`}>{customer.connected ? '앱 연결' : '앱 미연결'}</span>
      </div>

      <dl className="mini-stats">
        <div>
          <dt>방문</dt>
          <dd>{visits.length}회</dd>
        </div>
        <div>
          <dt>평균 주기</dt>
          <dd>{cycle ? `${cycle}일` : '-'}</dd>
        </div>
        <div>
          <dt>누적 금액</dt>
          <dd>{won(total)}</dd>
        </div>
        <div>
          <dt>다음 관리</dt>
          <dd>{nextCare ?? '-'}</dd>
        </div>
      </dl>

      <label className="field">
        매장 메모 (고객에게 안 보여요)
        <textarea
          rows="2"
          value={customer.memo}
          onChange={(e) => dispatch({ type: 'updateCustomer', id: customer.id, changes: { memo: e.target.value } })}
        />
      </label>

      {passes.length > 0 && (
        <div className="detail-block">
          <h3>회원권</h3>
          {passes.map((p) => (
            <p key={p.id}>
              {p.name} · 남은 {won(passRemaining(p))}
            </p>
          ))}
        </div>
      )}

      <div className="detail-block">
        <h3>시술 기록</h3>
        {visits.length === 0 ? (
          <p className="empty">아직 기록이 없어요.</p>
        ) : (
          <ul className="history-list">
            {visits.map((v) => (
              <li key={v.id}>
                <time>{v.date.slice(5).replace('-', '.')}</time>
                <span>
                  {v.procedure} · {v.artist}
                </span>
                <strong>{won(v.amount)}</strong>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function CustomersPage() {
  const { state, dispatch } = useShop();
  const [query, setQuery] = useState('');
  const [artist, setArtist] = useState('전체');
  const [onlyConnected, setOnlyConnected] = useState(false);
  const [selectedId, setSelectedId] = useState(state.customers[0]?.id);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ name: '', phone: '', artist: ARTISTS[0] });

  const filtered = useMemo(
    () =>
      state.customers.filter((c) => {
        const q = query.trim();
        const matchQuery = !q || c.name.includes(q) || c.phone.replace(/-/g, '').includes(q.replace(/-/g, ''));
        const matchArtist = artist === '전체' || c.artist === artist;
        return matchQuery && matchArtist && (!onlyConnected || c.connected);
      }),
    [state.customers, query, artist, onlyConnected],
  );

  const selected = state.customers.find((c) => c.id === selectedId);

  const addCustomer = (event) => {
    event.preventDefault();
    if (!draft.name.trim()) return;
    dispatch({ type: 'addCustomer', customer: { ...draft, name: draft.name.trim() } });
    setDraft({ name: '', phone: '', artist: ARTISTS[0] });
    setAdding(false);
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>고객</h1>
          <p>고객 찾기·시술·관리 안내</p>
        </div>
        <button type="button" className="button is-primary" onClick={() => setAdding(true)}>
          고객 추가
        </button>
      </div>

      <div className="toolbar">
        <input
          type="search"
          placeholder="이름이나 휴대폰 번호로 찾기"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="고객 찾기"
        />
        <select value={artist} onChange={(e) => setArtist(e.target.value)} aria-label="담당 아티스트">
          <option>전체</option>
          {ARTISTS.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
        <label className="toggle">
          <input type="checkbox" checked={onlyConnected} onChange={(e) => setOnlyConnected(e.target.checked)} />
          앱 연결 고객만
        </label>
      </div>

      <div className="split">
        <ul className="customer-list">
          {filtered.length === 0 && <li className="empty">찾는 고객이 없어요.</li>}
          {filtered.map((c) => (
            <li key={c.id}>
              <button type="button" className={c.id === selectedId ? 'is-selected' : ''} onClick={() => setSelectedId(c.id)}>
                <span className="avatar small">{c.name.slice(0, 1)}</span>
                <span>
                  <strong>{c.name}</strong>
                  <small>담당 {c.artist}</small>
                </span>
                {c.connected && <span className="dot" aria-label="앱 연결" />}
              </button>
            </li>
          ))}
        </ul>
        <section className="panel">{selected ? <CustomerDetail customer={selected} /> : <p className="empty">고객을 골라 주세요.</p>}</section>
      </div>

      {adding && (
        <Modal title="고객 추가" onClose={() => setAdding(false)}>
          <form className="form" onSubmit={addCustomer}>
            <label className="field">
              이름
              <input autoFocus value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} required />
            </label>
            <label className="field">
              휴대폰 번호
              <input value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} placeholder="010-0000-0000" />
            </label>
            <label className="field">
              담당
              <select value={draft.artist} onChange={(e) => setDraft({ ...draft, artist: e.target.value })}>
                {ARTISTS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="button is-primary is-block" disabled={!draft.name.trim()}>
              저장
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
