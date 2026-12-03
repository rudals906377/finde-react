import { asset } from '../asset.js';

export const APP_STORE_URL = 'https://apps.apple.com/kr/app/id6816167381';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.finde.mobile';

const stores = [
  { key: 'ios', device: 'iPhone', name: 'App Store', url: APP_STORE_URL, qr: asset('qr-app-store.svg') },
  { key: 'android', device: 'Android', name: 'Google Play', url: PLAY_STORE_URL, qr: asset('qr-google-play.svg') },
];

export default function StoreLinks() {
  return (
    <div className="store-links">
      {stores.map((store) => (
        <article className="store-card" key={store.key} aria-label={`${store.device} 앱 다운로드`}>
          <a className="store-button" href={store.url} target="_blank" rel="noopener noreferrer">
            <span>{store.device}</span>
            <strong>{store.name}</strong>
            <span className="store-action">{store.name}에서 다운로드 ↗</span>
          </a>
          <img className="store-qr" src={store.qr} width="112" height="112" alt={`${store.name} 다운로드 QR 코드`} />
          <p className="store-help">카메라로 QR을 찍으면 설치 화면이 열려요.</p>
        </article>
      ))}
    </div>
  );
}
