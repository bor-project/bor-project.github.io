(() => {
  const names = {ru: 'Русский', en: 'English', 'zh-CN': '简体中文'};
  const current = document.documentElement.lang;
  const release = document.querySelector('.langs');
  const links = [...document.querySelectorAll('a.language, .langs a')];
  if (!links.length) return;
  const picker = document.createElement('details');
  picker.className = 'locale-picker';
  picker.innerHTML = '<summary><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20"/></svg>' + names[current] + '<i></i></summary><div></div>';
  const list = picker.lastElementChild;
  const trigger = picker.firstElementChild;
  if (release) release.before(picker);
  else links[0].before(picker);
  const headings = [...document.querySelectorAll('main :is(h1,h2,h3,h4,h5,h6)[id]')];
  const url = new URL(location.href);
  if (!release && url.searchParams.has('section')) {
    const target = headings[Number(url.searchParams.get('section'))];
    url.searchParams.delete('section');
    if (target) url.hash = target.id;
    history.replaceState(null, '', url);
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }
  for (const [code, label] of Object.entries(names)) {
    let a = links.find(link => link.lang === code);
    if (!a && code !== current) continue;
    if (!a) {
      a = document.createElement('a');
      a.lang = code;
      a.href = location.href;
    }
    a.textContent = label;
    a.setAttribute('aria-current', String(code === current));
    list.append(a);
    a.addEventListener('click', event => {
      picker.open = false;
      if (code === current) {
        event.preventDefault();
        trigger.focus();
        return;
      }
      if (!release) {
        const dest = new URL(a.href);
        dest.search = location.search;
        dest.hash = location.hash;
        const index = headings.findLastIndex(h => h.getBoundingClientRect().top <= 110);
        if (index >= 0 && scrollY > 80) dest.searchParams.set('section', index);
        a.href = dest.href;
      }
    });
  }
  if (release) release.remove();
  document.addEventListener('click', e => { if (!picker.contains(e.target)) picker.open = false; });
  document.addEventListener('focusin', e => { if (!picker.contains(e.target)) picker.open = false; });
  picker.addEventListener('keydown', e => {
    if (e.key === 'Escape') { picker.open = false; trigger.focus(); }
  });
})();
