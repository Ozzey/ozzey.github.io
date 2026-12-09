// Tabs (clips and result tables), chart tooltips, diagram animation toggle.
for (const list of document.querySelectorAll('[role="tablist"]')) {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = (tab, focus = true) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (!panel) continue;
      panel.hidden = !on;
      const video = panel.querySelector('video');
      if (video) {
        if (on && list.dataset.tabGroup === 'demos' && focus) video.play().catch(() => {});
        else video.pause();
      }
    }
    if (focus) tab.focus();
  };
  list.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (tab) select(tab);
  });
  list.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(tabs[(next + tabs.length) % tabs.length]);
  });
}

// Chart tooltip: one element, positioned over the hovered or focused mark.
const tip = document.getElementById('chart-tip');
const figure = tip?.closest('.chart-figure');
if (tip && figure) {
  const show = (el) => {
    const mark = el.querySelector?.('.mark') ?? el;
    const r = mark.getBoundingClientRect();
    const f = figure.getBoundingClientRect();
    tip.textContent = el.dataset.tip;
    tip.hidden = false;
    const x = Math.min(Math.max(r.left + r.width / 2 - f.left, 150), f.width - 150);
    tip.style.left = `${x}px`;
    tip.style.top = `${r.top - f.top}px`;
  };
  const hide = () => { tip.hidden = true; };
  for (const el of figure.querySelectorAll('[data-tip]')) {
    el.addEventListener('pointerenter', () => show(el));
    el.addEventListener('pointerleave', hide);
    el.addEventListener('focus', () => show(el));
    el.addEventListener('blur', hide);
  }
  figure.querySelector('.chart-scroll')?.addEventListener('scroll', hide, { passive: true });
}

// Diagram: pause / resume the flow animation.
const toggle = document.getElementById('architecture-toggle');
const diagram = document.querySelector('#architecture svg');
if (toggle && diagram && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const paused = diagram.classList.toggle('paused');
    toggle.textContent = paused ? 'Play animation' : 'Pause animation';
  });
}
