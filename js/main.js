(function () {
  'use strict';
  const $ = (q) => document.querySelector(q);
  const safe = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = (url) => /^https:\/\/[^\s"'<>]+$/i.test(url) ? url : '#';
  const data = window.SITE_CONTENT || {publications:[],updates:[],visibleUpdateCount:6};
  const pubRoot = $('#publicationList');
  if (pubRoot) {
    pubRoot.innerHTML = (data.publications||[]).map((p) => `<article class="pub-row"><div class="pub-year">${safe(p.year)}<small>${safe(p.type)}</small></div><div class="pub-main"><h3>${safe(p.title)}</h3><p class="pub-authors">${safe(p.authors)}</p><p class="pub-venue"><cite>${safe(p.venue)}</cite></p><div class="pub-links">${(p.links||[]).map(l=>`<a href="${safe(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer">${safe(l.label)} <span aria-hidden="true">↗</span></a>`).join('')}</div></div></article>`).join('');
  }
  const item = (x) => `<li><time>${safe(x.date)}</time><span>${safe(x.text)}${x.link?` <a href="${safe(safeUrl(x.link))}" target="_blank" rel="noopener noreferrer" aria-label="Read more about ${safe(x.date)}">↗</a>`:''}</span></li>`;
  const count = Math.max(0,Number(data.visibleUpdateCount)||6);
  if ($('#updatesList')) $('#updatesList').innerHTML=(data.updates||[]).slice(0,count).map(item).join('');
  if ($('#olderUpdatesList')) $('#olderUpdatesList').innerHTML=(data.updates||[]).slice(count).map(item).join('');
  const toggle = $('#themeToggle');
  function syncTheme(){const dark=document.documentElement.dataset.theme==='dark';if(toggle){toggle.innerHTML=(dark?'Light':'Dark')+' <span aria-hidden="true">◐</span>';toggle.setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' mode')}}
  syncTheme();
  toggle?.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('soumik-theme',theme)}catch(e){}syncTheme()});
  const nav=$('#siteNav'), menu=$('#menuToggle');
  menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');nav?.classList.toggle('is-open',open)});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','Open menu')}));
  $('#year').textContent=String(new Date().getFullYear());
})();
