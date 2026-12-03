import { Link } from 'react-router-dom';
import StoryScroller from '../components/StoryScroller.jsx';
import FaqList from '../components/FaqList.jsx';
import StoreLinks, { APP_STORE_URL, PLAY_STORE_URL } from '../components/StoreLinks.jsx';
import { customerFaq, customerSteps } from '../data/stories.js';
import { asset } from '../asset.js';

function HomeIntro() {
  return (
    <>
      <span className="story-eyebrow">파인드 FINDE · 고객용</span>
      <h1>
        나의 뷰티 기록,
        <br />
        나를 알아가는 리포트.
      </h1>
      <p className="story-lead">지난번에 뭘 받았는지, 이제 기억하지 않아도 돼요. 내 시술 기록이 내 손에 남아요.</p>
      <div className="story-actions">
        <a className="button is-primary" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
          App Store
        </a>
        <a className="button" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
          Google Play
        </a>
      </div>
      <Link className="owner-door" to="/for-shops">
        원장님이세요? <strong>매장용 보기 →</strong>
      </Link>
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <StoryScroller intro={<HomeIntro />} steps={customerSteps} />

      <section className="connection-details" id="connections">
        <div>
          <h3>내가 선택한 매장, 내가 정하는 알림</h3>
          <p>내 기록은 내가 켠 것만 매장에 보여요.</p>
        </div>
        <Link className="document-button" to="/for-shops">
          매장용 소개 보기 →
        </Link>
      </section>

      <section className="start-section" id="start">
        <img className="start-logo" src={asset('horizontal.svg')} alt="FINDE" width="150" height="32" />
        <h2>
          나를 알아가는 과정,
          <br />
          오늘부터 차곡차곡.
        </h2>
        <p>기억은 FINDE에 맡기고, 나에게 맞는 관리를 찾아보세요.</p>
        <StoreLinks />
      </section>

      <FaqList items={customerFaq} />
    </>
  );
}
