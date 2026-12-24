/* Mundo Encantado: painel de ajustes do adulto (Pré I / Pré II, menos movimento, som).
   Precisa de /comum/mundo.js antes. Uso: Mundo.botaoAjustes()  (põe a engrenagem no canto)
   ou Mundo.abrirAjustes()  (abre o painel direto). Antes do painel, uma continha para o adulto. */
(function () {
  'use strict';
  if (!window.Mundo) return;
  function el(t, a, f) { var e = document.createElement(t); if (a) Object.keys(a).forEach(function (k) { if (k === 'texto') e.textContent = a[k]; else e.setAttribute(k, a[k]); }); (f || []).forEach(function (c) { if (c) e.append(c); }); return e; }
  function grupo(titulo, ops, atual, mudar) {
    var g = el('div', { class: 'me-grupo' }, [el('b', { texto: titulo })]), box = el('div', { class: 'me-ops', role: 'group', 'aria-label': titulo });
    ops.forEach(function (o) { var b = el('button', { type: 'button', class: 'me-op', 'aria-pressed': String(o[1] === atual), texto: o[0] }); b.addEventListener('click', function () { mudar(o[1]); box.querySelectorAll('.me-op').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); }); box.append(b); });
    g.append(box); return g;
  }
  function fechar(f) { f.remove(); }
  function painel(f, p) {
    p.replaceChildren(
      el('h2', { texto: 'Ajustes para o adulto' }),
      el('p', { texto: 'Valem para todos os mundos, neste aparelho.' }),
      grupo('Turma', [['Pré I (4 anos)', 'pre1'], ['Pré II (5 anos)', 'pre2']], Mundo.nivel(), function (v) { Mundo.ajustar({ nivel: v }); }),
      grupo('Menos movimento e brilho', [['Não', false], ['Sim', true]], Mundo.calmo(), function (v) { Mundo.ajustar({ calmo: v }); }),
      grupo('Som e voz', [['Ligado', true], ['Desligado', false]], Mundo.som(), function (v) { Mundo.ajustar({ som: v }); if (!v) Mundo.calar(); }),
      grupo('Volume', [['Baixo', 0.35], ['Médio', 0.65], ['Alto', 1]], [0.35, 0.65, 1].reduce(function (a, b) { var v = Mundo.volume() || 0.65; return Math.abs(b - v) < Math.abs(a - v) ? b : a; }), function (v) { Mundo.ajustar({ volume: v, som: true }); Mundo.falar('Assim está bom?', false); }),
      grupo('Baixa estimulação (sem música, sem brilhos, cores calmas)', [['Não', false], ['Sim', true]], Mundo.baixoEstimulo(), function (v) { Mundo.ajustar({ baixo: v }); })
    );
    var ok = el('button', { type: 'button', class: 'me-fechar', texto: 'Pronto' }); ok.addEventListener('click', function () { fechar(f); }); p.append(ok);
  }
  Mundo.abrirAjustes = function (semConta) {
    var f = el('div', { class: 'me-fundo' }), p = el('div', { class: 'me-painel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Ajustes para o adulto' });
    f.append(p); f.addEventListener('click', function (e) { if (e.target === f) fechar(f); }); document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { fechar(f); document.removeEventListener('keydown', esc); } });
    document.body.append(f);
    if (semConta) return painel(f, p);
    var a = 3 + Math.floor(Math.random() * 5), b = 2 + Math.floor(Math.random() * 5), certo = a + b, ops = [certo, certo + 1, certo - 1, certo + 2].sort(function () { return Math.random() - 0.5; });
    var conta = el('div', { class: 'me-conta' });
    ops.forEach(function (n) { var bt = el('button', { type: 'button', texto: String(n) }); bt.addEventListener('click', function () { if (n === certo) painel(f, p); else bt.style.visibility = 'hidden'; }); conta.append(bt); });
    p.append(el('h2', { texto: 'Chame um adulto' }), el('p', { texto: 'Quanto é ' + a + ' + ' + b + '?' }), conta);
    var x = el('button', { type: 'button', class: 'me-fechar', texto: 'Voltar' }); x.addEventListener('click', function () { fechar(f); }); p.append(x);
  };
  /* Botão grande "ouvir de novo": repete a última orientação narrada (Mundo.orientar). */
  Mundo.botaoRepetir = function (onde) {
    var b = el('button', { type: 'button', class: 'me-repetir-bt', 'aria-label': 'Ouvir de novo' });
    b.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12h5l7-6v20l-7-6H5z" fill="currentColor"/><path d="M21 11q4 5 0 10M24.5 7.5q7.5 8.5 0 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
    b.addEventListener('click', function () { Mundo.repetir(); b.classList.remove('me-bate'); void b.offsetWidth; b.classList.add('me-bate'); });
    (onde || document.body).append(b); return b;
  };
  Mundo.botaoAjustes = function () {
    var b = el('button', { type: 'button', class: 'me-ajustes-bt', 'aria-label': 'Ajustes para o adulto' });
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.4 13a7.5 7.5 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-1.7-1L15 3.4h-4l-.4 2.6a7 7 0 0 0-1.7 1l-2.4-1-2 3.4L4.6 11a7.5 7.5 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7 7 0 0 0 1.7-1l2.4 1 2-3.4zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"/></svg>';
    b.addEventListener('click', function () { Mundo.abrirAjustes(); }); document.body.append(b); return b;
  };
})();
