import { useEffect, useRef, useState } from 'react';
import { useCustomerName, useShop } from './ShopContext.jsx';

const QUICK_REPLIES = ['네, 편하게 오세요 :)', '확인하고 바로 알려 드릴게요.', '감사합니다! 다음에 또 뵐게요.'];

export default function InboxPage() {
  const { state, dispatch } = useShop();
  const nameOf = useCustomerName();
  const [activeId, setActiveId] = useState(null);
  const [text, setText] = useState('');
  const endRef = useRef(null);

  const threads = [...state.threads].sort((a, b) => b.unread - a.unread);
  const active = state.threads.find((t) => t.id === activeId);

  useEffect(() => {
    if (active?.unread) dispatch({ type: 'readThread', id: active.id });
  }, [active, dispatch]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [active?.messages.length]);

  const send = (value) => {
    const message = value.trim();
    if (!message || !active) return;
    dispatch({ type: 'sendMessage', id: active.id, text: message });
    setText('');
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>문의</h1>
          <p>고객이 보낸 문의에 답장해요. 문자 대신 고객 앱으로 가요.</p>
        </div>
      </div>

      <div className={`inbox${active ? ' has-active' : ''}`}>
        <ul className="thread-list">
          {threads.map((t) => {
            const last = t.messages[t.messages.length - 1];
            return (
              <li key={t.id}>
                <button type="button" className={t.id === activeId ? 'is-selected' : ''} onClick={() => setActiveId(t.id)}>
                  <span className="avatar small">{nameOf(t.customerId).slice(0, 1)}</span>
                  <span className="thread-text">
                    <strong>{nameOf(t.customerId)}</strong>
                    <small>{last?.text}</small>
                  </span>
                  {t.unread > 0 && <em className="badge">{t.unread}</em>}
                </button>
              </li>
            );
          })}
        </ul>

        <section className="chat panel">
          {!active ? (
            <p className="empty">왼쪽에서 대화를 골라 주세요.</p>
          ) : (
            <>
              <div className="chat-head">
                <button type="button" className="text-button chat-back" onClick={() => setActiveId(null)}>
                  ‹ 목록
                </button>
                <strong>{nameOf(active.customerId)}</strong>
              </div>
              <ol className="messages">
                {active.messages.map((m) => (
                  <li key={m.id} className={`message from-${m.from}`}>
                    <p>{m.text}</p>
                    <time>{m.at}</time>
                  </li>
                ))}
                <li ref={endRef} aria-hidden="true" />
              </ol>
              <div className="chip-row">
                {QUICK_REPLIES.map((q) => (
                  <button type="button" className="chip" key={q} onClick={() => send(q)}>
                    {q}
                  </button>
                ))}
              </div>
              <form
                className="chat-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(text);
                }}
              >
                <input value={text} onChange={(e) => setText(e.target.value)} placeholder="답장 입력" aria-label="답장 입력" />
                <button type="submit" className="button is-primary" disabled={!text.trim()}>
                  보내기
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
