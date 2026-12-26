import { trackHiring } from './hiring';
function send(name: string, params: Record<string, string | number> = {}) {
  const { gtag } = window as Window & {
    gtag?: (command: 'event', name: string, params: Record<string, string | number>) => void;
  };
  gtag?.('event', name, params);
}

// Keep the section denominator independent of the number of essays on display.
function trackSelectedWriting(section: Element) {
  if (!('IntersectionObserver' in window)) return;
  const links = [...section.querySelectorAll<HTMLAnchorElement>('.publication-row h3 a[href]')];
  const viewed = new Set<Element>();
  let clicked = false;

  function report(name: string, link: HTMLAnchorElement) {
    send(name, {
      link_url: link.origin + link.pathname,
      link_text: link.textContent?.trim() ?? '',
      writing_position: links.indexOf(link) + 1,
    });
  }

  function view(link: HTMLAnchorElement) {
    if (viewed.has(link)) return;
    if (!viewed.size) report('selected_writing_view', link);
    viewed.add(link);
    report('selected_essay_view', link);
    observer.unobserve(link);
  }

  const observer = new IntersectionObserver(entries => {
    if (document.hidden) return;
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        view(entry.target as HTMLAnchorElement);
      }
    }
  }, { threshold: 0.5 });

  function observeVisiblePage() {
    observer.disconnect();
    if (!document.hidden) {
      for (const link of links) if (!viewed.has(link)) observer.observe(link);
    }
  }

  for (const link of links) {
    function activate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== (event.type === 'auxclick' ? 1 : 0)) return;
      // An activation can beat the first observer callback.
      view(link);
      if (!clicked) report('selected_writing_click', link);
      clicked = true;
      report('selected_essay_click', link);
    }
    link.addEventListener('click', activate);
    link.addEventListener('auxclick', activate);
  }

  observeVisiblePage();
  document.addEventListener('visibilitychange', observeVisiblePage);
}

const selected = document.querySelector('[data-selected-writing]');
if (selected) trackSelectedWriting(selected);

// Use editorial placements and paths only. Do not capture form values, search
// terms, email addresses, outbound query strings or per-reader identifiers.
const placements = [
  ['.site-header', 'header'], ['.sidebar', 'sidebar'], ['footer', 'footer'],
  ['.featured-section', 'featured'], ['[data-selected-writing]', 'selected_writing'],
  ['.learning-section', 'selected_field_studies'], ['.papers-section', 'selected_papers'],
  ['[aria-labelledby="core-title"]', 'start_here'], ['.recent-writing', 'recent_writing'],
  ['.papers-shelf', 'writing_papers'], ['.field-studies-shelf', 'writing_field_studies'],
  ['[aria-labelledby="subjects-title"]', 'writing_subjects'],
  ['.publication-pagination', 'next_article'], ['.publication-tags', 'tags'],
  ['.publication-body nav[aria-label$=" series"]', 'series'],
  ['.publication-body nav', 'related'], ['.publication-body', 'article'],
  ['.case-study-body', 'case_study'], ['#search', 'search_results'],
] as const;

function placement(target: Element) {
  return placements.find(([selector]) => target.closest(selector))?.[1] ?? 'main';
}

function followLink(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== (event.type === 'auxclick' ? 1 : 0)) return;
  const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link || selected?.contains(link) && link.closest('.publication-row h3')) return;
  const source = { link_id: placement(link) };
  if (link.protocol === 'mailto:' || link.protocol === 'tel:') {
    if (link.protocol === 'mailto:' && /^matthew@amidthenoise\.com$/i.test(link.pathname)) {
      trackContact('email');
      hiring?.contact(link, 'email');
    }
    send('contact_click', { ...source, method: link.protocol.slice(0, -1) });
    return;
  }
  if (!['https:', 'http:'].includes(link.protocol)) return;
  if (link.origin === location.origin || /^(www\.)?amidthenoise\.com$/.test(link.hostname)) {
    if (link.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '')) return;
    send('internal_link_click', { ...source, link_url: link.origin + link.pathname });
  } else if (/^(www\.)?linkedin\.com$/.test(link.hostname) && /^\/in\/mattmcclendon\/?$/i.test(link.pathname)) {
    trackContact('linkedin');
    hiring?.contact(link, 'linkedin');
    send('linkedin_click', source);
  } else {
    send('external_link_click', { ...source, link_domain: link.hostname });
  }
}

document.addEventListener('click', followLink);
document.addEventListener('auxclick', followLink);
document.addEventListener('submit', event => {
  if (event.target instanceof HTMLFormElement && event.target.matches('.publication-cta-form')) {
    send('subscribe_attempt');
  }
});

// A second view of /work or a second essay is visible in GA's session paths.
if (/^\/work(\/|$)/.test(location.pathname)) send('portfolio_view');
const article = document.querySelector('.publication-body, .case-study-body, article.book');
// Keep only the last publication path and time in this tab. No query strings,
// contact addresses, user IDs or cross-tab history are needed.
const latestKey = 'atn-last-publication';
const currentPath = location.pathname.replace(/\/$/, '');
const currentURL = location.origin + currentPath;
const analyticsEnabled = () => typeof (window as Window & {gtag?: unknown}).gtag === 'function';
const hiring = trackHiring(send, analyticsEnabled);
function previousPublication() {
  try {
    const raw = sessionStorage.getItem(latestKey);
    if (!raw) return;
    const { path, time } = JSON.parse(raw);
    if (analyticsEnabled() && typeof path === 'string' && /^\/(work|writing)\/[a-z0-9_/-]+$/i.test(path) &&
        Date.now() - time >= 0 && Date.now() - time < 30 * 60 * 1000) return path as string;
    sessionStorage.removeItem(latestKey);
  } catch { /* Some browsers disable session storage. */ }
}
function rememberPublication() {
  if (!analyticsEnabled()) return;
  try {
    sessionStorage.setItem(latestKey, JSON.stringify({ path: currentPath, time: Date.now() }));
  } catch { /* Direct contact measurement still works. */ }
}
function trackPublication() {
  if (!analyticsEnabled()) return;
  const previous = previousPublication();
  rememberPublication();
  window.addEventListener('pageshow', event => { if (event.persisted) rememberPublication(); });
  window.addEventListener('pagehide', rememberPublication);
  send('publication_load', {link_url: currentURL});
  if (!previous || previous === currentPath || !document.referrer) return;
  const from = new URL(document.referrer);
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (navigation?.type !== 'navigate' || from.origin !== location.origin ||
      from.pathname.replace(/\/$/, '') !== previous) return;
  const source = {link_url: location.origin + previous};
  send('publication_next', source);
  return source;
}
const contactActions = new Set<string>();
function trackContact(method: 'email' | 'linkedin') {
  const path = article ? currentPath : previousPublication();
  if (!path || !analyticsEnabled()) return;
  const key = method + path;
  if (contactActions.has(key)) return;
  contactActions.add(key);
  send('publication_' + (article ? 'direct_' : 'later_') + method, {link_url: location.origin + path});
}

if (article) {
  const onward = trackPublication();
  const interacted = (event: Event) => {
    if (!(event.target instanceof Element) || !event.target.closest('button, summary, select, input[type=range], [role=button]')) return;
    send('figure_interaction');
    article.removeEventListener('click', interacted);
    article.removeEventListener('change', interacted);
  };
  article.addEventListener('click', interacted);
  article.addEventListener('change', interacted);

  // Cumulative foreground time and depth are proxies for reading.
  let visibleSeconds = 0;
  let halfway = false;
  let end = false;
  let engaged = false;
  function progress() {
    if (document.hidden) return;
    const rect = article!.getBoundingClientRect();
    if (!rect.height || rect.bottom < 0 || rect.top >= innerHeight) return;
    const fraction = (innerHeight - rect.top) / rect.height;
    if (!halfway && fraction >= 0.5) {
      halfway = true;
      send('reading_halfway');
    }
    if (!end && fraction >= 0.9) {
      end = true;
      send('reading_end');
    }
    if (!engaged && halfway && visibleSeconds >= 30) {
      engaged = true;
      send('engaged_read');
      hiring?.read();
      if (onward) send('publication_next_read', onward);
      if (referral) send('discovery_read', referral);
    }
    if (engaged && end) clearInterval(timer);
  }
  const timer = setInterval(() => {
    if (document.hidden) return;
    const bounds = article.getBoundingClientRect();
    if (bounds.bottom > 0 && bounds.top < innerHeight) visibleSeconds++;
    progress();
  }, 1000);
  progress();
}

// Count each milestone once per /work load, including returns from the back cache.
// Fixed event names keep the private GA report independent of custom dimensions.
function trackWork(page: HTMLElement) {
  const seen = new Set<string>();
  function once(name: string) {
    if (seen.has(name)) return;
    seen.add(name);
    if (name === 'work_featured_view') hiring?.step('featured');
    if (name === 'work_experience') hiring?.step('experience');
    send(name);
  }
  const card = page.querySelector<HTMLAnchorElement>('.featured-link');
  const targets = new Map<Element, string>();
  if (card) {
    targets.set(card, 'work_featured_view');
    function activate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== (event.type === 'auxclick' ? 1 : 0)) return;
      once('work_featured_view');
      once('work_featured_click');
    }
    card.addEventListener('click', activate);
    card.addEventListener('auxclick', activate);
  }
  for (const id of ['resume', 'experience', 'skills', 'management-experience', 'education', 'how-i-work', 'continue-the-conversation']) {
    const heading = page.querySelector('#' + id);
    if (heading) targets.set(heading, 'work_' + id.replaceAll('-', '_'));
  }
  page.querySelectorAll<HTMLElement>('[data-work-entry]').forEach(heading => {
    targets.set(heading, 'work_entry_' + heading.dataset.workEntry);
  });

  // Measure against the work column, excluding the mobile sidebar and footer.
  function measure() {
    if (document.hidden) return;
    once('work_load');
    const rect = page.getBoundingClientRect();
    if (!rect.height) return;
    for (const [target, name] of targets) {
      const box = target.getBoundingClientRect();
      const visible = Math.min(innerHeight, box.bottom) - Math.max(0, box.top);
      if (box.height && visible >= Math.min(innerHeight, box.height) / 2) {
        once(name);
        targets.delete(target);
      }
    }
    if (seen.has('work_featured_view') && !seen.has('work_featured_click') &&
        card && card.getBoundingClientRect().bottom <= 0) once('work_featured_pass');
    const depth = (innerHeight - rect.top) / rect.height;
    for (const percent of [25, 50, 75, 90, 100]) {
      if (depth >= percent / 100) once('work_depth_' + percent);
    }
  }
  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      measure();
    });
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  document.addEventListener('visibilitychange', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(page);
  measure();
}
const work = document.querySelector<HTMLElement>('.work-page');
if (work && /^\/work\/?$/.test(location.pathname)) trackWork(work);

// Attribute a direct, same-tab read without decorating URLs or identifying readers.
const referralKey = 'atn-discovery';
function takeReferral() {
  try {
    const raw = sessionStorage.getItem(referralKey);
    if (!raw) return;
    sessionStorage.removeItem(referralKey);
    const { source, path, slot, time } = JSON.parse(raw);
    const referrer = new URL(document.referrer);
    if (referrer.origin !== location.origin || referrer.pathname !== source ||
        Date.now() - time > 120000 || path !== location.pathname.replace(/\/$/, '') ||
        !/^(home|writing|cases|fields|papers)_[a-z]+_\d+$/.test(slot)) return;
    return { link_id: slot, link_url: location.origin + path };
  } catch { /* Storage may be unavailable. */ }
}
const referral = takeReferral();

const listings: Record<string, [string, Record<string, string>]> = {
  '': ['home', {
    featured: '.featured-section', essays: '[data-selected-writing]',
    studies: '.learning-section', papers: '.papers-section',
  }],
  '/writing': ['writing', {
    start: '[aria-labelledby="core-title"]', papers: '.papers-shelf',
    studies: '.field-studies-shelf', subjects: '.writing-section[aria-labelledby="subjects-title"]',
    recent: '.recent-writing',
  }],
  '/work/case-studies': ['cases', {
    selected: '.case-study-group[aria-labelledby="selected-work"]',
    systems: '.case-study-group[aria-labelledby="systems-frameworks"]',
  }],
  '/writing/field-studies': ['fields', { published: '.field-studies-section' }],
  '/writing/papers': ['papers', { published: '.papers-section' }],
};

function trackDiscovery(column: HTMLElement, prefix: string, shelves: Record<string, string>) {
  const sent = new Set<string>();
  const once = (name: string) => {
    if (sent.has(name)) return;
    sent.add(name);
    send(name);
  };
  const watches = new Map<Element, () => void>();
  const passes = new Map<Element, () => void>();
  let last: Element = column;
  for (const [key, selector] of Object.entries(shelves)) {
    const section = column.querySelector(selector);
    if (!section) continue;
    last = section;
    const shelf = prefix + '_' + key;
    const show = () => once(shelf + '_view');
    const heading = section.querySelector('h2');
    if (heading) watches.set(heading, show);
    const links = section.querySelectorAll<HTMLAnchorElement>(
      '.featured-link, .publication-row h3 a, .content-row > a, .subject-list a, .section-more-link a, .archive-link a'
    );
    links.forEach((link, index) => {
      const navigation = !!link.closest('.section-more-link, .archive-link, .subject-list');
      const slot = shelf + '_' + (navigation ? 'nav' : index + 1);
      const path = link.pathname.replace(/\/$/, '');
      const params = { link_id: navigation ? slot + '_' + (index + 1) : slot, link_url: link.origin + path };
      const target = link.matches('.featured-link') ? link : link.querySelector('h3') || link;
      const row = link.closest('.publication-row, .content-row') || link;
      let viewed = false;
      let clicked = false;
      function view() {
        if (viewed) return;
        viewed = true;
        show();
        send('discovery_view', params);
        if (!clicked) passes.set(row, () => send('discovery_pass', params));
      }
      watches.set(target, view);
      function activate(event: MouseEvent) {
        if (event.defaultPrevented || event.button !== (event.type === 'auxclick' ? 1 : 0)) return;
        if (clicked) return;
        clicked = true;
        view();
        passes.delete(row);
        once(shelf + '_click');
        send('discovery_click', params);
        if (navigation || /\.pdf$/i.test(path) || !analyticsEnabled() || link.origin !== location.origin || link.target === '_blank' ||
            event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        try {
          sessionStorage.setItem(referralKey, JSON.stringify({source: location.pathname, path, slot, time: Date.now()}));
        } catch { /* Click measurement does not require storage. */ }
      }
      link.addEventListener('click', activate);
      link.addEventListener('auxclick', activate);
    });
  }
  function measure() {
    if (document.hidden) return;
    once(prefix + '_load');
    const top = column.getBoundingClientRect().top;
    const height = last.getBoundingClientRect().bottom - top;
    if (height <= 0) return;
    for (const [element, view] of watches) {
      const box = element.getBoundingClientRect();
      const visible = Math.min(innerHeight, box.bottom) - Math.max(0, box.top);
      if (box.height && visible >= Math.min(innerHeight, box.height) / 2) {
        view();
        watches.delete(element);
      }
    }
    for (const [element, pass] of passes) {
      if (element.getBoundingClientRect().bottom <= 0) {
        pass();
        passes.delete(element);
      }
    }
    for (const n of [25, 50, 75, 90, 100]) {
      if (innerHeight - top >= height * n / 100) once(prefix + '_depth_' + n);
    }
  }
  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; measure(); });
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  document.addEventListener('visibilitychange', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(column);
  measure();
}
const column = document.querySelector<HTMLElement>('.main-content');
const listing = listings[currentPath];
if (column && analyticsEnabled() && listing) trackDiscovery(column, ...listing);
