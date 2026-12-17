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
 */
const HOJA = 'Citas';
const SS_ID = '14mwjZIqPceQzLTZr_RjHV8pqo0LiZEr2rZhgKL9Cwl8';
const libro_ = () => SpreadsheetApp.openById(SS_ID);
const ESTADOS = ['Pendiente', 'Confirmada', 'Asistió', 'Reprogramada', 'Cancelada', 'No vino'];
const COLS = ['Registrada', 'Código', 'Servicio', 'Fecha', 'Hora', 'Nombre', 'Teléfono', 'Cédula', 'Para quién', 'Motivo', 'Cotización', 'Estado', 'Notas del equipo'];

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
    hoja_().appendRow([new Date(), codigo, '[' + d.servicio + '] ' + limpio(d.servicioNombre), "'" + d.fecha, "'" + d.hora,
      limpio(d.nombre), limpio(d.telefono), limpio(d.cedula), limpio(d.paraQuien), limpio(d.motivo), limpio(d.cotizacion), 'Pendiente', '']);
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
