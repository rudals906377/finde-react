import { useEffect, useRef, useState } from 'react';
import PhoneFrame from './PhoneFrame.jsx';

export default function StoryScroller({ intro, steps }) {
  const [active, setActive] = useState(-1);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    stepRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [steps]);

  const goTo = (index) => {
    stepRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const current = steps[active];
  const progress = active < 0 ? 0 : ((active + 1) / steps.length) * 100;

  return (
    <section className="story" id="story">
      <div className="story-rail">
        <div className="story-intro">{intro}</div>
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

      <div className="story-stage" aria-hidden="true">
        <div className="story-stage-inner">
          {current ? (
            <PhoneFrame step={current} key={current.id} animate />
          ) : (
            <div className="phone phone-opening">
              <div className="phone-screen">
                <img className="opening-mark" src="/assets/mark.svg" alt="" />
                <img className="opening-word" src="/assets/wordmark.svg" alt="" />
              </div>
            </div>
          )}
        </div>
        <div className="story-progress">
          <span style={{ height: `${progress}%` }} />
        </div>
        <ol className="story-dots">
          {steps.map((step, index) => (
            <li key={step.id}>
              <button
                type="button"
                className={index === active ? 'is-active' : ''}
                aria-label={`${index + 1}번째 화면: ${step.title.join(' ')}`}
                onClick={() => goTo(index)}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
