import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>페이지를 찾을 수 없어요</h1>
      <p>주소를 다시 확인하거나 처음 화면으로 돌아가 주세요.</p>
      <Link className="button is-primary" to="/">
        처음으로
      </Link>
    </section>
  );
}
