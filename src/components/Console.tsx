import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { ConsoleTab } from '../data/site';

type Props = { tabs: ConsoleTab[] };

const marks: Record<string, string> = {
  ok: '✓',
  info: '›',
  dim: '·',
  out: '→',
  cmd: '$',
};

export default function Console({ tabs }: Props) {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];
  const activeIndex = tabs.findIndex((t) => t.id === active.id);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    setCopied(false);
  }, [activeId]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(active.command);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = activeIndex;
    if (e.key === 'ArrowRight') next = (activeIndex + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (activeIndex + tabs.length - 1) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    setActiveId(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="console">
      <div className="console__tabs" role="tablist" aria-label="Agent 使用方式" onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`console-tab-${tab.id}`}
            aria-selected={tab.id === active.id}
            aria-controls={`console-panel-${tab.id}`}
            tabIndex={tab.id === active.id ? 0 : -1}
            className="console__tab"
            onClick={() => setActiveId(tab.id)}
          >
            <span>0{i + 1}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div
        className="console__window"
        key={active.id}
        role="tabpanel"
        id={`console-panel-${active.id}`}
        aria-labelledby={`console-tab-${active.id}`}
      >
        <div className="console__bar">
          <span className="console__dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span className="console__title">photocraft-cli — {active.sub.toLowerCase()}</span>
          <button className="console__copy" type="button" onClick={copy} aria-live="polite">
            {copied ? '已复制 ✓' : '复制命令'}
          </button>
        </div>

        <div className="console__cmd">
          <span className="console__prompt" aria-hidden="true">$</span>
          <pre><code>{active.command}</code></pre>
        </div>

        <div className="console__output" aria-label="运行输出">
          <p className="console__output-head"><span>OUTPUT</span><span>HEADLESS · 0 CLOUD</span></p>
          {active.lines.map((line) => (
            <p className={`console__line console__line--${line.kind}`}>
              <span aria-hidden="true">{marks[line.kind] ?? '·'}</span>
              <code>{line.text}</code>
            </p>
          ))}
        </div>

        <div className="console__foot">
          <span><i></i> 同一套命令注册表</span>
          <span>UI · CLI · JSON · MCP</span>
        </div>
      </div>
    </div>
  );
}
