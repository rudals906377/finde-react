import { useMemo, useState } from 'react';
import { useCustomerName, useShop } from './ShopContext.jsx';
import { ARTISTS, PROCEDURES, todayKey } from './demoData.js';
import Modal from './Modal.jsx';

const HOURS = Array.from({ length: 10 }, (_, i) => `${String(10 + i).padStart(2, '0')}:00`);

function dateLabel(key) {
  const d = new Date(key);
  const week = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
  return `${d.getMonth() + 1}월 ${d.getDate()}일 (${week})`;
}

export default function BoardPage() {
  const { state, dispatch } = useShop();
  const nameOf = useCustomerName();
  const [offset, setOffset] = useState(0);
  const [draft, setDraft] = useState(null);
  const date = todayKey(offset);

  const byCell = useMemo(() => {
    const map = {};
    state.reservations
      .filter((r) => r.date === date)
      .forEach((r) => {
        const key = `${r.artist}|${r.time}`;
        (map[key] ||= []).push(r);
      });
    return map;
  }, [state.reservations, date]);

  const openNew = (artist, time) =>
    setDraft({ artist, time, customerId: state.customers[0]?.id, procedure: PROCEDURES[0].name });

  const save = (event) => {
    event.preventDefault();
    dispatch({ type: 'addReservation', reservation: { ...draft, date } });
    setDraft(null);
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>예약판</h1>
          <p>아티스트별 예약과 시간표. 빈칸을 누르면 예약을 넣어요.</p>
        </div>
        <div className="date-nav">
          <button type="button" className="icon-button" aria-label="이전 날" onClick={() => setOffset(offset - 1)}>
            ‹
          </button>
          <strong>{dateLabel(date)}</strong>
          <button type="button" className="icon-button" aria-label="다음 날" onClick={() => setOffset(offset + 1)}>
            ›
          </button>
          {offset !== 0 && (
            <button type="button" className="text-button" onClick={() => setOffset(0)}>
              오늘
            </button>
          )}
        </div>
      </div>

      <div className="board-scroll">
        <table className="board">
          <thead>
            <tr>
              <th scope="col">시간</th>
              {ARTISTS.map((a) => (
                <th scope="col" key={a}>
                  {a}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURS.map((time) => (
              <tr key={time}>
                <th scope="row">{time}</th>
                {ARTISTS.map((artist) => {
                  const items = byCell[`${artist}|${time}`] ?? [];
                  return (
                    <td key={artist}>
                      {items.map((r) => (
                        <div key={r.id} className={`booking status-${r.status}`}>
                          <strong>{nameOf(r.customerId)}</strong>
                          <small>{r.procedure}</small>
                          {r.status === 'booked' ? (
                            <button
                              type="button"
                              className="text-button"
                              onClick={() => dispatch({ type: 'setReservationStatus', id: r.id, status: 'done' })}
                            >
                              방문 완료
                            </button>
                          ) : (
                            <span className="tag">{r.recorded ? '기록 완료' : '방문 완료'}</span>
                          )}
                        </div>
                      ))}
                      {items.length === 0 && (
                        <button type="button" className="cell-add" aria-label={`${artist} ${time} 예약 넣기`} onClick={() => openNew(artist, time)}>
                          +
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {draft && (
        <Modal title={`${dateLabel(date)} ${draft.time} 예약 넣기`} onClose={() => setDraft(null)}>
          <form className="form" onSubmit={save}>
            <label className="field">
              고객
              <select value={draft.customerId} onChange={(e) => setDraft({ ...draft, customerId: e.target.value })}>
                {state.customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              시술
              <select value={draft.procedure} onChange={(e) => setDraft({ ...draft, procedure: e.target.value })}>
                {PROCEDURES.map((p) => (
                  <option key={p.name}>{p.name}</option>
                ))}
              </select>
            </label>
            <label className="field">
              담당
              <select value={draft.artist} onChange={(e) => setDraft({ ...draft, artist: e.target.value })}>
                {ARTISTS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </label>
            <p className="muted">저장하면 연결된 고객 앱의 다음 예약에 바로 떠요.</p>
            <button type="submit" className="button is-primary is-block">
              예약 저장
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
