import { useState } from 'react';
import { Link } from 'react-router-dom';
import { asset } from '../asset.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ShopLogin({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError('');
  };

  const submit = (event) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(form.email)) {
      setError('이메일 주소를 확인해 주세요.');
      return;
    }
    if (form.password.length < 8) {
      setError('비밀번호는 8자 이상이에요.');
      return;
    }
    onLogin(form.email.split('@')[0]);
  };

  return (
    <div className="login-page">
      <header className="login-header">
        <Link to="/">
          <img src={asset('horizontal.svg')} alt="FINDE" width="120" height="26" />
        </Link>
        <Link to="/" className="text-button">
          홈페이지로
        </Link>
      </header>
      <section className="login-card">
        <span className="story-eyebrow">FINDE 매장</span>
        <h1>매장관리</h1>
        <p className="login-lead">매장 프로필, 아티스트, 고객을 한곳에서 관리해요.</p>

        <h2>로그인하거나 가입해 주세요</h2>
        <p className="login-help">과제용 화면이라 실제 서버에 연결되지 않고, 입력한 내용은 이 브라우저에만 저장돼요.</p>

        <button type="button" className="login-demo" onClick={() => onLogin('오경민')}>
          데모 매장으로 둘러보기
        </button>

        <div className="divider">또는 이메일로</div>

        <form className="login-form" onSubmit={submit} noValidate>
          <label>
            이메일
            <input name="email" type="email" autoComplete="off" value={form.email} onChange={update} placeholder="shop@example.com" />
          </label>
          <label>
            비밀번호
            <input name="password" type="password" autoComplete="off" value={form.password} onChange={update} placeholder="8자 이상" />
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button is-primary is-block">
            로그인
          </button>
        </form>
      </section>
    </div>
  );
}
