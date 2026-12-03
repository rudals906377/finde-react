export default function PhoneFrame({ step, animate = false }) {
  const isPc = step.device === 'pc';
  return (
    <figure className={`story-visual${animate ? ' is-animated' : ''}${isPc ? ' is-pc' : ''}`}>
      {isPc ? (
        <div className="pc">
          <div className="pc-bar">
            <i />
            <i />
            <i />
            <span>finde.beauty/shop</span>
          </div>
          <img src={`/assets/story/${step.image}-screen.webp`} alt={step.screenAlt} />
        </div>
      ) : (
        <div className="phone">
          <div className="phone-screen">
            <img src={`/assets/story/${step.image}-screen.webp`} alt={step.screenAlt} />
          </div>
        </div>
      )}
      <div className="story-zoom">
        <img src={`/assets/story/${step.image}-zoom.webp`} alt={step.zoomAlt} />
      </div>
    </figure>
  );
}
