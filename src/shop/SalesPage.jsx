import { useMemo, useState } from 'react';
import { passRemaining, useCustomerName, useShop } from './ShopContext.jsx';
import { ARTISTS, PAYMENT_METHODS, PROCEDURES, todayKey, won } from './demoData.js';

const PERIODS = [
  { key: 'today', label: '오늘', from: () => todayKey() },
  { key: 'week', label: '최근 7일', from: () => todayKey(-6) },
  { key: 'month', label: '최근 30일', from: () => todayKey(-29) },
];

function emptyDraft(customers) {
  return {
    date: todayKey(),
    customerId: customers[0]?.id ?? '',
    procedure: PROCEDURES[0].name,
    artist: ARTISTS[0],
    method: PAYMENT_METHODS[0],
    amount: PROCEDURES[0].price,
    passId: '',
    reservationId: '',
  };
}

function groupSum(list, key) {
  const map = {};
  list.forEach((item) => {
    map[item[key]] = (map[item[key]] ?? 0) + item.amount;
  });
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
}

export default function SalesPage() {
  const { state, dispatch } = useShop();
  const nameOf = useCustomerName();
  const [period, setPeriod] = useState('month');
  const [draft, setDraft] = useState(() => emptyDraft(state.customers));
  const [message, setMessage] = useState('');

  const pending = state.reservations.filter((r) => r.status === 'done' && !r.recorded);
  const customerPasses = state.passes.filter((p) => p.customerId === draft.customerId);

  const filtered = useMemo(() => {
    const from = PERIODS.find((p) => p.key === period).from();
    return state.sales.filter((s) => s.date >= from && s.date <= todayKey());
  }, [state.sales, period]);

  const total = filtered.reduce((sum, s) => sum + s.amount, 0);
  const byMethod = groupSum(filtered, 'method');
  const byArtist = groupSum(filtered, 'artist');

  const change = (field, value) => {
    const next = { ...draft, [field]: value };
    if (field === 'procedure') next.amount = PROCEDURES.find((p) => p.name === value)?.price ?? draft.amount;
    if (field === 'customerId') next.passId = '';
    setDraft(next);
    setMessage('');
  };

  const fillFromReservation = (r) => {
    setDraft({
      ...emptyDraft(state.customers),
      date: r.date,
      customerId: r.customerId,
      procedure: r.procedure,
      artist: r.artist,
      amount: PROCEDURES.find((p) => p.name === r.procedure)?.price ?? 0,
      reservationId: r.id,
    });
    setMessage('');
  };

  const submit = (event) => {
    event.preventDefault();
    const amount = Number(draft.amount);
    if (!amount || amount < 0) {
      setMessage('금액을 확인해 주세요.');
      return;
    }
    if (draft.method === '회원권') {
      const pass = state.passes.find((p) => p.id === draft.passId);
      if (!pass) {
        setMessage('차감할 회원권을 골라 주세요.');
        return;
      }
      if (passRemaining(pass) < amount) {
        setMessage(`회원권 잔액(${won(passRemaining(pass))})이 모자라요.`);
        return;
      }
    }
    const { passId, reservationId, ...sale } = draft;
    dispatch({ type: 'addSale', sale: { ...sale, amount }, passId, reservationId });
    setDraft(emptyDraft(state.customers));
    setMessage('저장했어요. 연결된 고객 앱 기록에도 보내졌어요.');
  };

  const downloadCsv = () => {
    const header = ['날짜', '고객', '시술', '담당', '결제수단', '금액'];
    const rows = filtered.map((s) => [s.date, nameOf(s.customerId), s.procedure, s.artist, s.method, s.amount]);
    const csv = '﻿' + [header, ...rows].map((row) => row.join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `매출_${todayKey()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>매출</h1>
          <p>매출을 입력하면 고객 기록도 함께 남아요.</p>
        </div>
        <button type="button" className="button" onClick={downloadCsv}>
          엑셀(CSV) 내려받기
        </button>
      </div>

      {pending.length > 0 && (
        <section className="callout">
          <strong>오늘 기록 보완하기 · {pending.length}건</strong>
          <div className="chip-row">
            {pending.map((r) => (
              <button type="button" className="chip" key={r.id} onClick={() => fillFromReservation(r)}>
                {r.time} {nameOf(r.customerId)} · {r.procedure}
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="two-col">
        <section className="panel">
          <h2 className="panel-title">매출 입력</h2>
          <form className="form grid-form" onSubmit={submit}>
            <label className="field">
              날짜
              <input type="date" value={draft.date} onChange={(e) => change('date', e.target.value)} />
            </label>
            <label className="field">
              고객
              <select value={draft.customerId} onChange={(e) => change('customerId', e.target.value)}>
                {state.customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              시술
              <select value={draft.procedure} onChange={(e) => change('procedure', e.target.value)}>
                {PROCEDURES.map((p) => (
                  <option key={p.name}>{p.name}</option>
                ))}
              </select>
            </label>
            <label className="field">
              담당
              <select value={draft.artist} onChange={(e) => change('artist', e.target.value)}>
                {ARTISTS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </label>
            <label className="field">
              결제수단
              <select value={draft.method} onChange={(e) => change('method', e.target.value)}>
                {PAYMENT_METHODS.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </label>
            <label className="field">
              금액(원)
              <input type="number" min="0" step="1000" value={draft.amount} onChange={(e) => change('amount', e.target.value)} />
            </label>
            {draft.method === '회원권' && (
              <label className="field span-2">
                차감할 회원권
                <select value={draft.passId} onChange={(e) => change('passId', e.target.value)}>
                  <option value="">{customerPasses.length ? '골라 주세요' : '이 고객은 회원권이 없어요'}</option>
                  {customerPasses.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (남은 {won(passRemaining(p))})
                    </option>
                  ))}
                </select>
              </label>
            )}
            {message && <p className={`span-2 ${message.startsWith('저장') ? 'form-ok' : 'form-error'}`}>{message}</p>}
            <button type="submit" className="button is-primary is-block span-2">
              매출 저장
            </button>
          </form>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>합계</h2>
            <div className="segmented" role="tablist">
              {PERIODS.map((p) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={period === p.key}
                  key={p.key}
                  className={period === p.key ? 'is-active' : ''}
                  onClick={() => setPeriod(p.key)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <p className="big-number">{won(total)}</p>
          <p className="muted">
            {filtered.length}건 · 객단가 {won(filtered.length ? Math.round(total / filtered.length) : 0)}
          </p>
          <div className="bars">
            <h3>결제수단별</h3>
            {byMethod.map(([label, value]) => (
              <div className="bar-row" key={label}>
                <span>{label}</span>
                <div className="bar">
                  <i style={{ width: `${(value / total) * 100}%` }} />
                </div>
                <strong>{won(value)}</strong>
              </div>
            ))}
            <h3>아티스트별</h3>
            {byArtist.map(([label, value]) => (
              <div className="bar-row" key={label}>
                <span>{label}</span>
                <div className="bar">
                  <i style={{ width: `${(value / total) * 100}%` }} />
                </div>
                <strong>{won(value)}</strong>
              </div>
            ))}
            {filtered.length === 0 && <p className="empty">이 기간 매출이 없어요.</p>}
          </div>
        </section>
      </div>

      <section className="panel">
        <h2 className="panel-title">날짜별 내역</h2>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>날짜</th>
                <th>고객</th>
                <th>시술</th>
                <th>담당</th>
                <th>결제</th>
                <th className="num">금액</th>
                <th aria-label="지우기" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>{s.date.slice(5).replace('-', '.')}</td>
                  <td>{nameOf(s.customerId)}</td>
                  <td>{s.procedure}</td>
                  <td>{s.artist}</td>
                  <td>{s.method}</td>
                  <td className="num">{won(s.amount)}</td>
                  <td>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => {
                        if (window.confirm('이 매출을 지울까요?')) dispatch({ type: 'deleteSale', id: s.id });
                      }}
                    >
                      지우기
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
