import { Link } from 'react-router-dom';
import StoreLinks from '../components/StoreLinks.jsx';
import { asset } from '../asset.js';

const sections = [
  {
    title: '지난번 시술, 기억하지 않아도 돼요.',
    body: '날짜·매장·담당자·시술명이 내 휴대폰에 남아요. 사진과 만족도도 함께 남겨 두면, 새 매장에서도 처음부터 설명하지 않고 보여 주면 돼요.',
    image: 'c2',
  },
  {
    title: '한 달에 얼마, 몇 주마다인지 숫자로 보여요.',
    body: '따로 정리하지 않아도 리포트가 금액·방문 횟수·간격을 모아 줘요. 입력하지 않은 금액과 만족도는 입력한 값과 나눠 보여줘요.',
    image: 'c6',
  },
  {
    title: '내 기록은 내가 정한 대로 보관해요.',
    body: '로그인 없이 이 기기에서 시작할 수 있어요. 계정 저장과 사진 백업은 각각의 안내와 동의를 확인한 뒤 이용해 주세요.',
    image: 'c8',
  },
];

export default function GuidePage() {
  return (
    <article className="guide">
      <header className="guide-hero">
        <span className="story-eyebrow">나를 알아가는 뷰티 기록</span>
        <h1>뷰티·시술 기록 앱, 어떻게 활용하나요?</h1>
        <p>헤어·네일·메이크업부터 케어까지, 사진과 만족도로 시술 경험을 기록하고 나에게 맞는 관리를 찾는 방법을 소개해요.</p>
      </header>

      {sections.map((section, index) => (
        <section className={`guide-section${index % 2 ? ' is-reverse' : ''}`} key={section.title}>
          <div>
            <span className="guide-index">0{index + 1}</span>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </div>
          <img src={asset(`story/${section.image}-zoom.webp`)} alt="" loading="lazy" />
        </section>
      ))}

      <section className="guide-start">
        <h2>파인드에서 시작해 보세요.</h2>
        <StoreLinks />
      </section>

      <Link className="document-button" to="/">
        FINDE 고객용 소개 보기 →
      </Link>
    </article>
  );
}
