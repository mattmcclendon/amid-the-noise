// One anonymous portfolio journey per tab, expiring after 30 minutes of inactivity.
// Persist only fixed milestones, times and public paths. Never store campaign inputs.
type Send = (name: string, params?: Record<string, string | number>) => void;
type Slot = { link_id: string; link_url: string };
type Journey = {
  entry: string;
  time: number;
  steps: string[];
  pending?: Slot & { time: number };
  credit?: Slot;
  credited?: boolean;
};
const key = 'atn-portfolio';
const timeout = 30 * 60 * 1000;
const order = ['start', 'featured', 'experience', 'case', 'engaged', 'support', 'contact'];

export function trackHiring(send: Send, enabled: () => boolean) {
  const path = location.pathname.replace(/\/$/, '');
  const resume = document.querySelector<HTMLElement>('.work-page');
  const study = document.querySelector<HTMLElement>('.case-study-body');
  const publication = document.querySelector('.publication-body, article.book');
  const entry = resume ? 'work' : study ? 'case' : path === '/work/case-studies' ? 'index' : '';
  const local = new Set<string>();
  const url = location.origin + path;
  function once(name: string, params: Record<string, string | number> = {}) {
    if (local.has(name)) return;
    local.add(name);
    send(name, params);
  }
  function load(): Journey | undefined {
    try {
      const state = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (state && enabled() && Date.now() - state.time < timeout) return state;
      sessionStorage.removeItem(key);
    } catch { /* Tracking still works within the current document. */ }
  }
  let state = load();
  window.addEventListener('storage', e => {
    if (e.key === 'atn-analytics-disabled' && e.newValue === '1') {
      state = undefined;
      try { sessionStorage.removeItem(key); } catch { /* Storage unavailable */ }
    }
  });
  if (!enabled()) return;
  function save() {
    if (!state || !enabled()) return;
    state.time = Date.now();
    try { sessionStorage.setItem(key, JSON.stringify(state)); } catch { /* Optional storage */ }
  }
  function step(label: string) {
    if (!state || !enabled() || Date.now() - state.time >= timeout) return;
    const emit = (name: string) => {
      if (state!.steps.includes(name)) return;
      state!.steps.push(name);
      send('hire_' + name, { link_id: state!.entry });
    };
    if ((label === 'case' || label === 'contact') && !state.steps.includes(label)) {
      const route = [state.entry, ...state.steps.filter(k => order.includes(k) && k !== 'start')];
      send('portfolio_route_' + label, { link_id: route.join('>') });
    }
    emit(label);
    const i = order.indexOf(label);
    if (state.entry === 'work' && i > 0 && (i === 1 || state.steps.includes('seq_' + order[i-1]))) {
      emit('seq_' + label);
    }
    save();
  }
  function begin() {
    if (state || !entry || !enabled()) return;
    state = {entry, steps: [], time: Date.now()};
    step('start');
    // A coarse day marker measures portfolio returns without a browser identifier.
    try {
      const today = new Date().toISOString().slice(0,10);
      const day = localStorage.getItem('atn-portfolio-day');
      if (day && day < today) step('return');
      localStorage.setItem('atn-portfolio-day', today);
    } catch { /* No persistent storage */ }
  }
  function arrive() {
    if (document.hidden || !enabled()) return;
    begin();
    if (!state) return;
    const pending = state.pending;
    delete state.pending;
    if (pending && pending.link_url === url && Date.now() - pending.time < 120000 &&
        document.referrer && new URL(document.referrer).origin === location.origin &&
        new URL(document.referrer).pathname.replace(/\/$/, '') === '/work') {
      state.credit = {link_id: pending.link_id, link_url: pending.link_url};
      send('resume_open', state.credit);
    }
    if (study) {
      step('case');
      once('case_load', {link_url:url});
    }
    if (publication && path.startsWith('/writing/')) {
      const tags = (slug:string) => document.querySelector('.publication-tags a[href*="/tag/' + slug + '/"]');
      const category = tags('recovery') || tags('sobriety') ? 'recovery' :
        /^\/writing\/(papers|field-studies)\//.test(path) || tags('design') || tags('leadership') ||
        tags('decision-systems') || tags('product-strategy') || tags('ux') ||
        state.credit?.link_url === url || ['/writing/designing-under-constraint-autodesk','/writing/designing-trust-inside-modern-data-infrastructure'].includes(path) ? 'professional' : 'other';
      step('writing_' + category);
      if (state.steps.includes('case') && category === 'professional') step('support');
    }
    save();
  }
  // The page can return from the back/forward cache with outdated in-memory steps.
  window.addEventListener('pageshow', e => {
    if (e.persisted) { state = load(); arrive(); }
  });
  let started = false;
  function visible() {
    if (!document.hidden && !started) { started = true; arrive(); }
  }
  visible();
  document.addEventListener('visibilitychange', visible);
  let active = Date.now();
  function touch() {
    const now = Date.now();
    active = now;
    if (state && now - state.time >= timeout) { state = undefined; arrive(); }
    if (state && now - state.time > 15000) save();
  }
  for (const type of ['scroll','pointerdown','keydown']) window.addEventListener(type, touch, {passive:true});
  if (resume && typeof IntersectionObserver !== 'undefined') {
    const entries = [...resume.querySelectorAll<HTMLElement>('.resume-entry')];
    const employer = (el:Element) => el.querySelector<HTMLElement>('[data-work-entry]')?.dataset.workEntry;
    let focus = '', seconds = 0;
    function flush() {
      if (seconds) send('resume_focus', {link_id:focus + ':' + seconds});
      seconds = 0;
    }
    setInterval(() => {
      let next = '';
      if (!document.hidden && document.hasFocus() && Date.now() - active < 30000) {
        const middle = innerHeight / 2;
        const row = entries.find(el => {
          const box = el.getBoundingClientRect();
          return box.top <= middle && box.bottom > middle;
        });
        if (row) next = employer(row) || '';
      }
      if (next !== focus || seconds >= 30) flush();
      focus = next;
      if (focus) seconds++;
    }, 1000);
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
    window.addEventListener('beforeprint', () => once('resume_print'));
    const seen = new Set<Element>();
    const observer = new IntersectionObserver(items => {
      for (const item of items) if (!document.hidden && item.intersectionRatio >= 0.5) {
        views.get(item.target)?.();
        observer.unobserve(item.target);
      }
    }, {threshold:0.5});
    const views = new Map<Element,()=>void>();
    resume.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(link => {
      if (link.origin !== location.origin) return;
      const row = link.closest('.resume-entry');
      const slot = row ? employer(row) : link.hasAttribute('download') ? 'download' :
        link.closest('.featured-section') ? 'featured' :
        link.closest('.skills-list') ? 'skills' : link.closest('.management-reading') ? 'management' :
        link.closest('[aria-labelledby="how-i-work"]') ? 'value' :
        link.closest('[aria-labelledby="education"]') ? 'education' : 'browse';
      if (!slot) return;
      const params = {link_id:slot, link_url:link.origin + link.pathname.replace(/\/$/,'')};
      const target = link.querySelector('h3,h4') || link;
      const view = () => {
        if (!seen.has(target)) { seen.add(target); send('resume_view',params); }
      };
      views.set(target, view);
      observer.observe(target);
      let clicked = false;
      function activate(e: MouseEvent) {
        if (e.defaultPrevented || e.button !== (e.type === 'auxclick' ? 1 : 0) || !enabled()) return;
        view();
        if (clicked) return;
        send('resume_click',params);
        clicked = true;
        if (!state || link.hasAttribute('download') || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return;
        state.pending = {...params, time:Date.now()};
        delete state.credit;
        delete state.credited;
        save();
      }
      link.addEventListener('click',activate);
      link.addEventListener('auxclick',activate);
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) for (const el of views.keys()) if (!seen.has(el)) observer.observe(el);
    });
  }
  if (study) {
    const depth = () => {
      if (document.hidden) return;
      const box = study.getBoundingClientRect();
      if (!box.height) return;
      for (const n of [10,25,40,50,60,75,90,100]) {
        if (innerHeight - box.top >= box.height*n/100) once('case_depth_'+n,{link_url:url});
      }
    };
    depth();
    window.addEventListener('scroll',depth,{passive:true});
    window.addEventListener('resize',depth);
    document.addEventListener('visibilitychange',depth);
    const dialog = document.querySelector('#case-image-viewer');
    if (dialog) new MutationObserver(() => {
      const image = dialog.querySelector<HTMLImageElement>('img');
      if (dialog.hasAttribute('open') && image?.src && new URL(image.src).origin === location.origin) {
        send('case_image_open', {link_url:location.origin + new URL(image.src).pathname});
        step('image');
      }
    }).observe(dialog,{attributes:true,attributeFilter:['open']});
  }
  return {
    step,
    read() {
      if (study) step('engaged');
      if (state?.credit?.link_url === url && Date.now()-state.time < timeout) send('resume_read',state.credit);
    },
    contact(link:Element, method:string) {
      if (!state || Date.now()-state.time >= timeout) return;
      step('contact');
      const place = link.closest('.resume-heading') ? 'top' : link.closest('.contact-section') ? 'bottom' :
        link.closest('.sidebar') ? 'rail' : link.closest('footer') ? 'footer' : 'body';
      send('hire_touch_'+method,{link_id:place,link_url:location.origin + (path || '/')});
      if (!state.credited && state.credit) {
        send('resume_contact',state.credit);
        state.credited = true;
        save();
      }
    }
  };

}
