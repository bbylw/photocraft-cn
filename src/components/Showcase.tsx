import { useRef, useState, type KeyboardEvent } from 'react';

export interface ShowcaseItem {
  id: string;
  no: string;
  tab: string;
  tabEn: string;
  art: string;
  title: string;
  short: string;
  body: string;
  specs: Array<[string, string]>;
  alt: string;
  full: string;
  thumb: string;
}

type Props = { items: ShowcaseItem[] };

export default function Showcase({ items }: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const item = items[active];
  const total = String(items.length).padStart(2, '0');

  const select = (index: number, focus = false) => {
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = active;
    if (e.key === 'ArrowRight') next = (active + 1) % items.length;
    else if (e.key === 'ArrowLeft') next = (active + items.length - 1) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <div className="showcase">
      <div className="showcase__stage">
        <figure className="showcase__frame" key={item.id}>
          <div className="showcase__frame-bar" aria-hidden="true">
            <span>
              PLATE <b>{item.no}</b> / {total}
            </span>
            <span>{item.tabEn}</span>
            <span className="showcase__frame-meta">OFFSCREEN CAPTURE · REAL APP</span>
          </div>
          <div className="showcase__media">
            <img
              src={item.full}
              width={1600}
              height={1000}
              alt={item.alt}
              loading={active === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
            <span className="showcase__corner showcase__corner--tl" aria-hidden="true" />
            <span className="showcase__corner showcase__corner--br" aria-hidden="true" />
          </div>
          <figcaption className="showcase__caption">
            <span>{item.art}</span>
            <span>{item.tabEn} / {item.no}</span>
          </figcaption>
        </figure>
      </div>

      <article
        className="showcase__detail"
        key={`detail-${item.id}`}
        role="tabpanel"
        id={`plate-panel-${item.id}`}
        aria-labelledby={`plate-tab-${item.id}`}
        aria-live="polite"
      >
        <p className="showcase__kicker">
          <span>{item.no}</span>
          <i>/</i>
          {item.tab}
        </p>
        <h3 className="showcase__title">{item.title}</h3>
        <p className="showcase__lead">{item.short}</p>
        <p className="showcase__body">{item.body}</p>
        <dl className="showcase__specs">
          {item.specs.map(([value, label]) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </article>

      <div className="showcase__strip" role="tablist" aria-label="选择作品截图" onKeyDown={onKeyDown}>
        {items.map((it, i) => (
          <button
            key={it.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`plate-tab-${it.id}`}
            aria-selected={i === active}
            aria-controls={`plate-panel-${it.id}`}
            tabIndex={i === active ? 0 : -1}
            className="showcase__thumb"
            data-active={i === active}
            onClick={() => select(i)}
          >
            <span className="showcase__thumb-img">
              <img src={it.thumb} width={480} height={300} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="showcase__thumb-no">{it.no}</span>
            <span className="showcase__thumb-name">{it.tab}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
