import { useState } from 'react';
import { useShop } from './ShopContext.jsx';
import { PROCEDURES, won } from './demoData.js';
import { asset } from '../asset.js';

const FIELDS = [
  { key: 'name', label: '매장 이름', max: 30 },
  { key: 'category', label: '업종', options: ['헤어', '네일', '속눈썹', '피부', '메이크업'] },
  { key: 'address', label: '주소', max: 100 },
  { key: 'phone', label: '전화' },
  { key: 'hours', label: '영업시간' },
  { key: 'reservationLink', label: '예약 링크 (네이버 예약)', placeholder: 'https://booking.naver.com/...' },
];

function validate(form) {
  if (!form.name.trim()) return '매장 이름을 입력해 주세요.';
  if (form.name.length > 30) return '이름은 30자 이내로 입력해 주세요.';
  if (form.address.length > 100) return '주소는 100자 이내로 입력해 주세요.';
  if (form.reservationLink && !/^https?:\/\//.test(form.reservationLink)) return '예약 링크는 https:// 로 시작해야 해요.';
  return '';
}

export default function ProfilePage() {
  const { state, dispatch } = useShop();
  const [form, setForm] = useState(state.shop);
  const [message, setMessage] = useState('');
  const dirty = JSON.stringify(form) !== JSON.stringify(state.shop);

  const change = (key, value) => {
    setForm({ ...form, [key]: value });
    setMessage('');
  };

  const save = (event) => {
    event.preventDefault();
    const error = validate(form);
    if (error) {
      setMessage(error);
      return;
    }
    dispatch({ type: 'updateShop', shop: form });
    setMessage('저장했어요. 저장한 매장 정보가 고객 화면에 반영돼요.');
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>매장 정보</h1>
          <p>왼쪽에서 고치면 오른쪽 고객 화면 미리보기가 바로 바뀌어요.</p>
        </div>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            if (window.confirm('데모 데이터를 처음 상태로 되돌릴까요?')) {
              dispatch({ type: 'reset' });
              window.location.reload();
            }
          }}
        >
          데모 데이터 초기화
        </button>
      </div>

      <div className="two-col">
        <section className="panel">
          <form className="form" onSubmit={save}>
            {FIELDS.map((field) => (
              <label className="field" key={field.key}>
                {field.label}
                {field.options ? (
                  <select value={form[field.key]} onChange={(e) => change(field.key, e.target.value)}>
                    {field.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={form[field.key]}
                    maxLength={field.max}
                    placeholder={field.placeholder}
                    onChange={(e) => change(field.key, e.target.value)}
                  />
                )}
                {field.max && (
                  <small className="counter">
                    {form[field.key].length}/{field.max}
                  </small>
                )}
              </label>
            ))}
            <label className="field">
              소개
              <textarea rows="3" value={form.intro} onChange={(e) => change('intro', e.target.value)} />
            </label>
            {message && <p className={message.startsWith('저장') ? 'form-ok' : 'form-error'}>{message}</p>}
            <button type="submit" className="button is-primary is-block" disabled={!dirty}>
              {dirty ? '저장' : '저장됨'}
            </button>
          </form>
        </section>

        <section className="preview">
          <h2 className="section-title">고객 앱 미리보기</h2>
          <div className="phone preview-phone">
            <div className="phone-screen preview-screen">
              <div className="preview-cover">
                <img src={asset('mark.svg')} alt="" width="64" />
              </div>
              <div className="preview-body">
                <span className="tag is-brand">{form.category}</span>
                <h3>{form.name || '매장 이름'}</h3>
                <p>{form.intro}</p>
                <dl>
                  <dt>주소</dt>
                  <dd>{form.address || '-'}</dd>
                  <dt>영업</dt>
                  <dd>{form.hours || '-'}</dd>
                  <dt>전화</dt>
                  <dd>{form.phone || '-'}</dd>
                </dl>
                <h4>시술·가격</h4>
                <ul>
                  {PROCEDURES.slice(0, 4).map((p) => (
                    <li key={p.name}>
                      <span>{p.name}</span>
                      <span>{won(p.price)}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" className="button is-primary is-block" disabled={!form.reservationLink}>
                  {form.reservationLink ? '예약하기' : '예약 링크 없음'}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
