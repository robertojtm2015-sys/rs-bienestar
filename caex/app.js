/* CAEX Groups · Ankauf und Verkauf gebrauchter Technik in Leipzig */
const PHONE='';   // WhatsApp de CAEX Groups: código de país y número, solo dígitos (p. ej. 4915112345678)
const MAIL=['robertojtm2015','gmail.com'].join('@'); // correo que recibe ofertas y reservas
const $=id=>document.getElementById(id);

/* ilustraciones genéricas de equipos (sin marcas) */
const S='stroke="#111418" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
const DEV={
phone:`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="31" y="8" width="38" height="84" rx="9" fill="#fff" ${S}/><rect x="35.5" y="15" width="29" height="66" rx="4" fill="#DDE4FF"/><path d="M40 60l8-9 6 6 5-4 6 7" fill="none" stroke="#2747D6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="44" y="11" width="12" height="2.6" rx="1.3" fill="#111418"/><path d="M45 86h10" ${S}/></svg>`,
tablet:`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="17" y="12" width="66" height="78" rx="8" fill="#fff" ${S}/><rect x="22.5" y="18" width="55" height="62" rx="3.5" fill="#DDE4FF"/><path d="M30 64l12-13 9 9 8-6 11 10" fill="none" stroke="#2747D6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="85" r="2" fill="#111418"/></svg>`,
laptop:`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="19" y="20" width="62" height="44" rx="4" fill="#fff" ${S}/><rect x="24" y="25" width="52" height="34" rx="2" fill="#DDE4FF"/><path d="M31 51l9-9 7 6 7-5 11 9" fill="none" stroke="#2747D6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 70h82l-5 8H14z" fill="#fff" ${S}/><path d="M43 70h14" ${S}/></svg>`,
console:`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 34h40c9 0 14 6 16 16l4 18c1.5 7-6 11-11 6l-9-9H30l-9 9c-5 5-12.5 1-11-6l4-18c2-10 7-16 16-16z" fill="#fff" ${S}/><path d="M31 46v12M25 52h12" ${S}/><circle cx="66" cy="48" r="3.2" fill="#2747D6"/><circle cx="73" cy="55" r="3.2" fill="#111418"/><path d="M45 44h10" stroke="#C3C9D2" stroke-width="3" stroke-linecap="round"/></svg>`,
drone:`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M38 44L22 30M62 44l16-14M38 58L22 72M62 58l16 14" ${S}/><ellipse cx="22" cy="28" rx="14" ry="3.6" fill="#DDE4FF" ${S}/><ellipse cx="78" cy="28" rx="14" ry="3.6" fill="#DDE4FF" ${S}/><ellipse cx="22" cy="74" rx="14" ry="3.6" fill="#DDE4FF" ${S}/><ellipse cx="78" cy="74" rx="14" ry="3.6" fill="#DDE4FF" ${S}/><rect x="36" y="40" width="28" height="22" rx="8" fill="#fff" ${S}/><circle cx="50" cy="64" r="5" fill="#2747D6" ${S}/></svg>`,
camera:`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 34h16l6-8h24l6 8h16a4 4 0 0 1 4 4v36a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V38a4 4 0 0 1 4-4z" fill="#fff" ${S}/><circle cx="50" cy="56" r="16" fill="#DDE4FF" ${S}/><circle cx="50" cy="56" r="7" fill="#2747D6"/><rect x="72" y="40" width="8" height="5" rx="1.5" fill="#111418"/></svg>`,
watch:`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M38 24l3-14h18l3 14M38 76l3 14h18l3-14" fill="#DDE4FF" ${S}/><rect x="30" y="24" width="40" height="52" rx="12" fill="#fff" ${S}/><rect x="35" y="29" width="30" height="42" rx="8" fill="#111418"/><path d="M50 40v10l6 4" stroke="#9DB0FF" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M70 42h3v8h-3" ${S} fill="none"/></svg>`
};
const ICO={check:'<path d="M5 12.5l4.5 4.5L19 7"/>',pin:'<path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',cash:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};
const ico=(k,c='ico')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;

/* modelos y valores de reventa de referencia en EUR (estado «muy bueno»). Valores de ejemplo: se sustituyen por los datos de mercado de CAEX */
const CAT=['phone','tablet','laptop','console','drone','camera','watch'];
const BATT={phone:1,tablet:1,laptop:1,drone:1,watch:1};
const M={
phone:[['iPhone 15 Pro',[['128 GB',620],['256 GB',680],['512 GB',760]]],['iPhone 14',[['128 GB',390],['256 GB',440]]],['iPhone 13',[['128 GB',300],['256 GB',340]]],['Samsung Galaxy S24',[['128 GB',430],['256 GB',470]]],['Samsung Galaxy S23',[['128 GB',330],['256 GB',370]]],['Google Pixel 8',[['128 GB',300],['256 GB',340]]]],
tablet:[['iPad Air (M2)',[['128 GB',480],['256 GB',540]]],['iPad (10. Gen.)',[['64 GB',260],['256 GB',320]]],['Samsung Galaxy Tab S9',[['128 GB',420],['256 GB',470]]]],
laptop:[['MacBook Air M2',[['256 GB',650],['512 GB',760]]],['MacBook Air M1',[['256 GB',480],['512 GB',560]]],['MacBook Pro 14 M3',[['512 GB',1250],['1 TB',1400]]],['Lenovo ThinkPad X1 Carbon G10',[['512 GB',520]]],['Dell XPS 13 (2023)',[['512 GB',560]]]],
console:[['PlayStation 5 (Disc)',[['825 GB',330]]],['PlayStation 5 Digital',[['825 GB',280]]],['Xbox Series X',[['1 TB',300]]],['Nintendo Switch OLED',[['64 GB',220]]],['Nintendo Switch Lite',[['32 GB',110]]],['Steam Deck OLED',[['512 GB',400],['1 TB',460]]]],
drone:[['DJI Mini 4 Pro',[['Standard',560],['Fly More',680]]],['DJI Mini 3',[['Standard',330],['Fly More',410]]],['DJI Air 3',[['Standard',700],['Fly More',840]]]],
camera:[['Sony Alpha 7 III',[['Body',900],['Kit 28–70',1020]]],['Fujifilm X-T30 II',[['Body',600],['Kit 15–45',680]]],['GoPro HERO12 Black',[['Standard',220]]]],
watch:[['Apple Watch Series 9',[['41 mm',220],['45 mm',250]]],['Samsung Galaxy Watch6',[['40 mm',140],['44 mm',160]]],['Garmin Fenix 7',[['47 mm',330]]]]
};
/* factores de estado */
const F={fn:[1,.6,.25],disp:[1,.93,.8,.55],body:[1,.95,.85],bat:[1,.94,.85],acc:[1.03,1,.97]};
const SHARE=.72;  // parte del valor de reventa que pagamos al comprar
const QS=[1,.9,.75,.55]; // estados del cotizador rápido

/* tienda de ejemplo: [cat, modelo, variante, nota a/b/c, precio, precio nuevo de referencia, batería] */
const SHOP=[
['phone','iPhone 14','128 GB','a',489,799,94],['phone','Samsung Galaxy S23','256 GB','b',419,899,90],['phone','iPhone 13','128 GB','c',329,629,86],
['tablet','iPad Air (M2)','128 GB','a',599,699,98],['laptop','MacBook Air M1','256 GB','b',579,1129,89],['laptop','Lenovo ThinkPad X1 Carbon G10','512 GB','b',649,1899,91],
['console','PlayStation 5 (Disc)','825 GB','a',399,549,null],['console','Nintendo Switch OLED','64 GB','b',259,349,null],['console','Steam Deck OLED','512 GB','a',489,569,100],
['drone','DJI Mini 3','Fly More','b',449,689,92],['camera','Fujifilm X-T30 II','Body','b',699,899,null],['watch','Apple Watch Series 9','45 mm','a',289,469,97]];

const T={
de:{note:'Vorschau: Beispielangebote und Richtpreise. Der Shop startet in Kürze.',t1:'Start',t2:'Verkaufen',t3:'Kaufen',t4:'Kontakt',
hK:'Ankauf und Verkauf in Leipzig',hT:'Gebrauchte Technik. Geprüft. Fair bewertet.',hL:'Verkaufe dein Handy, deinen Laptop oder deine Konsole zum fairen Preis, oder kaufe geprüfte Geräte mit Prüfprotokoll. Persönlich in Leipzig.',hB1:'Gerät bewerten',hB2:'Geprüfte Geräte ansehen',
trust:[['pin','Übergabe in Leipzig'],['cash','Bar oder Überweisung'],['shield','Daten zertifiziert gelöscht']],
cat:{phone:'Handy',tablet:'Tablet',laptop:'Laptop',console:'Konsole',drone:'Drohne',camera:'Kamera',watch:'Uhr'},
qT:'Was ist dein Gerät wert?',qS:'Schnellschätzung in 10 Sekunden',lModel:'Modell',lState:'Zustand',qUp:'Bis zu',qGo:'Genau bewerten',
qStates:['Wie neu','Leichte Gebrauchsspuren','Deutliche Gebrauchsspuren','Defekt'],
sK:'So verkaufst du',sT:'Vier Schritte. Kein Inserat, keine Verhandlung.',
steps:[['Online bewerten','Modell und Zustand angeben, Preis sofort sehen.'],['Fotos senden','Wir prüfen sie und bestätigen dein Angebot, meist am selben Tag.'],['Übergeben','Persönlich in Leipzig oder kostenlos versichert per Post.'],['Geld erhalten','Bar bei Übergabe oder per Überweisung nach der Prüfung.']],
pAT:'Verkaufen',pAD:'Sofort-Bewertung online, wir prüfen deine Fotos und bestätigen das Angebot. Geld bar bei Übergabe oder per Überweisung.',pBT:'Kaufen',pBD:'Jedes Gerät wird gereinigt, Daten zertifiziert gelöscht und in über 30 Punkten getestet. Mit Zustandsnote und Prüfprotokoll.',
fT:'Häufige Fragen',faq:[['Wie berechnet ihr den Preis?','Wir vergleichen laufend die Verkaufspreise gebrauchter Geräte am Markt. Daraus und aus dem Zustand ergibt sich dein Angebot. Nach der Prüfung deiner Fotos wird es verbindlich.'],['Was passiert mit meinen Daten?','Wir löschen alle Daten mit zertifizierter Software, bevor ein Gerät weiterverkauft wird. Bitte melde dich vorher von iCloud, Google oder Samsung ab.'],['Kauft ihr auch defekte Geräte?','Ja. Defekte Geräte bewerten wir nach Ersatzteilwert. Wähle im Formular einfach den passenden Zustand.'],['Welche Garantie habe ich beim Kauf?','Du erhältst die gesetzliche Gewährleistung. Jedes Gerät hat ein Prüfprotokoll mit Zustandsnote.']],
wK:'Ankauf',wT:'Bewerte dein Gerät',
w1:'Welches Gerät möchtest du verkaufen?',w1s:'Wähle Kategorie, Modell und Variante.',lVar:'Variante',
w2:'Wie ist der Zustand?',fn:['Funktioniert alles?','Ja, alles funktioniert','Kleiner Defekt','Lässt sich nicht einschalten'],disp:['Display / Bildschirm','Wie neu','Leichte Kratzer','Deutliche Kratzer','Gesprungen'],body:['Gehäuse','Wie neu','Gebrauchsspuren','Dellen oder Brüche'],
w3:'Noch drei Details',bat:['Akkukapazität','90 % oder mehr','80 bis 89 %','Unter 80 %'],acc:['Zubehör','Originalverpackung und Ladegerät','Nur Ladegerät','Ohne Zubehör'],lock:['Konto abgemeldet?','iCloud, Google oder Samsung-Konto ist entfernt','Ja, abgemeldet','Noch nicht'],lockW:'Wir können nur Geräte ohne aktives Konto ankaufen. Melde dich vorher ab, dann ist dein Angebot gültig.',
w4:'Angebot sichern',w4s:'Schick uns 2 bis 4 Fotos: Vorderseite, Rückseite und Display eingeschaltet. Wir bestätigen dein Angebot meist am selben Tag.',ph:'Fotos auswählen',phs:'Die Fotos schickst du im nächsten Schritt mit.',lName:'Name',lCont:'WhatsApp oder E-Mail',lHand:'Übergabe',hand:['Persönlich in Leipzig','Versicherter Versand (kostenlos)'],lPay:'Auszahlung',pay:['Bar bei Übergabe','Überweisung'],
back:'Zurück',next:'Weiter',send:'Angebot anfragen',eReq:'Bitte gib Name und Kontakt an.',sentW:'WhatsApp wurde mit deinem Angebot geöffnet. Hänge die Fotos an und sende die Nachricht.',sentM:'Dein E-Mail-Programm wurde mit deinem Angebot geöffnet. Hänge die Fotos an und sende die E-Mail.',
tk:'Unser Angebot',tkNo:'Wähle ein Gerät',tkFine:'Richtwert. Verbindlich nach Prüfung der Fotos und des Geräts. 7 Tage gültig.',tkL:[['Basis (sehr gut)','base'],['Zustand','cond'],['Auszahlung','pay']],tkC:'Code',
kK:'Geprüfte Geräte',kT:'Mit Zustandsnote und Prüfprotokoll',sortL:'Sortieren',sorts:['Empfohlen','Preis aufsteigend','Preis absteigend'],all:'Alle',grade:{a:'Wie neu',b:'Sehr gut',c:'Gut'},sample:'Beispiel',newp:'Neupreis',bat2:'Akku',
proto:['Display und Touch','Akku gemessen','Kameras','Lautsprecher und Mikrofon','Tasten und Anschlüsse','WLAN, Bluetooth, Mobilfunk','Daten zertifiziert gelöscht','Gereinigt und desinfiziert'],res:'Reservieren',resMsg:'Hallo CAEX Groups, ich möchte reservieren: ',close:'Schließen',prot:'Prüfprotokoll',
cK:'Kontakt',cT:'Persönlich in Leipzig',cD:'Übergabe nach Termin in Leipzig. Versand innerhalb Deutschlands versichert und kostenlos.',ctB:'Nachricht schreiben',rows:[['Ort','Leipzig'],['Übergabe','nach Termin'],['Antwort','meist am selben Tag']],mailL:'E-Mail',imp:'Impressum und Datenschutz',
legal:`<h2 class="dp" style="font-size:26px">Impressum</h2><p>Angaben gemäß § 5 DDG</p><p>CAEX Groups<br><span class="todo">Inhaber/in, Straße und Hausnummer</span><br><span class="todo">PLZ</span> Leipzig</p><p>E-Mail: {MAIL}</p><h3>Datenschutz</h3><p>Diese Website setzt keine Cookies und nutzt keine Analyse- oder Tracking-Dienste. Schriften werden von unserem eigenen Server geladen. Daten, die du uns per WhatsApp oder E-Mail sendest, nutzen wir nur zur Bearbeitung deiner Anfrage.</p><h3>Hinweis</h3><p>Die angezeigten Geräte und Preise sind Beispiele. Ankaufspreise sind unverbindliche Richtwerte bis zur Prüfung.</p>`,
byG:'CAEX ist ein Angebot von CAEX Groups',mHello:'Hallo CAEX Groups, ich möchte ein Gerät verkaufen.',mSub:'Ankauf-Anfrage',rSub:'Reservierung'},
es:{note:'Vista previa: ofertas de ejemplo y precios orientativos. La tienda abre pronto.',t1:'Inicio',t2:'Vender',t3:'Comprar',t4:'Contacto',
hK:'Compra y venta en Leipzig',hT:'Tecnología usada. Revisada. Bien valorada.',hL:'Vende tu celular, tu laptop o tu consola a un precio justo, o compra equipos revisados con informe de prueba. En persona en Leipzig.',hB1:'Valorar mi equipo',hB2:'Ver equipos revisados',
trust:[['pin','Entrega en Leipzig'],['cash','Efectivo o transferencia'],['shield','Datos borrados con certificado']],
cat:{phone:'Celular',tablet:'Tablet',laptop:'Laptop',console:'Consola',drone:'Dron',camera:'Cámara',watch:'Reloj'},
qT:'¿Cuánto vale tu equipo?',qS:'Estimación rápida en 10 segundos',lModel:'Modelo',lState:'Estado',qUp:'Hasta',qGo:'Valorar en detalle',
qStates:['Como nuevo','Pequeñas marcas de uso','Marcas de uso visibles','Dañado'],
sK:'Cómo vender',sT:'Cuatro pasos. Sin anuncios ni regateos.',
steps:[['Valora en línea','Indica modelo y estado y ve el precio al instante.'],['Envía fotos','Las revisamos y confirmamos tu oferta, casi siempre el mismo día.'],['Entrega','En persona en Leipzig o por envío asegurado gratis.'],['Cobra','En efectivo al entregar o por transferencia tras la revisión.']],
pAT:'Vender',pAD:'Valoración al instante en línea; revisamos tus fotos y confirmamos la oferta. Cobras en efectivo al entregar o por transferencia.',pBT:'Comprar',pBD:'Cada equipo se limpia, se borran sus datos con certificado y se prueba en más de 30 puntos. Con nota de estado e informe de prueba.',
fT:'Preguntas frecuentes',faq:[['¿Cómo calculan el precio?','Comparamos a diario los precios de venta de equipos usados en el mercado. Con eso y el estado sale tu oferta, que es firme tras revisar tus fotos.'],['¿Qué pasa con mis datos?','Borramos todos los datos con software certificado antes de revender el equipo. Cierra antes tu sesión de iCloud, Google o Samsung.'],['¿Compran equipos dañados?','Sí. Los valoramos según el valor de sus piezas. Elige en el formulario el estado que corresponda.'],['¿Qué garantía tengo al comprar?','Tienes la garantía legal. Cada equipo trae un informe de prueba con su nota de estado.']],
wK:'Compra de equipos',wT:'Valora tu equipo',
w1:'¿Qué equipo quieres vender?',w1s:'Elige categoría, modelo y variante.',lVar:'Variante',
w2:'¿En qué estado está?',fn:['¿Funciona todo?','Sí, todo funciona','Falla algo pequeño','No enciende'],disp:['Pantalla','Como nueva','Rayones leves','Rayones visibles','Rota'],body:['Carcasa','Como nueva','Marcas de uso','Golpes o roturas'],
w3:'Tres detalles más',bat:['Capacidad de batería','90 % o más','80 a 89 %','Menos de 80 %'],acc:['Accesorios','Caja original y cargador','Solo cargador','Sin accesorios'],lock:['¿Cuenta cerrada?','Sin cuenta de iCloud, Google o Samsung','Sí, cerrada','Todavía no'],lockW:'Solo podemos comprar equipos sin cuenta activa. Ciérrala antes y tu oferta será válida.',
w4:'Asegura tu oferta',w4s:'Envíanos de 2 a 4 fotos: frente, parte trasera y pantalla encendida. Confirmamos tu oferta casi siempre el mismo día.',ph:'Elegir fotos',phs:'Las fotos las adjuntas en el siguiente paso.',lName:'Nombre',lCont:'WhatsApp o correo',lHand:'Entrega',hand:['En persona en Leipzig','Envío asegurado (gratis)'],lPay:'Pago',pay:['Efectivo al entregar','Transferencia'],
back:'Atrás',next:'Siguiente',send:'Pedir la oferta',eReq:'Escribe tu nombre y un contacto.',sentW:'Se abrió WhatsApp con tu oferta. Adjunta las fotos y envía el mensaje.',sentM:'Se abrió tu correo con tu oferta. Adjunta las fotos y envíalo.',
tk:'Nuestra oferta',tkNo:'Elige un equipo',tkFine:'Valor orientativo. Firme tras revisar las fotos y el equipo. Válida 7 días.',tkL:[['Base (muy bueno)','base'],['Estado','cond'],['Pago','pay']],tkC:'Código',
kK:'Equipos revisados',kT:'Con nota de estado e informe de prueba',sortL:'Ordenar',sorts:['Recomendados','Precio menor','Precio mayor'],all:'Todos',grade:{a:'Como nuevo',b:'Muy bueno',c:'Bueno'},sample:'Ejemplo',newp:'Precio nuevo',bat2:'Batería',
proto:['Pantalla y táctil','Batería medida','Cámaras','Altavoz y micrófono','Botones y puertos','WiFi, Bluetooth, red móvil','Datos borrados con certificado','Limpiado y desinfectado'],res:'Reservar',resMsg:'Hola CAEX Groups, quiero reservar: ',close:'Cerrar',prot:'Informe de prueba',
cK:'Contacto',cT:'En persona en Leipzig',cD:'Entrega con cita en Leipzig. Envíos dentro de Alemania asegurados y gratis.',ctB:'Escribir mensaje',rows:[['Lugar','Leipzig'],['Entrega','con cita'],['Respuesta','casi siempre el mismo día']],mailL:'Correo',imp:'Aviso legal y privacidad',
legal:`<h2 class="dp" style="font-size:26px">Aviso legal (Impressum)</h2><p>Datos según el § 5 DDG (ley alemana)</p><p>CAEX Groups<br><span class="todo">Titular, calle y número</span><br><span class="todo">Código postal</span> Leipzig</p><p>Correo: {MAIL}</p><h3>Privacidad</h3><p>Este sitio no usa cookies ni servicios de análisis o seguimiento. Las fuentes se cargan desde nuestro propio servidor. Los datos que nos envías por WhatsApp o correo solo se usan para atender tu solicitud.</p><h3>Nota</h3><p>Los equipos y precios mostrados son de ejemplo. Los precios de compra son orientativos hasta la revisión.</p>`,
byG:'CAEX es una marca de CAEX Groups',mHello:'Hola CAEX Groups, quiero vender un equipo.',mSub:'Solicitud de compra',rSub:'Reserva'},
en:{note:'Preview: sample listings and reference prices. The shop opens soon.',t1:'Home',t2:'Sell',t3:'Buy',t4:'Contact',
hK:'Buy and sell in Leipzig',hT:'Used tech. Tested. Fairly valued.',hL:'Sell your phone, laptop or console at a fair price, or buy tested devices with an inspection report. In person in Leipzig.',hB1:'Value my device',hB2:'See tested devices',
trust:[['pin','Handover in Leipzig'],['cash','Cash or bank transfer'],['shield','Certified data wipe']],
cat:{phone:'Phone',tablet:'Tablet',laptop:'Laptop',console:'Console',drone:'Drone',camera:'Camera',watch:'Watch'},
qT:'What is your device worth?',qS:'Quick estimate in 10 seconds',lModel:'Model',lState:'Condition',qUp:'Up to',qGo:'Get exact value',
qStates:['Like new','Light signs of use','Visible signs of use','Broken'],
sK:'How selling works',sT:'Four steps. No listings, no haggling.',
steps:[['Value online','Enter model and condition and see the price instantly.'],['Send photos','We check them and confirm your offer, usually the same day.'],['Hand over','In person in Leipzig or by free insured shipping.'],['Get paid','Cash at handover or bank transfer after inspection.']],
pAT:'Sell',pAD:'Instant online valuation; we check your photos and confirm the offer. Paid in cash at handover or by bank transfer.',pBT:'Buy',pBD:'Every device is cleaned, wiped with certified software and tested on more than 30 points. With a condition grade and inspection report.',
fT:'FAQ',faq:[['How do you calculate the price?','We track resale prices of used devices on the market every day. Together with the condition, that gives your offer, which becomes binding after we check your photos.'],['What happens to my data?','We wipe all data with certified software before reselling. Please sign out of iCloud, Google or Samsung first.'],['Do you buy broken devices?','Yes. We value them by their parts. Just pick the matching condition in the form.'],['What warranty do I get when buying?','You get the statutory warranty. Every device comes with an inspection report and condition grade.']],
wK:'We buy',wT:'Value your device',
w1:'Which device do you want to sell?',w1s:'Choose category, model and variant.',lVar:'Variant',
w2:'What condition is it in?',fn:['Does everything work?','Yes, everything works','Minor fault','Does not turn on'],disp:['Display','Like new','Light scratches','Visible scratches','Cracked'],body:['Housing','Like new','Signs of use','Dents or cracks'],
w3:'Three more details',bat:['Battery capacity','90 % or more','80 to 89 %','Below 80 %'],acc:['Accessories','Original box and charger','Charger only','No accessories'],lock:['Account removed?','No iCloud, Google or Samsung account','Yes, removed','Not yet'],lockW:'We can only buy devices without an active account. Remove it first and your offer is valid.',
w4:'Secure your offer',w4s:'Send us 2 to 4 photos: front, back and display switched on. We usually confirm your offer the same day.',ph:'Choose photos',phs:'You attach the photos in the next step.',lName:'Name',lCont:'WhatsApp or email',lHand:'Handover',hand:['In person in Leipzig','Insured shipping (free)'],lPay:'Payout',pay:['Cash at handover','Bank transfer'],
back:'Back',next:'Next',send:'Request offer',eReq:'Please enter your name and a contact.',sentW:'WhatsApp opened with your offer. Attach the photos and send the message.',sentM:'Your email app opened with your offer. Attach the photos and send it.',
tk:'Our offer',tkNo:'Choose a device',tkFine:'Reference value. Binding after we inspect the photos and the device. Valid for 7 days.',tkL:[['Base (very good)','base'],['Condition','cond'],['Payout','pay']],tkC:'Code',
kK:'Tested devices',kT:'With condition grade and inspection report',sortL:'Sort',sorts:['Recommended','Price: low to high','Price: high to low'],all:'All',grade:{a:'Like new',b:'Very good',c:'Good'},sample:'Sample',newp:'New price',bat2:'Battery',
proto:['Display and touch','Battery measured','Cameras','Speaker and microphone','Buttons and ports','Wi-Fi, Bluetooth, cellular','Certified data wipe','Cleaned and disinfected'],res:'Reserve',resMsg:'Hello CAEX Groups, I would like to reserve: ',close:'Close',prot:'Inspection report',
cK:'Contact',cT:'In person in Leipzig',cD:'Handover by appointment in Leipzig. Shipping within Germany is insured and free.',ctB:'Send a message',rows:[['Location','Leipzig'],['Handover','by appointment'],['Reply','usually the same day']],mailL:'Email',imp:'Legal notice and privacy',
legal:`<h2 class="dp" style="font-size:26px">Legal notice (Impressum)</h2><p>Information pursuant to § 5 DDG (German law)</p><p>CAEX Groups<br><span class="todo">Owner, street and number</span><br><span class="todo">Postcode</span> Leipzig</p><p>Email: {MAIL}</p><h3>Privacy</h3><p>This website sets no cookies and uses no analytics or tracking. Fonts load from our own server. Data you send us via WhatsApp or email is only used to handle your request.</p><h3>Note</h3><p>The devices and prices shown are samples. Purchase prices are non-binding until inspection.</p>`,
byG:'CAEX is a CAEX Groups brand',mHello:'Hello CAEX Groups, I would like to sell a device.',mSub:'Selling request',rSub:'Reservation'}};

let L='de';try{const s=localStorage.getItem('cxLang');if(['de','es','en'].includes(s))L=s;else{const n=navigator.language||'';if(n.startsWith('es'))L='es';else if(n.startsWith('en'))L='en';}}catch(e){}
const t=k=>T[L][k];
const LOC=()=>({de:'de-DE',es:'es-ES',en:'en-GB'}[L]);
const eur=n=>new Intl.NumberFormat(LOC(),{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
const r5=n=>Math.max(5,Math.round(n/5)*5);
const link=(msg,subj)=>PHONE?'https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg):'mailto:'+MAIL+'?subject='+encodeURIComponent('CAEX Groups · '+(subj||''))+'&body='+encodeURIComponent(msg);

/* estado del cotizador */
const W={step:0,cat:'phone',m:0,v:0,fn:0,disp:0,body:0,bat:0,acc:1,lock:0,hand:0,pay:0,code:'CX-'+Math.random().toString(36).slice(2,6).toUpperCase()};
const Q={cat:'phone',m:0,s:0};
let shopCat='all',sortMode=0;

function offer(){
  const base=M[W.cat][W.m][1][W.v][1];
  let f=F.fn[W.fn]*F.disp[W.disp]*F.body[W.body]*F.acc[W.acc];if(BATT[W.cat])f*=F.bat[W.bat];
  if(W.fn===2)f=Math.min(f,.3);
  const o=base*f*SHARE;return {base,f,lo:r5(o*.93),hi:r5(o*1.04)};
}
function quickPrice(){const b=M[Q.cat][Q.m][1][0][1];return r5(b*SHARE*1.04*QS[Q.s]);}

function render(){
  document.documentElement.lang=L;
  document.querySelectorAll('[data-i]').forEach(e=>{const v=t(e.dataset.i);if(typeof v==='string')e.textContent=v;});
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===L));
  $('trust').innerHTML=t('trust').map(([i,s])=>`<span>${ico(i)}${s}</span>`).join('');
  $('steps').innerHTML=t('steps').map(([b,s])=>`<div class="step"><b>${b}</b><span>${s}</span></div>`).join('');
  $('faq').innerHTML=t('faq').map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
  renderQuick();renderWiz();renderShop();
  $('rows').innerHTML=t('rows').map(([a,b])=>`<div><span>${a}</span><span>${b}</span></div>`).join('')+`<div><span>${t('mailL')}</span><a href="mailto:${MAIL}">${MAIL}</a></div>`+(PHONE?`<div><span>WhatsApp</span><a href="${link(t('mHello'))}">+${PHONE}</a></div>`:'');
  $('ctBtn').href=link(t('mHello'),t('mSub'));
  $('legal').innerHTML=t('legal').replace('{MAIL}',`<a href="mailto:${MAIL}">${MAIL}</a>`);
}
function renderQuick(){
  $('qcats').innerHTML=['phone','laptop','console','drone'].map(c=>`<button type="button" data-qc="${c}" aria-pressed="${c===Q.cat}">${DEV[c]}${t('cat')[c]}</button>`).join('');
  $('qModel').innerHTML=M[Q.cat].map((m,i)=>`<option value="${i}"${i===Q.m?' selected':''}>${m[0]}</option>`).join('');
  $('qState').innerHTML=t('qStates').map((s,i)=>`<option value="${i}"${i===Q.s?' selected':''}>${s}</option>`).join('');
  $('qPrice').textContent=eur(quickPrice());
}
const radio=(name,labels,val,cls='')=>`<div class="opts ${cls}" role="radiogroup">${labels.map((l,i)=>`<label class="opt"><input type="radio" name="${name}" value="${i}"${i===val?' checked':''}><span><strong>${l}</strong></span></label>`).join('')}</div>`;
const q=(key,cls)=>{const a=t(key);return `<div class="q"><b>${a[0]}</b>${radio(key,a.slice(1),W[key],cls)}</div>`;};
function renderWiz(){
  const s=W.step;let h='';
  document.querySelectorAll('#prog i').forEach((e,i)=>e.classList.toggle('on',i<=s));
  if(s===0){
    h=`<div class="q"><b>${t('w1')}</b><span>${t('w1s')}</span><div class="opts c4" role="radiogroup">${CAT.map(c=>`<label class="opt ic"><input type="radio" name="cat" value="${c}"${c===W.cat?' checked':''}>${DEV[c]}<strong>${t('cat')[c]}</strong></label>`).join('')}</div></div>
    <div class="fgrid"><label class="fld"><span>${t('lModel')}</span><select name="m">${M[W.cat].map((m,i)=>`<option value="${i}"${i===W.m?' selected':''}>${m[0]}</option>`).join('')}</select></label>
    <label class="fld"><span>${t('lVar')}</span><select name="v">${M[W.cat][W.m][1].map((v,i)=>`<option value="${i}"${i===W.v?' selected':''}>${v[0]}</option>`).join('')}</select></label></div>`;
  }else if(s===1){h=`<div class="q"><b style="font-size:20px">${t('w2')}</b></div>`+q('fn','c2')+q('disp','c2')+q('body','c2');}
  else if(s===2){h=`<div class="q"><b style="font-size:20px">${t('w3')}</b></div>`+(BATT[W.cat]?q('bat'):'')+q('acc');const lk=t('lock');h+=`<div class="q"><b>${lk[0]}</b><span>${lk[1]}</span>${radio('lock',lk.slice(2),W.lock,'c2')}</div>`+(W.lock===1?`<p class="warn">${t('lockW')}</p>`:'');}
  else{h=`<div class="q"><b style="font-size:20px">${t('w4')}</b><span>${t('w4s')}</span>
    <label class="drop">${ico('check')}<b>${t('ph')}</b><small>${t('phs')}</small><input type="file" id="photos" accept="image/*" multiple></label><div class="photos" id="pp"></div></div>
    <div class="fgrid"><label class="fld"><span>${t('lName')}</span><input type="text" id="fName" autocomplete="name"></label><label class="fld"><span>${t('lCont')}</span><input type="text" id="fCont" autocomplete="email"></label></div>
    <div class="q" style="margin-top:18px"><b>${t('lHand')}</b>${radio('hand',t('hand'),W.hand,'c2')}</div><div class="q"><b>${t('lPay')}</b>${radio('pay',t('pay'),W.pay,'c2')}</div><p class="err" id="wErr" hidden></p><p class="ok" id="wOk" hidden></p>`;}
  h+=`<div class="nav2">${s?`<button type="button" class="btn o" data-w="-1">${t('back')}</button>`:'<span></span>'}${s<3?`<button type="button" class="btn" data-w="1"${s===2&&W.lock===1?' disabled':''}>${t('next')}</button>`:`<button type="button" class="btn" id="wSend">${t('send')}</button>`}</div>`;
  $('wiz').innerHTML=h;renderTicket();
}
function renderTicket(){
  const o=offer(),m=M[W.cat][W.m];
  $('ticket').innerHTML=`<span class="code">${t('tkC')} ${W.code}</span><div class="dev">${DEV[W.cat].replace('<svg','<svg style="color:#9DB0FF"')}<div><b>${m[0]}</b><span>${m[1][W.v][0]} · ${t('cat')[W.cat]}</span></div></div>
  <div class="pr"><small>${t('tk')}</small><b class="num">${eur(o.lo)} – ${eur(o.hi)}</b></div>
  <ul><li>${t('tkL')[0][0]}<em class="num">${eur(o.base)}</em></li><li>${t('tkL')[1][0]}<em class="num">${Math.round(o.f*100)}\u00a0%</em></li><li>${t('tkL')[2][0]}<em>${t('pay')[W.pay]}</em></li></ul>
  <p class="fine">${t('tkFine')}</p>`;
}
function sortShop(a){const s=[...a];if(sortMode===1)s.sort((x,y)=>x[4]-y[4]);if(sortMode===2)s.sort((x,y)=>y[4]-x[4]);return s;}
function renderShop(){
  $('chips').innerHTML=['all',...CAT].map(c=>`<button type="button" data-sc="${c}" aria-pressed="${c===shopCat}">${c==='all'?t('all'):t('cat')[c]}</button>`).join('');
  $('sort').innerHTML=t('sorts').map((s,i)=>`<option value="${i}"${i===sortMode?' selected':''}>${s}</option>`).join('');
  const list=sortShop(SHOP.map((p,i)=>[...p,i]).filter(p=>shopCat==='all'||p[0]===shopCat));
  $('grid').innerHTML=list.map(p=>`<button type="button" class="prod" data-p="${p[7]}"><div class="pv">${DEV[p[0]]}<span class="gr ${p[3]}">${t('grade')[p[3]]}</span><span class="smp">${t('sample')}</span></div><div class="pb"><b>${p[1]}</b><span>${p[2]}${p[6]?` · ${t('bat2')} ${p[6]}\u00a0%`:''}</span><div class="pp"><strong class="num">${eur(p[4])}</strong><s class="num">${eur(p[5])}</s></div></div></button>`).join('');
}
function openProd(i){
  const p=SHOP[i];
  $('dlgB').innerHTML=`<button type="button" class="x" id="dX" aria-label="${t('close')}">${ico('x')}</button><div class="pv">${DEV[p[0]]}<span class="gr ${p[3]}">${t('grade')[p[3]]}</span></div>
  <h2 id="dT">${p[1]}</h2><dl class="kv"><dt>${t('lVar')}</dt><dd>${p[2]}</dd>${p[6]?`<dt>${t('bat2')}</dt><dd>${p[6]}\u00a0%</dd>`:''}<dt>${t('newp')}</dt><dd class="num"><s>${eur(p[5])}</s></dd></dl>
  <p style="font-weight:600;margin-top:16px">${t('prot')}</p><ul class="proto">${t('proto').map(x=>`<li>${x}</li>`).join('')}</ul>
  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px"><b class="dp num" style="font-size:32px">${eur(p[4])}</b><a class="btn" href="${link(t('resMsg')+p[1]+' '+p[2]+' ('+eur(p[4])+')',t('rSub'))}" target="_blank" rel="noopener">${t('res')}</a></div>
  <p style="color:var(--ink3);font-size:13px;margin-top:10px">${t('sample')}: ${t('note')}</p>`;
  $('dlg').showModal();
}

const VIEWS=['start','verkaufen','kaufen','kontakt'];
function go(v,push=true){
  if(!VIEWS.includes(v))v='start';
  VIEWS.forEach(x=>$('v-'+x).classList.toggle('on',x===v));
  document.querySelectorAll('.nav [data-go],.tabbar [data-go]').forEach(b=>{if(b.dataset.go===v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  if(push&&location.hash!=='#'+v)history.pushState(null,'','#'+v);
  window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click',e=>{
  const qc=e.target.closest('[data-qc]');if(qc){Q.cat=qc.dataset.qc;Q.m=0;renderQuick();return;}
  if(e.target.closest('#wSend')){sendOffer();return;}
  if(e.target.closest('#qGo')){W.cat=Q.cat;W.m=Q.m;W.v=0;W.step=0;W.fn=Q.s===3?1:0;W.disp=[0,1,2,3][Q.s];W.body=[0,1,1,2][Q.s];renderWiz();go('verkaufen');return;}
  const w=e.target.closest('[data-w]');if(w){W.step=Math.max(0,Math.min(3,W.step+ +w.dataset.w));renderWiz();$('wiz').scrollIntoView({behavior:'smooth',block:'start'});return;}
  const sc=e.target.closest('[data-sc]');if(sc){shopCat=sc.dataset.sc;renderShop();return;}
  const p=e.target.closest('[data-p]');if(p){openProd(+p.dataset.p);return;}
  if(e.target.closest('#dX')||e.target===$('dlg')){$('dlg').close();return;}
  const g=e.target.closest('[data-go]');if(g){e.preventDefault();go(g.dataset.go);return;}
  const l=e.target.closest('[data-lang]');if(l){L=l.dataset.lang;try{localStorage.setItem('cxLang',L);}catch(x){}render();}
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='qModel'){Q.m=+el.value;$('qPrice').textContent=eur(quickPrice());return;}
  if(el.id==='qState'){Q.s=+el.value;$('qPrice').textContent=eur(quickPrice());return;}
  if(el.id==='sort'){sortMode=+el.value;renderShop();return;}
  if(el.id==='photos'){$('pp').innerHTML='';[...el.files].slice(0,8).forEach(f=>{const i=document.createElement('img');i.alt='';i.src=URL.createObjectURL(f);$('pp').append(i);});return;}
  if(!el.closest('#wiz'))return;
  if(el.name==='cat'){W.cat=el.value;W.m=0;W.v=0;renderWiz();return;}
  if(el.name==='m'){W.m=+el.value;W.v=0;renderWiz();return;}
  if(el.name==='v'){W.v=+el.value;renderTicket();return;}
  if(el.name in W){W[el.name]=+el.value;if(el.name==='lock')renderWiz();else renderTicket();}
});
function sendOffer(){
  const n=$('fName').value.trim(),c=$('fCont').value.trim();
  if(!n||!c){$('wErr').textContent=t('eReq');$('wErr').hidden=false;return;}
  const o=offer(),m=M[W.cat][W.m];
  const msg=`${t('mHello')}\n\n${t('tkC')}: ${W.code}\n${m[0]} · ${m[1][W.v][0]}\n${t('fn')[0]} ${t('fn')[W.fn+1]}\n${t('disp')[0]}: ${t('disp')[W.disp+1]}\n${t('body')[0]}: ${t('body')[W.body+1]}\n${BATT[W.cat]?t('bat')[0]+': '+t('bat')[W.bat+1]+'\n':''}${t('acc')[0]}: ${t('acc')[W.acc+1]}\n${t('tk')}: ${eur(o.lo)} – ${eur(o.hi)}\n${t('lHand')}: ${t('hand')[W.hand]}\n${t('lPay')}: ${t('pay')[W.pay]}\n\n${n} · ${c}`;
  window.open(link(msg,t('mSub')),'_blank','noopener');$('wErr').hidden=true;$('wOk').textContent=PHONE?t('sentW'):t('sentM');$('wOk').hidden=false;
}
window.addEventListener('popstate',()=>go(location.hash.slice(1),false));
render();go(location.hash.slice(1)||'start',false);
