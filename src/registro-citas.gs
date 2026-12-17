/**
 * R,S · Registro de citas (Google Apps Script)
 * Guarda cada cita de la web en una hoja de Google Sheets y le dice a la web qué horas están ocupadas.
 *
 * Instalación (una sola vez):
 * 1. Crea una hoja de cálculo nueva en Google Sheets llamada "R,S · Citas".
 * 2. Menú Extensiones → Apps Script. Borra lo que haya y pega este archivo completo. Guarda.
 * 3. Arriba, elige la función "preparar" y pulsa Ejecutar. Acepta los permisos (es tu propia cuenta).
 * 4. Implementar → Nueva implementación → tipo "Aplicación web".
 *    Ejecutar como: Yo. Quién tiene acceso: Cualquier persona. Implementar.
 * 5. Copia la URL que termina en /exec y pégala en la web, en la línea: const API='...';
 *
 * Hojas que crea: Citas (cada cita, con su estado), Pacientes (historial de cada persona),
 * Hoy y Mañana (vistas automáticas con enlace de recordatorio por WhatsApp) y Calificaciones.
 */
const HOJA = 'Citas';
const SS_ID = '14mwjZIqPceQzLTZr_RjHV8pqo0LiZEr2rZhgKL9Cwl8';
const libro_ = () => SpreadsheetApp.openById(SS_ID);
const ESTADOS = ['Pendiente', 'Confirmada', 'Asistió', 'Reprogramada', 'Cancelada', 'No vino'];
const COLS = ['Registrada', 'Código', 'Servicio', 'Fecha', 'Hora', 'Nombre', 'Teléfono', 'Cédula', 'Para quién', 'Motivo', 'Cotización', 'Estado', 'Notas del equipo', 'N° paciente'];

function preparar() {
  const ss = libro_();
  ss.rename('R,S · Registro de citas');
  const old = ss.getSheetByName('Hoja 1') || ss.getSheetByName('Sheet1');
  const sh = ss.getSheetByName(HOJA) || ss.insertSheet(HOJA);
  sh.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold').setBackground('#1f3b3a').setFontColor('#ffffff');
  sh.setFrozenRows(1);
  const regla = SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS, true).build();
  sh.getRange(2, 12, 1000, 1).setDataValidation(regla);
  sh.setColumnWidths(1, COLS.length, 140);
  if (old && old.getName() !== HOJA) ss.deleteSheet(old);
  colores_(sh);
  hojaPac_();
  vistas_();
  hojaCal_();
  actualizarPacientes();
  activadores_();
}

function hoja_() {
  return libro_().getSheetByName(HOJA);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Horas ocupadas de un servicio en una fecha: ?fecha=2027-01-15&servicio=odo
function ocupadas_(fecha, servicio) {
  const datos = hoja_().getDataRange().getValues().slice(1);
  return datos
    .filter(r => String(r[3]) === fecha && String(r[2]).indexOf('[' + servicio + ']') === 0 && ['Cancelada', 'Reprogramada'].indexOf(r[11]) === -1)
    .map(r => String(r[4]));
}

function doGet(e) {
  const p = e.parameter || {};
  if (p.resumen) return json_(resumen_());
  if (!p.fecha || !p.servicio) return json_({ ok: false, error: 'faltan datos' });
  return json_({ ok: true, ocupadas: ocupadas_(p.fecha, p.servicio) });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.tipo === 'calificacion') return json_(calificar_(d));
    if (!d.nombre || !d.telefono || !d.fecha || !d.hora || !d.servicio) return json_({ ok: false, error: 'faltan datos' });
    if (ocupadas_(d.fecha, d.servicio).indexOf(d.hora) !== -1) return json_({ ok: false, error: 'ocupada' });
    const codigo = 'RS-' + d.fecha.slice(5).replace('-', '') + '-' + Math.floor(1000 + Math.random() * 9000);
    const limpio = v => String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, 300);
    const nPac = numeroPaciente_(limpio(d.nombre), limpio(d.telefono), limpio(d.cedula));
    hoja_().appendRow([new Date(), codigo, '[' + d.servicio + '] ' + limpio(d.servicioNombre), "'" + d.fecha, "'" + d.hora,
      limpio(d.nombre), limpio(d.telefono), limpio(d.cedula), limpio(d.paraQuien), limpio(d.motivo), limpio(d.cotizacion), 'Pendiente', '', nPac]);
    try { actualizarPacientes(); } catch (e) {}
    return json_({ ok: true, codigo: codigo });
  } catch (err) {
    return json_({ ok: false, error: 'error' });
  } finally {
    lock.releaseLock();
  }
}


// ===== Calificaciones (estrellas de la web) =====
const HOJA_CAL = 'Calificaciones';
function hojaCal_() {
  const ss = libro_();
  let h = ss.getSheetByName(HOJA_CAL);
  if (!h) { h = ss.insertSheet(HOJA_CAL); h.appendRow(['Fecha', 'Estrellas', 'Comentario', 'Visible']); h.setFrozenRows(1); h.getRange('A1:D1').setFontWeight('bold'); }
  return h;
}
function calificar_(d) {
  const n = Math.round(Number(d.estrellas));
  if (!(n >= 1 && n <= 5)) return { ok: false, error: 'estrellas' };
  hojaCal_().appendRow([new Date(), n, String(d.comentario || '').replace(/^[=+\-@]/, "'$&").slice(0, 300), 'Sí']);
  return Object.assign({ ok: true }, resumen_());
}
// Promedio de las filas marcadas "Sí" en Visible (el equipo puede poner "No" a una fila sospechosa).
function resumen_() {
  const v = hojaCal_().getDataRange().getValues().slice(1).filter(r => r[3] !== 'No' && r[1] >= 1 && r[1] <= 5);
  const count = v.length;
  const avg = count ? Math.round(v.reduce((s, r) => s + Number(r[1]), 0) / count * 10) / 10 : 0;
  return { ok: true, avg: avg, count: count };
}


// ===== Registro de pacientes =====
// Cada persona que agenda queda como paciente, con un número de historia (RS-P0001).
// Se reconoce por la cédula y, si no la dio, por el teléfono. Así el equipo ve el historial de cada uno.
const HOJA_PAC = 'Pacientes';
const COLS_PAC = ['N° paciente', 'Nombre', 'Cédula', 'Teléfono', 'WhatsApp', 'Primera cita', 'Última cita', 'Próxima cita', 'Citas', 'Asistió', 'No vino', 'Canceladas', 'Servicios', 'Notas del equipo'];
const soloDigitos_ = v => String(v || '').replace(/\D/g, '');
// Clave del paciente: la cédula; si no la dio, el teléfono + el primer nombre (en una familia comparten teléfono)
const nombre1_ = n => String(n || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/\s+/)[0] || '';
const clave_ = (tel, ced, nom) => soloDigitos_(ced) ? 'C' + soloDigitos_(ced) : 'T' + soloDigitos_(tel).slice(-10) + '|' + nombre1_(nom);
const waLink_ = tel => { let t = soloDigitos_(tel); if (t.indexOf('0') === 0) t = '58' + t.slice(1); else if (t.length === 10) t = '58' + t; return t ? 'https://wa.me/' + t : ''; };

function hojaPac_() {
  const ss = libro_();
  let h = ss.getSheetByName(HOJA_PAC);
  if (!h) {
    h = ss.insertSheet(HOJA_PAC);
    h.getRange(1, 1, 1, COLS_PAC.length).setValues([COLS_PAC]).setFontWeight('bold').setBackground('#0b3552').setFontColor('#ffffff');
    h.setFrozenRows(1); h.setColumnWidths(1, COLS_PAC.length, 130);
  }
  return h;
}

// Devuelve el N° de paciente existente o crea uno nuevo
function numeroPaciente_(nombre, tel, ced) {
  const h = hojaPac_();
  const filas = h.getDataRange().getValues().slice(1);
  const k = clave_(tel, ced, nombre);
  for (const r of filas) if (clave_(r[3], r[2], r[1]) === k || (soloDigitos_(r[2]) && soloDigitos_(r[2]) === soloDigitos_(ced))) return r[0];
  const n = 'RS-P' + String(filas.length + 1).padStart(4, '0');
  h.appendRow([n, nombre, ced, tel, '', '', '', '', 0, 0, 0, 0, '', '']);
  return n;
}

// Recalcula el historial de todos los pacientes a partir de la hoja Citas (conserva las notas del equipo)
function actualizarPacientes() {
  const h = hojaPac_();
  const citas = hoja_().getDataRange().getValues().slice(1);
  const pac = h.getDataRange().getValues().slice(1);
  const hoy = Utilities.formatDate(new Date(), 'America/Caracas', 'yyyy-MM-dd');
  const out = pac.map(r => {
    const mias = citas.filter(c => c[13] === r[0]);
    const fechas = mias.map(c => String(c[3])).sort();
    const pasadas = fechas.filter(f => f <= hoy), futuras = mias.filter(c => String(c[3]) > hoy && ['Cancelada', 'Reprogramada'].indexOf(c[11]) === -1).map(c => String(c[3]) + ' ' + c[4]).sort();
    const serv = [...new Set(mias.map(c => String(c[2]).replace(/^\[\w+\]\s*/, '')))].join(', ');
    const tel = r[3];
    return [r[0], r[1], r[2], tel, waLink_(tel), fechas[0] || '', pasadas[pasadas.length - 1] || '', futuras[0] || '',
      mias.length, mias.filter(c => c[11] === 'Asistió').length, mias.filter(c => c[11] === 'No vino').length, mias.filter(c => c[11] === 'Cancelada').length, serv, r[13] || ''];
  });
  if (out.length) h.getRange(2, 1, out.length, COLS_PAC.length).setValues(out);
}

// Colores por estado en la hoja Citas
function colores_(sh) {
  const rango = sh.getRange('A2:N1000');
  const color = (estado, fondo) => SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$L2="' + estado + '"').setBackground(fondo).setRanges([rango]).build();
  sh.setConditionalFormatRules([color('Confirmada', '#e3f2fb'), color('Asistió', '#e4f5ea'), color('No vino', '#fde7e7'), color('Cancelada', '#eeeeee'), color('Reprogramada', '#fff4dc')]);
}

// Vistas automáticas: citas de hoy y de mañana (con enlace para enviar el recordatorio por WhatsApp)
function vistas_() {
  const ss = libro_();
  const vista = (nombre, dias, titulo) => {
    const h = ss.getSheetByName(nombre) || ss.insertSheet(nombre);
    h.clear();
    h.getRange('A1').setValue(titulo).setFontWeight('bold').setFontSize(13);
    h.getRange('A2:H2').setValues([['Hora', 'Código', 'Servicio', 'Paciente', 'Teléfono', 'Estado', 'N° paciente', 'Recordatorio']]).setFontWeight('bold').setBackground('#0b3552').setFontColor('#ffffff');
    const f = 'TEXT(TODAY()+' + dias + ',"yyyy-mm-dd")';
    h.getRange('A3').setFormula('=IFERROR(SORT(FILTER({Citas!E2:E,Citas!B2:B,Citas!C2:C,Citas!F2:F,Citas!G2:G,Citas!L2:L,Citas!N2:N},Citas!D2:D=' + f + ',Citas!L2:L<>"Cancelada",Citas!L2:L<>"Reprogramada"),1,TRUE),"Sin citas")');
    h.getRange('H3').setFormula('=ARRAYFORMULA(IF(E3:E="","",HYPERLINK("https://wa.me/58"&REGEXREPLACE(REGEXREPLACE(E3:E&"","\\D",""),"^0",""),"Enviar recordatorio")))');
    h.setFrozenRows(2); h.setColumnWidths(1, 8, 140);
  };
  vista('Hoy', 0, 'Citas de hoy');
  vista('Mañana', 1, 'Citas de mañana: envía el recordatorio por WhatsApp');
}

// El proyecto no está dentro de la hoja, así que los avisos se instalan como activadores (una vez, en preparar)
function activadores_() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('alAbrir').forSpreadsheet(SS_ID).onOpen().create();
  ScriptApp.newTrigger('alEditar').forSpreadsheet(SS_ID).onEdit().create();
}
// Menú propio en la hoja: R,S → Actualizar pacientes
function alAbrir() {
  SpreadsheetApp.getUi().createMenu('R,S').addItem('Actualizar pacientes', 'actualizarPacientes').addItem('Rehacer vistas Hoy y Mañana', 'vistas_').addToUi();
}
// Cuando el equipo cambia el estado de una cita, el historial del paciente se actualiza solo
function alEditar(e) {
  try { if (e.range.getSheet().getName() === HOJA && e.range.getColumn() === 12) actualizarPacientes(); } catch (err) {}
}
