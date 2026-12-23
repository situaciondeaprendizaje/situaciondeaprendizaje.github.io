/* Generador de Situación de Aprendizaje Fácil (Primaria, RD 157/2022). Funciona en el navegador, sin servidor ni IA: 0 € por uso. */
(function () {
  'use strict';
  var CUR = window.SAF_CUR, DESC = window.SAF_DESC, RETOS = window.SAF_RETOS;
  var $ = function (s) { return document.querySelector(s); };
  var CICLO = { '1': '1', '2': '1', '3': '2', '4': '2', '5': '3', '6': '3' };
  var NCICLO = { '1': 'primer ciclo', '2': 'segundo ciclo', '3': 'tercer ciclo' };
  var CLAVE = { CCL: 'Competencia en comunicación lingüística', CP: 'Competencia plurilingüe', STEM: 'Competencia matemática y competencia en ciencia, tecnología e ingeniería', CD: 'Competencia digital', CPSAA: 'Competencia personal, social y de aprender a aprender', CC: 'Competencia ciudadana', CE: 'Competencia emprendedora', CCEC: 'Competencia en conciencia y expresión culturales' };
  var ORDEN_AREAS = ['LCL', 'MAT', 'CM', 'LE', 'EA', 'EF', 'EVCE'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function gc(path, title) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: location.host + '/generador/' + path, title: title, event: true }); } catch (e) {} }
  function curso() { return $('#g-curso').value; }
  function ciclo() { return CICLO[curso()]; }
  function area() { return $('#g-area').value; }
  function datos() { return CUR[area()].c[ciclo()]; }

  function pintarAreas() {
    var c = ciclo(), sel = $('#g-area'), prev = sel.value; sel.innerHTML = '';
    ORDEN_AREAS.forEach(function (a) {
      if (!CUR[a].c[c]) return;
      var o = document.createElement('option'); o.value = a; o.textContent = CUR[a].n; sel.appendChild(o);
    });
    if (prev && CUR[prev].c[c]) sel.value = prev;
    $('#g-nota-evce').hidden = c !== '3';
  }
  function retosDe() { return RETOS.filter(function (r) { return r.area === area() && r.ciclo === ciclo(); }); }
  function pintarRetos() {
    var box = $('#g-retos'), rs = retosDe(), h = '';
    rs.forEach(function (r, i) {
      h += '<label class="g-reto"><input type="radio" name="reto" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + esc(r.t) + '</b><small>' + esc(r.reto) + '</small></span></label>';
    });
    h += '<label class="g-reto"><input type="radio" name="reto" value="propio"><span><b>Mi propio tema</b><small>Escribe el título, el reto y el producto final; el resto se arma con la estructura del ciclo.</small></span></label>';
    box.innerHTML = h;
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', alCambiarReto); });
    alCambiarReto();
  }
  function retoSel() { var v = (document.querySelector('input[name=reto]:checked') || {}).value; return v === 'propio' ? null : retosDe()[+v]; }
  function alCambiarReto() {
    var r = retoSel();
    $('#g-propio').hidden = !!r;
    if (!r && document.querySelectorAll('input[name=crit]').length) return; // «Mi propio tema»: se conservan los criterios y saberes marcados
    pintarCriterios(r ? r.crit : []);
    pintarSaberes(r ? r.kw : []);
  }
  function pintarCriterios(pre) {
    var D = datos(), A = CUR[area()], h = '', ultimo = null;
    D.cr.forEach(function (k) {
      if (k[1] !== ultimo) {
        if (ultimo !== null) h += '</fieldset>';
        ultimo = k[1];
        h += '<fieldset class="g-grupo"><legend>Competencia específica ' + k[1] + '. <span>' + esc(corto(A.ce[k[1]][0])) + '</span></legend>';
      }
      h += '<label class="g-chk"><input type="checkbox" name="crit" value="' + k[0] + '"' + (pre.indexOf(k[0]) > -1 ? ' checked' : '') + '><span><b>' + k[0] + '</b> ' + esc(k[2]) + '</span></label>';
    });
    $('#g-criterios').innerHTML = h + '</fieldset>';
    contar();
  }
  function pintarSaberes(kw) {
    var D = datos(), h = '', n = 0;
    D.sa.forEach(function (b, bi) {
      h += '<fieldset class="g-grupo"><legend>' + b[0] + '. ' + esc(b[1]) + '</legend>';
      b[2].forEach(function (it, ii) {
        var t = it[0].toLowerCase(), marca = n < 4 && kw.some(function (k) { return t.indexOf(k.toLowerCase()) > -1; });
        if (marca) n++;
        h += '<label class="g-chk"><input type="checkbox" name="sab" value="' + bi + '-' + ii + '"' + (marca ? ' checked' : '') + '><span>' + (it[1] ? '<i>' + esc(it[1]) + ':</i> ' : '') + esc(it[0]) + '</span></label>';
      });
      h += '</fieldset>';
    });
    $('#g-saberes').innerHTML = h;
    contar();
  }
  function corto(t) { var i = t.indexOf(','); return i > 30 && i < 120 ? t.slice(0, i) : (t.length > 120 ? t.slice(0, 117) + '…' : t); }
  function nucleo(t) {
    var p = t.split(/[,;.]/)[0].trim();
    p = p.replace(/^(de forma guiada|de manera guiada|de forma acompañada|de manera acompañada|con autonomía creciente|con cierta autonomía)\s*/i, '');
    if (p.split(' ').length > 16) p = p.split(' ').slice(0, 14).join(' ') + '…';
    return '«' + esc(p.charAt(0).toLowerCase() + p.slice(1)) + '»';
  }
  function contar() {
    $('#g-n-crit').textContent = document.querySelectorAll('input[name=crit]:checked').length;
    $('#g-n-sab').textContent = document.querySelectorAll('input[name=sab]:checked').length;
  }

  // Sesiones para «Mi propio tema»: estructura del anexo III (contexto, tareas de complejidad creciente, producto con sentido).
  function sesionesPropias(prod) {
    return [
      ['Partimos del reto', 'Presentamos la situación y el reto. Recogemos ideas previas y preguntas en un mural o diario de clase.', 'Gran grupo'],
      ['Exploramos', 'Observamos ejemplos y fuentes seleccionadas por el docente para entender el problema.', 'Parejas'],
      ['Investigamos', 'Buscamos y organizamos la información necesaria para el producto, anotando de dónde sale.', 'Equipos de 4'],
      ['Creamos', 'Elaboramos un primer borrador de ' + (prod ? prod.charAt(0).toLowerCase() + prod.slice(1).replace(/\.$/, '') : 'el producto final') + '.', 'Equipos de 4'],
      ['Revisamos', 'Revisamos el borrador con una lista de control y la opinión de otro equipo; mejoramos.', 'Equipos'],
      ['Compartimos', 'Presentamos el producto final a un público real (otra clase, familias o el centro) y reflexionamos sobre lo aprendido.', 'Gran grupo']
    ];
  }

  function generar(e) {
    if (e) e.preventDefault();
    var A = CUR[area()], D = datos(), r = retoSel(), c = curso(), cic = ciclo();
    var crits = Array.prototype.map.call(document.querySelectorAll('input[name=crit]:checked'), function (i) { return i.value; });
    var err = $('#g-error');
    if (!r && (!$('#g-titulo').value.trim() || !$('#g-reto').value.trim() || !$('#g-prod').value.trim())) { err.textContent = 'Con «Mi propio tema», escribe el título, el reto y el producto final.'; err.hidden = false; $('#g-propio').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (!crits.length) { err.textContent = 'Marca al menos un criterio de evaluación.'; err.hidden = false; $('#g-criterios').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    var titulo, ctx, reto, prod, ses, rec, dua, ev;
    if (r) { titulo = r.t; ctx = r.ctx; reto = r.reto; prod = r.prod; ses = r.ses; rec = r.rec; dua = r.dua; ev = r.ev; }
    else {
      titulo = $('#g-titulo').value.trim(); reto = $('#g-reto').value.trim(); prod = $('#g-prod').value.trim();
      if (!titulo || !reto || !prod) { err.textContent = 'Con «Mi propio tema», escribe el título, el reto y el producto final.'; err.hidden = false; $('#g-propio').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      ctx = $('#g-ctx').value.trim() || '(Describe aquí la situación del entorno o del grupo que da sentido al reto.)';
      ses = sesionesPropias(prod); rec = '(Completa con los recursos del aula y del centro.)';
      dua = ['Información en varios formatos (texto, imagen, audio, objetos).', 'Distintas formas de presentar el producto (oral, escrita, gráfica o digital).'];
      ev = ['Ideas previas y preguntas iniciales', 'Diario de clase; borradores; observación del trabajo en equipo', 'Producto final y presentación con rúbrica'];
    }
    err.hidden = true;
    var tit2 = $('#g-titulo-propio').value.trim(); if (r && tit2) titulo = tit2;
    var ccaa = $('#g-ccaa').value.trim(), grupo = $('#g-grupo').value.trim(), dur = $('#g-dur').value;
    var CR = D.cr.filter(function (k) { return crits.indexOf(k[0]) > -1; });
    var ces = []; CR.forEach(function (k) { if (ces.indexOf(k[1]) < 0) ces.push(k[1]); });
    var descs = []; ces.forEach(function (n) { A.ce[n][1].forEach(function (x) { if (descs.indexOf(x) < 0) descs.push(x); }); });
    var claves = []; descs.forEach(function (x) { var p = x.replace(/\d+$/, ''); if (claves.indexOf(p) < 0) claves.push(p); });
    var SAB = Array.prototype.map.call(document.querySelectorAll('input[name=sab]:checked'), function (i) { var p = i.value.split('-'); var b = D.sa[+p[0]]; return [b[0] + '. ' + b[1], b[2][+p[1]][0]]; });
    var nCur = c + '.º';
    var h = '';
    h += '<h2 class="d-tit">Situación de aprendizaje: «' + esc(titulo) + '»</h2>';
    h += '<table class="d-tabla"><tbody>' +
      '<tr><th>Etapa y curso</th><td>Educación Primaria, ' + nCur + ' (' + NCICLO[cic] + ')</td></tr>' +
      '<tr><th>Área</th><td>' + esc(A.n) + '</td></tr>' +
      '<tr><th>Temporalización</th><td>' + ses.length + ' sesiones de ' + esc(dur) + ' minutos</td></tr>' +
      (grupo ? '<tr><th>Grupo</th><td>' + esc(grupo) + '</td></tr>' : '') +
      '<tr><th>Referente normativo</th><td>Real Decreto 157/2022, de 1 de marzo (BOE-A-2022-3296)' + (ccaa ? ' y decreto de currículo de ' + esc(ccaa) : ' y decreto de currículo de tu comunidad autónoma') + '</td></tr>' +
      '</tbody></table>';
    h += '<h3>Justificación y contexto</h3><p>' + esc(ctx) + '</p>';
    h += '<h3>Reto</h3><p>' + esc(reto) + '</p>';
    h += '<h3>Producto final</h3><p>' + esc(prod) + '</p>';
    h += '<h3>Competencias clave</h3><ul>' + claves.map(function (p) { return '<li>' + esc(CLAVE[p] || p) + ' (' + p + ')</li>'; }).join('') + '</ul>';
    h += '<h3>Competencias específicas</h3><ul>' + ces.map(function (n) { return '<li><b>' + esc(A.n) + ', competencia específica ' + n + '.</b> ' + esc(A.ce[n][0]) + ' <span class="d-desc">Descriptores del Perfil de salida: ' + A.ce[n][1].join(', ') + '.</span></li>'; }).join('') + '</ul>';
    h += '<h3>Descriptores operativos (anexo I)</h3><ul class="d-peq">' + descs.map(function (x) { return '<li><b>' + x + '.</b> ' + esc(DESC[x] || '') + '</li>'; }).join('') + '</ul>';
    h += '<h3>Criterios de evaluación (' + NCICLO[cic] + ')</h3><ul>' + CR.map(function (k) { return '<li><b>' + k[0] + '</b> ' + esc(k[2]) + '</li>'; }).join('') + '</ul>';
    h += '<h3>Saberes básicos (' + NCICLO[cic] + ')</h3>' + (SAB.length ? '<ul>' + SAB.map(function (s) { return '<li><i>' + esc(s[0]) + ':</i> ' + esc(s[1]) + '</li>'; }).join('') + '</ul>' : '<p>(Marca en el generador los saberes básicos que trabaja la situación.)</p>');
    h += '<h3>Secuencia de sesiones</h3><table class="d-tabla d-ses"><thead><tr><th>Sesión</th><th>Actividades</th><th>Agrupamiento</th></tr></thead><tbody>' +
      ses.map(function (s, i) { return '<tr><td>' + (i + 1) + '. ' + esc(s[0]) + '</td><td>' + esc(s[1]) + '</td><td>' + esc(s[2]) + '</td></tr>'; }).join('') + '</tbody></table>';
    h += '<h3>DUA y atención a la diversidad</h3><ul>' +
      '<li><b>Implicación:</b> el reto parte de una situación real del grupo y el producto tiene un público fuera del aula; se ofrecen roles a elegir.</li>' +
      '<li><b>Representación:</b> ' + esc(dua[0]) + '</li>' +
      '<li><b>Acción y expresión:</b> ' + esc(dua[1] || dua[0]) + '</li></ul>';
    h += '<h3>Recursos</h3><p>' + esc(rec) + '</p>';
    var ids = CR.map(function (k) { return k[0]; }), t1 = Math.max(1, Math.round(ids.length / 3));
    var tramos = [ids.slice(0, t1), ids.slice(t1, Math.max(t1 + 1, ids.length - t1)), ids.slice(Math.max(t1 + 1, ids.length - t1))];
    if (!tramos[1].length) tramos[1] = ids;
    var pref = { LCL: 'LCL', MAT: 'MAT', CM: 'CM', LE: 'LE', EA: 'EA', EF: 'EF', EVCE: 'EVCE' }[area()];
    h += '<h3>Evaluación</h3><table class="d-tabla"><thead><tr><th>Momento</th><th>Instrumento</th><th>Criterios</th></tr></thead><tbody>' +
      '<tr><td>Inicial (sesión 1)</td><td>' + esc(ev[0]) + '</td><td>' + tramos[0].map(function (x) { return pref + ' ' + x; }).join(', ') + '</td></tr>' +
      '<tr><td>Procesual (sesiones 2-5)</td><td>' + esc(ev[1]) + '</td><td>' + tramos[1].map(function (x) { return pref + ' ' + x; }).join(', ') + '</td></tr>' +
      '<tr><td>Final (sesión 6)</td><td>' + esc(ev[2]) + '</td><td>' + ids.map(function (x) { return pref + ' ' + x; }).join(', ') + '</td></tr>' +
      '</tbody></table>';
    h += '<h3>Rúbrica</h3><table class="d-tabla d-rub"><thead><tr><th>Criterio</th><th>En inicio</th><th>En desarrollo</th><th>Adquirido</th><th>Avanzado</th></tr></thead><tbody>' +
      CR.map(function (k) { var x = nucleo(k[2]); return '<tr><td><b>' + pref + ' ' + k[0] + '</b></td><td>Con ayuda constante, se inicia en ' + x + '.</td><td>Con alguna ayuda, logra en parte ' + x + '.</td><td>Logra de forma autónoma ' + x + '.</td><td>Logra con autonomía ' + x + ' y lo aplica o explica en situaciones nuevas.</td></tr>'; }).join('') +
      '</tbody></table><p class="d-peq">Rúbrica orientativa por grado de autonomía. Ajusta los indicadores al texto del criterio y a la normativa de evaluación de tu comunidad.</p>';
    h += '<p class="d-aviso">Documento generado con Situación de Aprendizaje Fácil (situaciondeaprendizaje.operadoradigital.es), herramienta independiente y no oficial. Los textos de competencias, criterios, saberes y descriptores son los del Real Decreto 157/2022; tu comunidad autónoma puede redactarlos o repartirlos de otra forma: revísalos con su decreto.</p>';
    $('#g-doc').innerHTML = h;
    $('#g-resultado').hidden = false;
    $('#g-resultado').scrollIntoView({ behavior: 'smooth', block: 'start' });
    var n = 0; try { n = (+localStorage.getItem('saf_gen') || 0) + 1; localStorage.setItem('saf_gen', n); } catch (x) {}
    $('#g-aviso-gratis').hidden = n < 3;
    gc('generar-' + area() + '-' + c + (r ? '' : '-propio'), 'Generar SdA');
  }

  function copiar() {
    var doc = $('#g-doc'), est = $('#g-estado');
    try {
      var html = doc.innerHTML, txt = doc.innerText;
      if (navigator.clipboard && window.ClipboardItem) {
        navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([txt], { type: 'text/plain' }) })]).then(function () { est.textContent = 'Copiada. Pégala en Word o Google Docs.'; }, fallback);
      } else fallback();
    } catch (x) { fallback(); }
    function fallback() {
      var rng = document.createRange(); rng.selectNodeContents(doc); var s = window.getSelection(); s.removeAllRanges(); s.addRange(rng);
      try { document.execCommand('copy'); est.textContent = 'Copiada. Pégala en Word o Google Docs.'; } catch (y) { est.textContent = 'Selecciona el documento y cópialo con Ctrl+C.'; }
      s.removeAllRanges();
    }
    gc('copiar', 'Copiar SdA');
  }
  function word() {
    var css = 'body{font-family:Arial,sans-serif;font-size:11pt}table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:4px;vertical-align:top;text-align:left}h2{font-size:15pt}h3{font-size:12pt;margin-top:14pt}';
    var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>' + css + '</style></head><body>' + $('#g-doc').innerHTML + '</body></html>';
    var blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'situacion-de-aprendizaje-' + curso() + '-primaria-' + area().toLowerCase() + '.doc';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    gc('descargar-word', 'Descargar Word');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var q = new URLSearchParams(location.search);
    if (q.get('curso') && CICLO[q.get('curso')]) $('#g-curso').value = q.get('curso');
    pintarAreas();
    if (q.get('area') && CUR[q.get('area')] && CUR[q.get('area')].c[ciclo()]) $('#g-area').value = q.get('area');
    pintarRetos();
    $('#g-curso').addEventListener('change', function () { pintarAreas(); pintarRetos(); });
    $('#g-area').addEventListener('change', pintarRetos);
    document.addEventListener('change', function (e) { if (e.target.name === 'crit' || e.target.name === 'sab') contar(); });
    $('#g-form').addEventListener('submit', generar);
    $('#g-copiar').addEventListener('click', copiar);
    $('#g-word').addEventListener('click', word);
    $('#g-pdf').addEventListener('click', function () { gc('pdf', 'Imprimir PDF'); window.print(); });
    document.querySelectorAll('a[data-comprar]').forEach(function (a) { a.addEventListener('click', function () { gc('clic-comprar', 'Clic Comprar (generador)'); }); });
  });
})();
