import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES = {
  '/': '파인드 FINDE — 나를 알아가는 뷰티 기록',
  '/for-shops': '시술 뒤에도 고객과 이어지는, FINDE 매장용',
  '/guides/beauty-records': '뷰티·시술 기록 앱 활용법 | FINDE',
};

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pathname.startsWith('/shop') ? '매장관리 | FINDE' : TITLES[pathname] ?? '페이지 없음 | FINDE';
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}
