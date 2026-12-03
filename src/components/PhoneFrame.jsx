import { asset } from '../asset.js';

function Ring({ ring }) {
  if (!ring) return null;
  const [left, top, width, height] = ring;
  return (
    <span
      className="story-ring"
      aria-hidden="true"
      style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
    />
  );
}

export function ZoomCard({ step, active = true }) {
  return (
    <div
      className={`story-zoom${active ? ' is-active' : ''}${step.device === 'pc' ? ' is-pc' : ''}`}
      style={{ '--zr': step.zr, '--zy': `${step.zy}%` }}
      aria-hidden={!active}
    >
      <img src={asset(`story/${step.image}-zoom.webp`)} alt={active ? step.zoomAlt : ''} />
    </div>
  );
}

export function ScreenLayer({ step, active }) {
  return (
    <div className={`screen-layer${active ? ' is-active' : ''}`} aria-hidden={!active}>
      <img src={asset(`story/${step.image}-screen.webp`)} alt={active ? step.screenAlt : ''} />
      <Ring ring={step.ring} />
    </div>
  );
}

export function PcFrame({ children, className = '' }) {
  return (
    <div className={`pc ${className}`}>
      <div className="pc-bar">
        <i />
        <i />
        <i />
        <span>finde.beauty/shop</span>
      </div>
      <div className="pc-screen">{children}</div>
    </div>
  );
}

export default function PhoneFrame({ step }) {
  const isPc = step.device === 'pc';
  return (
    <figure className={`story-visual${isPc ? ' is-pc' : ''}`}>
      {isPc ? (
        <PcFrame>
          <ScreenLayer step={step} active />
        </PcFrame>
      ) : (
        <div className="phone">
          <div className="phone-screen">
            <ScreenLayer step={step} active />
          </div>
        </div>
      )}
      <ZoomCard step={step} />
    </figure>
  );
}
