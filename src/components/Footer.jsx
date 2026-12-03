import { Link } from 'react-router-dom';
import { asset } from '../asset.js';

const policyLinks = [
  { href: 'https://finde.beauty/privacy', label: '개인정보 처리방침' },
  { href: 'https://finde.beauty/terms', label: '이용약관' },
  { href: 'https://finde.beauty/support', label: '고객 지원' },
  { href: 'https://finde.beauty/account-deletion', label: '계정 삭제 안내' },
];

const guideLinks = [
  { to: '/guides/beauty-records', label: '뷰티·시술 기록 알아보기' },
  { to: '/for-shops', label: '매장용 소개 보기' },
  { to: '/shop', label: '웹 매장관리' },
];

export default function Footer() {
  return (
    <>
      <section className="seo-guides" aria-labelledby="learn-title">
        <h2 id="learn-title">파인드로 관리하는 방법</h2>
        <ul>
          {guideLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to}>{link.label} →</Link>
            </li>
          ))}
        </ul>
      </section>
      <footer className="site-footer">
        <Link className="footer-brand" to="/" aria-label="FINDE 처음으로">
          <img src={asset('horizontal.svg')} alt="FINDE" width="110" height="24" />
        </Link>
        <nav aria-label="정책과 고객 지원">
          {policyLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </nav>
        <p>
          FINDE는 뷰티 기록·리포트와 고객·매장 간 소통을 도와요.
          <br />
          예약과 결제는 매장이 안내한 외부 서비스에서 진행해요.
        </p>
        <p className="footer-note">
          이 사이트는 「웹프로그래밍 활용」 기말 과제로 finde.beauty를 React로 다시 만든 것이에요.
        </p>
        <small>© FINDE. All rights reserved.</small>
      </footer>
    </>
  );
}
