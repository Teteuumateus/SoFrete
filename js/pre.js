/* Roda antes de pintar a página: aplica ?para=motorista e o tema salvo sem "piscar" */
(function () {
  var r = document.documentElement;
  try {
    var p = new URLSearchParams(location.search).get('para');
    r.setAttribute('data-para', p === 'motorista' ? 'motorista' : 'empresa');
    r.classList.add('js');
  } catch (e) {}
  try { var q = new URLSearchParams(location.search).get('tema'); r.setAttribute('data-tema', (q || localStorage.getItem('sofrete-tema')) === 'claro' ? 'claro' : 'escuro'); }
  catch (e) { r.setAttribute('data-tema', 'escuro'); }
})();
