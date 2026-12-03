import { useEffect, useRef, useState } from 'react';
import PhoneFrame, { PcFrame, ScreenLayer, ZoomCard } from './PhoneFrame.jsx';
import { asset } from '../asset.js';

function StoryStage({ steps, active, onGo }) {
  const current = steps[active];
  const pcActive = current?.device === 'pc';
  const phoneSteps = steps.filter((s) => s.device !== 'pc');
  const pcSteps = steps.filter((s) => s.device === 'pc');
  const progress = active < 0 ? 0 : ((active + 1) / steps.length) * 100;

  return (
    <div className="story-stage">
      <div className="stage-device" aria-hidden="true">
        <div className={`phone stage-phone${pcActive ? ' is-hidden' : ''}`}>
          <div className="phone-screen">
            <div className={`screen-layer opening${active < 0 ? ' is-active' : ''}`}>
              <img className="opening-mark" src={asset('mark.svg')} alt="" />
              <img className="opening-word" src={asset('wordmark.svg')} alt="" />
            </div>
            {phoneSteps.map((step) => (
              <ScreenLayer key={step.id} step={step} active={step === current} />
            ))}
          </div>
        </div>

        {pcSteps.map((step) => (
          <PcFrame key={step.id} className={`stage-pc${step === current ? ' is-active' : ''}`}>
            <ScreenLayer step={step} active={step === current} />
          </PcFrame>
        ))}

        {steps.map((step) => (
          <ZoomCard key={step.id} step={step} active={step === current} />
        ))}
      </div>

      <div className="story-progress" aria-hidden="true">
        <span style={{ height: `${progress}%` }} />
      </div>
      <ol className="story-dots">
        {steps.map((step, index) => (
          <li key={step.id}>
            <button
              type="button"
              className={index === active ? 'is-active' : ''}
              aria-label={`${index + 1}번째 화면: ${step.title.join(' ')}`}
              onClick={() => onGo(index)}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function StoryScroller({ intro, steps }) {
  const [active, setActive] = useState(-1);
  const stepRefs = useRef([]);
  const introRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActive(entry.target === introRef.current ? -1 : Number(entry.target.dataset.index));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    if (introRef.current) observer.observe(introRef.current);
    stepRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [steps]);

  const goTo = (index) => {
    stepRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section className="story" id="story">
      <div className="story-rail">
        <div className="story-intro" ref={introRef}>
          {intro}
        </div>
        <ol className="story-steps">
          {steps.map((step, index) => (
            <li
              key={step.id}
              className={`story-step${index === active ? ' is-active' : ''}`}
              data-index={index}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
            >
              <div className="story-copy">
                {step.problem && <p className="story-problem">{step.problem} →</p>}
                <h2 className="story-title">
                  {step.title.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
                {step.note && <p className="story-note">{step.note}</p>}
                {step.points && (
                  <ul className="story-points">
                    {step.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="story-inline">
                <PhoneFrame step={step} />
              </div>
            </li>
          ))}
        </ol>
      </div>

      <StoryStage steps={steps} active={active} onGo={goTo} />
    </section>
  );
}
