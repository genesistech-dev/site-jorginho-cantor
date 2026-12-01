/* =========================================================
   Jorginho Santos — scripts do site (Vanilla JS)
   ========================================================= */

/* ---------- CONFIGURAÇÃO GERAL ---------- */
const CONFIG = {
  // WhatsApp da produção: só números, com DDI 55 + DDD
  whatsapp: '5513996145395',
  // Link do canal do YouTube (usado pelos vídeos sem ID). COLE AQUI o link do canal:
  youtubeChannel: 'https://www.youtube.com/',
};

/* ---------- AGENDA DE SHOWS ----------
   Edite a lista abaixo. Cada show:
     data:    'AAAA-MM-DD'
     evento:  nome do evento
     cidade:  'Cidade/UF'
     local:   nome do local
     link:    URL de ingressos/informações (deixe '' para abrir o WhatsApp)
     botao:   'Ingressos' ou 'Mais info'
     fechado: true para evento privado (mostra "Evento fechado" em vez de botão)
   Datas que já passaram são ocultadas automaticamente.
   Lista vazia = aparece só o bloco "Agenda aberta".

   ⚠️ AS DATAS ABAIXO SÃO EXEMPLOS DE LAYOUT. SUBSTITUA PELAS REAIS ANTES DE PUBLICAR.
*/
const SHOWS = [
  { data: '2026-12-19', evento: 'Especial de Fim de Ano', cidade: 'Bertioga/SP', local: 'Praia da Enseada', link: '', botao: 'Mais info' },
  { data: '2027-01-10', evento: 'Festival Sabores do Verão', cidade: 'Bertioga/SP', local: 'Centro', link: '', botao: 'Mais info' },
  { data: '2027-01-24', evento: 'Tributo a Renato Russo', cidade: 'Santos/SP', local: 'Teatro (a confirmar)', link: '', botao: 'Ingressos' },
  { data: '2027-02-06', evento: 'Evento corporativo', cidade: 'São Paulo/SP', local: 'Evento fechado', fechado: true },
];

/* ========================================================= */

document.documentElement.classList.add('js');

const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const escapeHTML = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Menu mobile ---------- */
(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu');

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });

  // Header sólido + botão flutuante após rolar
  const wa = document.querySelector('.wa-float');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    wa.classList.toggle('is-visible', y > window.innerHeight * 0.6);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ---------- Agenda ---------- */
(() => {
  const list = document.getElementById('agenda-list');
  if (!list) return;
  const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);

  const proximos = SHOWS
    .map((s) => ({ ...s, d: new Date(`${s.data}T00:00:00`) }))
    .filter((s) => !isNaN(s.d) && s.d >= hoje)
    .sort((a, b) => a.d - b.d);

  if (!proximos.length) {
    list.innerHTML = '<li class="agenda-empty">Novas datas em breve. Acompanhe pelo Instagram.</li>';
    return;
  }

  list.innerHTML = proximos.map((s) => {
    const dataTxt = s.d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    let acao;
    if (s.fechado) {
      acao = '<span class="show-private">Evento fechado</span>';
    } else {
      const href = s.link || waLink(`Olá! Quero mais informações sobre o show "${s.evento}" em ${s.cidade} (${dataTxt}).`);
      acao = `<a class="btn btn--ghost btn--sm" href="${escapeHTML(href)}" target="_blank" rel="noopener">${escapeHTML(s.botao || 'Mais info')}</a>`;
    }
    return `
      <li class="show reveal">
        <time class="show-date" datetime="${s.data}"><b>${String(s.d.getDate()).padStart(2, '0')}</b><span>${meses[s.d.getMonth()]}</span></time>
        <h3 class="show-event">${escapeHTML(s.evento)}</h3>
        <p class="show-place"><svg><use href="#i-pin"/></svg>${escapeHTML(s.cidade)} · ${escapeHTML(s.local)}</p>
        <div class="show-action">${acao}</div>
      </li>`;
  }).join('');
})();

/* ---------- Reveal ao rolar ---------- */
(() => {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });
})();

/* ---------- Link ativo no menu ---------- */
(() => {
  const links = [...document.querySelectorAll('.main-nav ul a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => io.observe(s));
})();

/* ---------- Vídeos do YouTube (miniatura + modal leve) ---------- */
(() => {
  const modal = document.getElementById('video-modal');
  const frame = document.getElementById('video-frame');
  let lastFocus = null;

  document.querySelectorAll('.video-card').forEach((card) => {
    const id = card.dataset.youtubeId?.trim();
    if (id) {
      const img = card.querySelector('img');
      img.src = `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
    }
    card.addEventListener('click', () => {
      if (!id) { window.open(CONFIG.youtubeChannel, '_blank', 'noopener'); return; }
      lastFocus = card;
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="Vídeo de Jorginho Santos" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      modal.hidden = false;
      document.body.classList.add('no-scroll');
      modal.querySelector('.video-modal__close').focus();
    });
  });

  const close = () => {
    modal.hidden = true;
    frame.innerHTML = '';
    document.body.classList.remove('no-scroll');
    lastFocus?.focus();
  };
  modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });
})();

/* ---------- Formulário de orçamento → WhatsApp ---------- */
(() => {
  const form = document.getElementById('quote-form');
  if (!form) return;
  const error = document.getElementById('form-error');
  const dateInput = form.querySelector('#f-data');
  dateInput.min = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach((f) => {
      const valid = f.value.trim() !== '';
      f.classList.toggle('is-invalid', !valid);
      f.setAttribute('aria-invalid', String(!valid));
      if (!valid) ok = false;
    });
    error.hidden = ok;
    if (!ok) { form.querySelector('.is-invalid')?.focus(); return; }

    const v = Object.fromEntries(new FormData(form));
    const dataFmt = new Date(`${v.data}T00:00:00`).toLocaleDateString('pt-BR');
    const msg = [
      'Olá! Gostaria de um orçamento para show do Jorginho Santos.',
      '',
      `*Nome:* ${v.nome}`,
      `*Contato:* ${v.contato}`,
      `*Data do evento:* ${dataFmt}`,
      `*Cidade:* ${v.cidade}`,
      `*Tipo de evento:* ${v.tipo}`,
      v.mensagem?.trim() ? `*Detalhes:* ${v.mensagem.trim()}` : '',
    ].filter((l, i, arr) => l !== '' || i === 1).join('\n');

    window.open(waLink(msg), '_blank', 'noopener');
  });

  form.querySelectorAll('[required]').forEach((f) => f.addEventListener('input', () => f.classList.remove('is-invalid')));
})();

/* ---------- Ano no rodapé ---------- */
document.getElementById('ano').textContent = new Date().getFullYear();
