import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { asset } from '../asset.js';

const sectionLinks = {
  '/': [
    { href: '#story', label: '이용 모습' },
    { href: '#connections', label: '매장과 연결' },
    { href: '#faq', label: '자주 묻는 질문' },
  ],
  '/for-shops': [
    { href: '#story', label: '기능 소개' },
    { href: '#owner-start', label: '시작하는 방법' },
    { href: '#faq', label: '자주 묻는 질문' },
  ],
};

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const links = sectionLinks[pathname] ?? [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <Link className="brand" to="/" aria-label="FINDE 처음으로">
        <img src={asset('horizontal.svg')} alt="FINDE" width="132" height="28" />
      </Link>

      <nav className="audience-nav" aria-label="이용 대상">
        <NavLink to="/" end>고객용</NavLink>
        <NavLink to="/for-shops">매장용</NavLink>
      </nav>

      <nav className={`section-nav${menuOpen ? ' is-open' : ''}`} aria-label="주 메뉴">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <Link className="section-nav-shop" to="/shop">매장관리 로그인</Link>
      </nav>

      <Link className="owner-header-cta" to="/shop">매장관리 로그인</Link>

      <button
        type="button"
        className="menu-button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
