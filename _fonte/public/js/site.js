/* SÓFRETE — JS mínimo: seletor Empresa/Motorista, menu, abas, aparecer ao rolar e filme. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var BASE = (d.querySelector('meta[name="base-path"]') || { content: '' }).content;   // caminho-base (GitHub Pages: /SoFrete)
  function U(p) { return p && p.charAt(0) === '/' ? BASE + p : p; }
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- tablist genérico (teclado: setas, Home, End) ---------- */
  function ligaAbas(lista, aoMudar) {
    var abas = Array.prototype.slice.call(lista.querySelectorAll('[role="tab"]'));
    function ativa(alvo, foco) {
      abas.forEach(function (a) {
        var on = a === alvo;
        a.setAttribute('aria-selected', on ? 'true' : 'false');
        a.tabIndex = on ? 0 : -1;
      });
      if (foco) alvo.focus();
      aoMudar(alvo);
    }
    abas.forEach(function (a, i) {
      a.addEventListener('click', function () { ativa(a, false); });
      a.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = abas[(i + 1) % abas.length];
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = abas[(i - 1 + abas.length) % abas.length];
        else if (e.key === 'Home') n = abas[0];
        else if (e.key === 'End') n = abas[abas.length - 1];
        if (n) { e.preventDefault(); ativa(n, true); }
      });
    });
    return ativa;
  }

  /* ---------- hero: Empresa / Motorista (estado na URL) ---------- */
  var seletor = d.querySelector('.seletor');
  if (seletor) {
    var sincroniza = function () {
      var mot = root.getAttribute('data-para') === 'motorista';
      seletor.querySelectorAll('[role="tab"]').forEach(function (a) {
        var on = (a.getAttribute('data-para') === 'motorista') === mot;
        a.setAttribute('aria-selected', on ? 'true' : 'false'); a.tabIndex = on ? 0 : -1;
      });
    };
    ligaAbas(seletor, function (alvo) {
      var p = alvo.getAttribute('data-para');
      root.setAttribute('data-para', p);
      try {
        var u = new URL(location.href);
        if (p === 'motorista') u.searchParams.set('para', 'motorista'); else u.searchParams.delete('para');
        history.replaceState(null, '', u);
      } catch (e) {}
    });
    sincroniza();
  }

  /* ---------- player do filme reutilizável (lê /filme/filme.json) ---------- */
  function montaVideoEm(caixa) {
    if (!caixa || caixa.getAttribute('data-pronto')) return;
    caixa.setAttribute('data-pronto', '1');
    fetch(BASE + '/filme/filme.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (c) {
      var el;
      if (c.tipo === 'youtube' && c.id) {
        el = d.createElement('iframe');
        el.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(c.id) + '?rel=0';
        el.allow = 'encrypted-media; picture-in-picture; fullscreen'; el.allowFullscreen = true;
        el.title = c.titulo || 'Filme institucional';
      } else {
        el = d.createElement('video');
        el.controls = true; el.playsInline = true; el.preload = 'metadata';
        el.src = U(c.arquivo) + '#t=0.1';
        if (c.capa) el.poster = U(c.capa);
        el.setAttribute('aria-label', c.titulo || 'Filme institucional');
        if (c.legenda) { var t = d.createElement('track'); t.kind = 'captions'; t.srclang = 'pt-BR'; t.label = 'Português'; t.src = U(c.legenda); t.default = true; el.appendChild(t); }
      }
      caixa.appendChild(el);
    }).catch(function () { if (caixa.parentNode) caixa.parentNode.hidden = true; });
  }
  /* players soltos na página: só montam quando chegam perto da tela */
  var soltos = d.querySelectorAll('[data-video-lazy]');
  if (soltos.length) {
    if ('IntersectionObserver' in window) {
      var ioV = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { montaVideoEm(e.target); ioV.unobserve(e.target); } });
      }, { rootMargin: '300px 0px' });
      soltos.forEach(function (s) { ioV.observe(s); });
    } else { soltos.forEach(montaVideoEm); }
  }

  /* ---------- Como funciona: abas ---------- */
  var abas = d.querySelector('.abas');
  if (abas) {
    var caixaVideo = d.querySelector('[data-video-mot-box]');
    ligaAbas(abas, function (alvo) {
      d.querySelectorAll('.painel').forEach(function (p) { p.hidden = p.id !== alvo.getAttribute('aria-controls'); });
      if (alvo.id === 'ab-mot') montaVideoEm(caixaVideo);
      else { var v = caixaVideo && caixaVideo.querySelector('video'); if (v) v.pause(); }
    });
  }

  /* ---------- menu fixo compacto ao rolar ---------- */
  var topo = d.getElementById('topo');
  function rolou() { if (topo) topo.classList.toggle('compacto', window.scrollY > 24); }
  rolou(); window.addEventListener('scroll', rolou, { passive: true });

  /* ---------- menu do celular: tela cheia, Esc fecha, foco preso ---------- */
  var btn = d.querySelector('.menu-btn'), menu = d.getElementById('menu-m');
  if (btn && menu) {
    var focaveis = function () { return Array.prototype.slice.call(menu.querySelectorAll('a[href], button')); };
    var abre = function () {
      menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); root.classList.add('sem-rolar');
      var f = focaveis(); if (f[0]) f[0].focus();
    };
    var fecha = function (devolve) {
      menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); root.classList.remove('sem-rolar');
      if (devolve !== false) btn.focus();
    };
    btn.addEventListener('click', abre);
    menu.querySelector('.menu-fechar').addEventListener('click', function () { fecha(); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { fecha(false); }); });
    d.addEventListener('keydown', function (e) {
      if (menu.hidden) return;
      if (e.key === 'Escape') { fecha(); return; }
      if (e.key === 'Tab') {
        var f = focaveis(), p = f[0], u = f[f.length - 1];
        if (e.shiftKey && d.activeElement === p) { e.preventDefault(); u.focus(); }
        else if (!e.shiftKey && d.activeElement === u) { e.preventDefault(); p.focus(); }
      }
    });
    window.matchMedia('(min-width: 981px)').addEventListener('change', function (m) { if (m.matches && !menu.hidden) fecha(false); });
  }

  /* ---------- fecha o menu "Entrar" ao clicar fora / Esc ---------- */
  var entrar = d.querySelector('.entrar');
  if (entrar) {
    d.addEventListener('click', function (e) { if (!entrar.contains(e.target)) entrar.open = false; });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') entrar.open = false; });
  }

  /* ---------- aparecer ao rolar (uma vez; desligado com "menos movimento") ---------- */
  var itens = d.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduz) {
    root.classList.add('anima');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    itens.forEach(function (i) { io.observe(i); });
  }

  /* ---------- filme: lê /filme/filme.json; só carrega o vídeo ao clicar ---------- */
  var filme = d.querySelector('[data-filme]');
  if (filme) {
    var capa = filme.querySelector('[data-filme-capa]'), play = filme.querySelector('.filme-play');
    var cfg = null;
    fetch(BASE + '/filme/filme.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (c) {
      cfg = c;
      if (c.capa) capa.style.backgroundImage = 'url("' + U(c.capa) + '")';
      if (c.titulo) play.setAttribute('aria-label', 'Assistir ao filme: ' + c.titulo);
    }).catch(function () {});
    play.addEventListener('click', function () {
      if (!cfg) return;
      var el;
      if (cfg.tipo === 'youtube' && cfg.id) {
        el = d.createElement('iframe');
        el.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(cfg.id) + '?autoplay=1&rel=0';
        el.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; el.allowFullscreen = true;
        el.title = cfg.titulo || 'Filme institucional';
      } else {
        el = d.createElement('video');
        el.controls = true; el.autoplay = true; el.playsInline = true; el.preload = 'auto';
        el.src = U(cfg.arquivo); if (cfg.capa) el.poster = U(cfg.capa);
        if (cfg.legenda) { var t = d.createElement('track'); t.kind = 'captions'; t.srclang = 'pt-BR'; t.label = 'Português'; t.src = U(cfg.legenda); t.default = true; el.appendChild(t); }
        el.addEventListener('error', function () { capa.innerHTML = '<p class="filme-erro">Não foi possível carregar o vídeo agora. Tente de novo mais tarde.</p>'; });
      }
      capa.replaceChildren(el); capa.classList.add('tocando'); if (el.focus) el.focus();
    });
  }
})();

/* ---------- aba ativa do menu (verde + linha) ---------- */
(function () {
  var BASE = (document.querySelector('meta[name="base-path"]') || { content: '' }).content;
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  if (!links.length) return;
  function marca(id) {
    links.forEach(function (a) {
      var on = !!id && a.getAttribute('href') === BASE + '/#' + id;
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  var path = location.pathname.slice(BASE.length).replace(/\/$/, '');
  var porPagina = { '/empresas': 'empresas', '/motoristas': 'motoristas', '/seguranca': 'seguranca', '/sobre': 'sobre', '/contato': 'contato' };
  if (porPagina[path]) { marca(porPagina[path]); return; }
  if (path !== '' && path !== '/index.html') return;
  var mapa = [['empresas', 'empresas'], ['motoristas', 'motoristas'], ['como-funciona', null], ['seguranca', 'seguranca'], ['sobre', 'sobre'], ['mvv', 'sobre'], ['filme', 'sobre'], ['duvidas', null], ['contato', 'contato']];
  function atualiza() {
    var atual = null;
    mapa.forEach(function (m) {
      var el = document.getElementById(m[0]);
      if (el && el.getBoundingClientRect().top <= 140) atual = m[1];
    });
    marca(atual);
  }
  atualiza(); window.addEventListener('scroll', atualiza, { passive: true });
})();

/* ---------- tema claro / escuro (salvo no aparelho) ---------- */
(function () {
  var btn = document.querySelector('.tema-btn'); if (!btn) return;
  var root = document.documentElement;
  function pinta() {
    var claro = root.getAttribute('data-tema') === 'claro';
    btn.setAttribute('aria-pressed', claro ? 'true' : 'false');
    btn.setAttribute('aria-label', claro ? 'Mudar para o tema escuro' : 'Mudar para o tema claro');
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', claro ? '#FFFFFF' : '#000000');
  }
  btn.addEventListener('click', function () {
    var novo = root.getAttribute('data-tema') === 'claro' ? 'escuro' : 'claro';
    root.setAttribute('data-tema', novo);
    try { localStorage.setItem('sofrete-tema', novo); } catch (e) {}
    pinta();
  });
  pinta();
})();
