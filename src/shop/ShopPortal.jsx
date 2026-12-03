import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ShopProvider, useShop } from './ShopContext.jsx';
import ShopLogin from './ShopLogin.jsx';
import { asset } from '../asset.js';

const LOGIN_KEY = 'finde-react-shop-login';

function readLogin() {
  try {
    return localStorage.getItem(LOGIN_KEY);
  } catch {
    return null;
  }
}

function PortalShell({ owner, onLogout }) {
  const { state } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const unread = state.threads.reduce((sum, t) => sum + t.unread, 0);

  const menus = [
    { to: 'today', label: '오늘', desc: '오늘 한눈에·지금 할 일' },
    { to: 'customers', label: '고객', desc: '고객 찾기·시술·관리 안내' },
    { to: 'board', label: '예약판', desc: '아티스트별 예약과 시간표' },
    { to: 'sales', label: '매출', desc: '매출 입력·날짜별 내역·엑셀' },
    { to: 'passes', label: '회원권', desc: '판매·잔액·사용 내역' },
    { to: 'inbox', label: '문의', desc: '고객이 보낸 문의에 답장해요', badge: unread },
    { to: 'profile', label: '매장 정보', desc: '매장 정보·사진·가격·소식' },
  ];

  return (
    <div className="portal">
      <header className="portal-header">
        <button
          type="button"
          className="menu-button portal-menu-button"
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <Link to="/" className="portal-brand">
          <img src={asset('horizontal.svg')} alt="FINDE" width="108" height="23" />
          <span>매장관리</span>
        </Link>
        <div className="portal-user">
          <strong>{state.shop.name}</strong>
          <span>{owner} 매장 관리자</span>
          <button type="button" className="text-button" onClick={onLogout}>
            로그아웃
          </button>
        </div>
      </header>

      <div className="portal-body">
        <nav className={`portal-nav${menuOpen ? ' is-open' : ''}`} aria-label="매장 업무">
          {menus.map((menu) => (
            <NavLink key={menu.to} to={menu.to} onClick={() => setMenuOpen(false)}>
              <span className="portal-nav-label">
                {menu.label}
                {menu.badge > 0 && <em className="badge">{menu.badge}</em>}
              </span>
              <small>{menu.desc}</small>
            </NavLink>
          ))}
          <Link className="portal-nav-home" to="/">
            ← 홈페이지로
          </Link>
        </nav>
        <main className="portal-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function ShopPortal() {
  const [owner, setOwner] = useState(readLogin);

  const login = (name) => {
    try {
      localStorage.setItem(LOGIN_KEY, name);
    } catch {
      setOwner(name);
      return;
    }
    setOwner(name);
  };

  const logout = () => {
    try {
      localStorage.removeItem(LOGIN_KEY);
    } catch {
      setOwner(null);
      return;
    }
    setOwner(null);
  };

  if (!owner) return <ShopLogin onLogin={login} />;

  return (
    <ShopProvider>
      <PortalShell owner={owner} onLogout={logout} />
    </ShopProvider>
  );
}
