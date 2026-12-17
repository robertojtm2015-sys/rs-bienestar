# R,S Bienestar: estado del proyecto (pausado el 17 dic 2026)

Cliente: Centro de Bienestar Emocional y Salud Bucal R,S C.A., Carúpano, estado Sucre.

## Enlaces
- Web en vivo: https://robertojtm2015-sys.github.io/rs-bienestar/
- Demo de la puntuación: https://robertojtm2015-sys.github.io/rs-bienestar/?demo=1
- Rama `main`: lo que se publica en GitHub Pages.
- Rama `fuente` (esta): código fuente, script de Google, fotos, build y pruebas.

## Cómo publicar un cambio
1. Editar `src/index.html` (fuente). Ahí está `API` = URL del Apps Script y `PHONE` = WhatsApp (de muestra: 584140000000).
2. Ejecutar `src/build.py`. Genera la versión web (fuentes recortadas, manifest, service worker).
3. Copiar el resultado a la rama `main`, hacer commit y push. El CDN de GitHub tarda unos 10 minutos (usar `?v=N` para verlo).
4. Si cambian fotos o archivos fijos, subir la versión de caché en `sw.js` (hoy `rs-v5`).

## Registro de citas (Google Apps Script)
- Código: `src/registro-citas.gs`. Desplegado como app web, versión 2 (16 dic 2026).
- Hojas: Citas, Pacientes (historial automático por cédula o teléfono + nombre), Hoy, Mañana (con botón "Enviar recordatorio" por WhatsApp), Calificaciones (columna Visible).
- Menú "R,S" y disparadores instalables `alAbrir` y `alEditar`.

## Datos reales ya usados
- Dirección: Calle Independencia, Palacio Negro, piso 1, locales 4A y 5A. Teléfono: 0294-3312045.
- Horario: L–V 7:00–17:00; sábado 7:00–12:00 previa cita; domingo y feriados cerrado.
- Equipo: Dr. Simón Rodríguez (odontólogo, @odontosimon) y MSc. Rossanna Centeno (terapeuta cognitivo-conductual, @rossannacenteno).
- Importante: NO mencionar que son esposos ni mostrarlos juntos. Cada quien en su rubro.
- La foto de Simón con bata es una edición con IA que mandó Roberto: Simón debe aprobarla.

## Falta que mande el cliente
- Número real de WhatsApp.
- Precios reales.
- Usuario exacto de TikTok.
- Si cierran al mediodía.
- Otros miembros del equipo.
- Cifras reales (pacientes, años) y testimonios con permiso.

## Antes del lanzamiento
- Quitar la barra "Borrador / Versión de prueba".
- Borrar las filas de prueba "PRUEBA Claude (borrar)" en Citas y Pacientes, y el voto de prueba en Calificaciones.
- Pasar la hoja y el script a una cuenta de Google del centro (Roberto como editor) y compartirla con lo mínimo.
- Verificación en dos pasos en las cuentas de Google y GitHub.

## Seguridad: propuesto, aún NO hecho
1. Anti-spam: campo trampa invisible, máximo de citas por teléfono al día y límite por minuto.
2. Puntuación solo con un código de cita real (RS-…), para que nadie la infle ni la hunda.
3. Aviso de privacidad y casilla "acepto" (datos de salud; habeas data, artículo 28 de la Constitución).
4. Regla CSP en la página.
5. Copia de seguridad semanal de la hoja.

## Comercial (propuesto a Roberto)
- Web + agenda + registro: $700–900 pago único (recomendado $750 en 2–3 cuotas).
- Mantenimiento: $40–60/mes. Plan de crecimiento opcional: $250–400/mes.
- Pendiente si lo pide: propuesta formal en documento.
