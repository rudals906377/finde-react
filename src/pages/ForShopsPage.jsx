import { Link } from 'react-router-dom';
import StoryScroller from '../components/StoryScroller.jsx';
import FaqList from '../components/FaqList.jsx';
import { APP_STORE_URL, PLAY_STORE_URL } from '../components/StoreLinks.jsx';
import { ownerFaq, ownerStartSteps, ownerSteps } from '../data/stories.js';

const promises = [
  { title: '무료', body: '매장·고객 모두 유료 상품이 없어요' },
  { title: '옮겨 드려요', body: '쓰던 프로그램의 고객 파일만 보내 주세요' },
];

function OwnerIntro() {
  return (
    <>
      <span className="story-eyebrow">FINDE 매장용</span>
      <h1>
        고객 관리는 FINDE가,
        <br />
        원장님은 시술에만.
      </h1>
      <p className="story-lead">매출만 입력하면 고객 기록이 남고, 관리 시기 안내는 주기에 맞춰 자동으로 가요.</p>
      <ul className="promise-list">
        {promises.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            {item.body}
          </li>
        ))}
      </ul>
      <div className="story-actions">
        <Link className="button is-primary" to="/shop">
          무료로 시작하기
        </Link>
        <a className="button" href="#owner-start">
          시작하는 방법
        </a>
      </div>
    </>
  );
}

export default function ForShopsPage() {
  return (
    <>
      <StoryScroller intro={<OwnerIntro />} steps={ownerSteps} />

      <section className="notice-band">
        <h2>네이버 예약은 지금처럼 받으세요.</h2>
        <p>아래 기능은 준비 중이에요.</p>
        <ul>
          <li>네이버 예약 자동 연동</li>
          <li>다른 프로그램에서 고객·회원권 자동으로 옮겨오기 (지금은 엑셀·CSV 파일을 보내 주시면 대신 옮겨 드려요)</li>
        </ul>
      </section>

      <section className="owner-start" id="owner-start">
        <h2>고객과 같은 FINDE에서 시작해요.</h2>
        <ol className="step-list">
          {ownerStartSteps.map((step, index) => (
            <li key={step.title}>
              <span className="step-number">{index + 1}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="story-actions">
          <a className="button" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
            App Store에서 다운로드
          </a>
          <a className="button" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Google Play에서 다운로드
          </a>
          <Link className="button is-primary" to="/shop">
            웹 매장관리
          </Link>
        </div>
      </section>

      <FaqList items={ownerFaq} />
    </>
  );
}
