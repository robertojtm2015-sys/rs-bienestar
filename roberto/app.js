const PHONE='';   // WhatsApp de Roberto: código de país y número, solo dígitos
const API='';     // URL del Apps Script de la agenda (cuando esté activo)
const GOAT='';    // código de GoatCounter para contar visitas, p. ej. 'rjestudio'
const $=id=>document.getElementById(id);
const IC={web:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8"/>',wa:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z"/>',bot:'<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V5M9 13h.01M15 13h.01M9.5 16h5"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',sheet:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/>',ticket:'<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10"/>',bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>',grow:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',app:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M17 13v8M13 17h8"/>',news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M17.5 14h.01"/>',arr:'<path d="M7 17L17 7M9 7h8v8"/>'};
const svg=(k,c='ico')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const T={es:{
draft:'Versión de prueba: precios de referencia y contactos por confirmar.',bookC:'Agendar llamada',t1:'Inicio',t2:'Proyectos',t3:'Servicios',t4:'Precios',t5:'Agenda',
kick:'Estudio digital venezolano · Leipzig',h1:'Automatiza tu negocio. <em>Crece.</em>',lead:'Webs rápidas para el celular, reels y redes creadas con IA, WhatsApp que responde solo y agendas que se llenan sin que muevas un dedo. Para negocios de Venezuela, Latinoamérica y Alemania.',seeP:'Ver proyectos',tryB:'Prueba el bot',
facts:[['4','webs de clientes entregadas'],['2','países: Venezuela y Alemania'],['24/7','tu negocio atiende solo']],
ecoT:'Así trabaja un negocio automatizado',ecoL:'en vivo',cA:'tareas hechas solas',cB:'horas ahorradas',ecoN:'Simulación basada en los flujos reales de mis proyectos: R,S, Maverly, COCOTEO, Comunidad Hub y la fábrica de reels.',hub:'Tu negocio',hubS:'con IA',
N:{web:['Web','abierta 24/7'],wa:['WhatsApp','mensajes'],bot:['Bot IA','responde solo'],cal:['Agenda','citas'],sheet:['Registro','clientes'],bell:['Recordatorio','sin faltas'],spark:['IA','crea reels'],phone:['Tu celular','apruebas'],share:['Redes','IG · TikTok · FB'],ticket:['Entradas','con QR'],bag:['Tienda','pedidos'],chart:['Informe','del mes']},
EV:[['R,S · Carúpano','wa','cal','Un paciente reservó odontología para el viernes 10:00'],['R,S · Carúpano','cal','sheet','La cita se anotó en el historial del paciente'],['R,S · Carúpano','sheet','bell','Recordatorio enviado por WhatsApp un día antes'],['Fábrica de reels','spark','phone','La IA terminó un reel: «3 mitos de la ortodoncia»'],['Fábrica de reels','phone','share','El cliente lo aprobó desde su celular. Publicado en Instagram'],['Isla COCOTEO','web','ticket','Se vendió una entrada. QR enviado por correo'],['Maverly Tenías','web','cal','Reservaron el módulo de resonancia desde Chile'],['Comunidad Hub','spark','share','Noticia del día publicada en 4 comunidades'],['Tienda online','wa','bag','Nuevo pedido desde el catálogo de WhatsApp'],['Bot IA','wa','bot','«¿Precio de la limpieza?» Respondido en 2 segundos'],['Informe mensual','sheet','chart','Informe listo: +38 % de mensajes este mes'],['Maverly Tenías','bot','sheet','Nuevo alumno registrado con su certificado']],
bK:'Pruébalo tú',bT:'Escríbele al bot como si fueras un cliente',bS:'Así atiende un negocio automatizado a cualquier hora: responde precios, agenda citas y manda ejemplos. Toca una opción o escribe lo que quieras.',bTicks:['Responde en segundos, de día y de noche','Conoce los servicios y precios del negocio','Agenda citas y las anota solas','Si algo es complejo, pasa la conversación a una persona'],online:'en línea · responde al instante',ph:'Escribe un mensaje',
fK:'Proyectos destacados',fT:'Webs reales, para clientes reales',allP:'Ver los 10 proyectos',
aK:'Quién está detrás',aT:'Roberto J., comerciante y especialista en recommerce',a1:'Soy comerciante y me dedico al recommerce electrónico: la compra y venta online de productos usados y reacondicionados. Sé lo que necesita un negocio para vender por internet porque lo hago todos los días.',a2:'Esa experiencia la llevo a cada cliente: webs que venden, redes que atraen y procesos automatizados con inteligencia artificial, para negocios de Venezuela, Latinoamérica y Alemania.',
kv:[['Actividad','Comercio y recommerce electrónico'],['Especialidad','Webs, redes con IA y automatización'],['Mercados','Venezuela, Latinoamérica y Alemania'],['Atención','En español y alemán'],['Forma de trabajo','Online, por WhatsApp y videollamada']],
pK:'Proyectos',pT:'Lo que he construido',pS:'Webs de clientes en Venezuela y Alemania, automatizaciones, contenido y apps propias. Cada proyecto indica su estado real.',
f:{all:'Todos',web:'Webs',auto:'Automatización',app:'Apps',cont:'Contenido'},st:{live:'En línea',prev:'Vista previa',dev:'En desarrollo',per:'Proyecto personal',del:'Entregado'},see:'Ver la web',onPC:' en ordenador',onM:' en celular',webOf:'Web de ',
sK:'Servicios',sT:'Todo lo que tu negocio necesita para crecer en internet',sS:'Puedes contratar una sola cosa o armar un plan completo. Todos los precios son de referencia en dólares.',from:'desde',quote:'A cotizar',
rK:'Redes con IA, paso a paso',rT:'Tus redes publican solas. Tú apruebas desde el celular.',seePr:'Ver precios',
prK:'Precios para Venezuela',prT:'Planes claros, en dólares',prS:'Tres planes para empezar, la lista completa de precios y una calculadora para armar el tuyo.',caK:'Arma tu presupuesto',caT:'Marca lo que necesitas',once:'Pago único',month:'Mensual',calcB:'Pedir este presupuesto',lT:'Lista completa de precios',want:'Quiero este plan',best:'El más elegido',mo:'/mes',svc:'Servicio',fromC:'Desde',
cK:'Agenda y contacto',cT:'Hablemos 20 minutos, sin compromiso',cS:'Elige día y hora. Te escribo por WhatsApp para confirmar y en la llamada te digo qué haría con tu negocio y cuánto costaría.',tbc:'por confirmar',tbc2:'por confirmar',tbc3:'por confirmar',mailL:'Correo',waB:'Escribir por WhatsApp',
bkT:'Agenda tu llamada',bkZ:'Horario de Venezuela',fN:'Nombre',fB:'Tu negocio',fBp:'Ej.: consultorio dental en Carúpano',fI:'¿Qué te interesa?',fS:'Reservar llamada',eDay:'Elige un día y una hora.',eName:'Escribe tu nombre y tu WhatsApp.',okA:'Listo. Tu llamada quedó registrada: ',okW:'Se abrió WhatsApp con tu reserva. Envía el mensaje para confirmarla.',
pause:'Pausar animaciones',play:'Reanudar animaciones',waMsg:'Hola Roberto, vi tu web y quiero información.',waPlan:'Hola Roberto, me interesa el plan ',waCalc:'Hola Roberto, quiero un presupuesto para: ',waBook:'Hola Roberto, quiero agendar una llamada.'
},de:{
draft:'Testversion: Richtpreise, Kontaktdaten werden noch bestätigt.',bookC:'Gespräch buchen',t1:'Start',t2:'Projekte',t3:'Leistungen',t4:'Preise',t5:'Termin',
kick:'Venezolanisches Digitalstudio · Leipzig',h1:'Automatisiere dein Business. <em>Wachse.</em>',lead:'Schnelle mobile Websites, Reels und Social Media mit KI, WhatsApp, das selbst antwortet, und Kalender, die sich von allein füllen. Für Unternehmen in Venezuela, Lateinamerika und Deutschland.',seeP:'Projekte ansehen',tryB:'Bot testen',
facts:[['4','Kunden-Websites geliefert'],['2','Länder: Venezuela und Deutschland'],['24/7','dein Business antwortet selbst']],
ecoT:'So arbeitet ein automatisiertes Unternehmen',ecoL:'live',cA:'Aufgaben automatisch erledigt',cB:'Stunden gespart',ecoN:'Simulation auf Basis echter Abläufe meiner Projekte: R,S, Maverly, COCOTEO, Comunidad Hub und die Reel-Fabrik.',hub:'Dein Business',hubS:'mit KI',
N:{web:['Website','24/7 offen'],wa:['WhatsApp','Nachrichten'],bot:['KI-Bot','antwortet selbst'],cal:['Kalender','Termine'],sheet:['Register','Kunden'],bell:['Erinnerung','keine Ausfälle'],spark:['KI','erstellt Reels'],phone:['Dein Handy','Freigabe'],share:['Social Media','IG · TikTok · FB'],ticket:['Tickets','mit QR'],bag:['Shop','Bestellungen'],chart:['Bericht','des Monats']},
EV:[['R,S · Carúpano','wa','cal','Ein Patient hat Freitag 10:00 Zahnarzt gebucht'],['R,S · Carúpano','cal','sheet','Termin im Patientenverlauf gespeichert'],['R,S · Carúpano','sheet','bell','Erinnerung einen Tag vorher per WhatsApp'],['Reel-Fabrik','spark','phone','Die KI hat ein Reel fertig: „3 Mythen der Kieferorthopädie“'],['Reel-Fabrik','phone','share','Kunde hat am Handy freigegeben. Auf Instagram online'],['Isla COCOTEO','web','ticket','Ticket verkauft. QR per E-Mail verschickt'],['Maverly Tenías','web','cal','MRT-Modul aus Chile gebucht'],['Comunidad Hub','spark','share','Tagesnachricht in 4 Communities veröffentlicht'],['Online-Shop','wa','bag','Neue Bestellung aus dem WhatsApp-Katalog'],['KI-Bot','wa','bot','„Preis für die Reinigung?“ In 2 Sekunden beantwortet'],['Monatsbericht','sheet','chart','Bericht fertig: +38 % Nachrichten diesen Monat'],['Maverly Tenías','bot','sheet','Neuer Teilnehmer mit Bescheinigung registriert']],
bK:'Probier es aus',bT:'Schreib dem Bot, als wärst du ein Kunde',bS:'So betreut ein automatisiertes Unternehmen rund um die Uhr: Preise, Termine, Beispiele. Tippe eine Option an oder schreib, was du willst.',bTicks:['Antwortet in Sekunden, Tag und Nacht','Kennt Leistungen und Preise','Bucht Termine und trägt sie selbst ein','Bei komplexen Fragen übernimmt ein Mensch'],online:'online · antwortet sofort',ph:'Nachricht schreiben',
fK:'Ausgewählte Projekte',fT:'Echte Websites für echte Kunden',allP:'Alle 10 Projekte ansehen',
aK:'Wer dahinter steht',aT:'Roberto J., Händler und Recommerce-Spezialist',a1:'Ich bin Händler im elektronischen Recommerce: An- und Verkauf gebrauchter und aufbereiteter Produkte online. Ich weiß, was ein Unternehmen braucht, um im Internet zu verkaufen, weil ich es jeden Tag tue.',a2:'Diese Erfahrung bringe ich zu jedem Kunden: Websites, die verkaufen, Social Media, das anzieht, und automatisierte Abläufe mit KI, für Unternehmen in Venezuela, Lateinamerika und Deutschland.',
kv:[['Tätigkeit','Handel und elektronischer Recommerce'],['Schwerpunkt','Websites, Social Media mit KI, Automatisierung'],['Märkte','Venezuela, Lateinamerika und Deutschland'],['Betreuung','Auf Spanisch und Deutsch'],['Arbeitsweise','Online, per WhatsApp und Videocall']],
pK:'Projekte',pT:'Was ich gebaut habe',pS:'Kunden-Websites in Venezuela und Deutschland, Automatisierungen, Content und eigene Apps. Jedes Projekt zeigt seinen echten Stand.',
f:{all:'Alle',web:'Websites',auto:'Automatisierung',app:'Apps',cont:'Content'},st:{live:'Online',prev:'Vorschau',dev:'In Entwicklung',per:'Privates Projekt',del:'Geliefert'},see:'Website ansehen',onPC:' am Computer',onM:' am Handy',webOf:'Website von ',
sK:'Leistungen',sT:'Alles, was dein Unternehmen online zum Wachsen braucht',sS:'Einzelne Leistungen oder ein Komplettpaket. Alle Preise sind Richtpreise in US-Dollar.',from:'ab',quote:'Auf Anfrage',
rK:'Social Media mit KI, Schritt für Schritt',rT:'Deine Kanäle posten selbst. Du gibst am Handy frei.',seePr:'Preise ansehen',
prK:'Preise für Venezuela',prT:'Klare Pakete in US-Dollar',prS:'Drei Pakete zum Start, die komplette Preisliste und ein Rechner für dein eigenes Angebot.',caK:'Angebot zusammenstellen',caT:'Wähle, was du brauchst',once:'Einmalig',month:'Monatlich',calcB:'Dieses Angebot anfragen',lT:'Komplette Preisliste',want:'Paket anfragen',best:'Am beliebtesten',mo:'/Monat',svc:'Leistung',fromC:'Ab',
cK:'Termin und Kontakt',cT:'20 Minuten reden, unverbindlich',cS:'Wähle Tag und Uhrzeit. Ich bestätige per WhatsApp und sage dir im Gespräch, was ich für dein Unternehmen tun würde und was es kostet.',tbc:'wird bestätigt',tbc2:'wird bestätigt',tbc3:'wird bestätigt',mailL:'E-Mail',waB:'Per WhatsApp schreiben',
bkT:'Gespräch buchen',bkZ:'Uhrzeit Venezuela',fN:'Name',fB:'Dein Unternehmen',fBp:'z. B. Zahnarztpraxis in Leipzig',fI:'Was interessiert dich?',fS:'Gespräch buchen',eDay:'Wähle einen Tag und eine Uhrzeit.',eName:'Bitte Name und WhatsApp eintragen.',okA:'Fertig. Dein Gespräch ist eingetragen: ',okW:'WhatsApp wurde mit deiner Buchung geöffnet. Sende die Nachricht, um sie zu bestätigen.',
pause:'Animationen pausieren',play:'Animationen fortsetzen',waMsg:'Hallo Roberto, ich habe deine Website gesehen und möchte Informationen.',waPlan:'Hallo Roberto, mich interessiert das Paket ',waCalc:'Hallo Roberto, ich möchte ein Angebot für: ',waBook:'Hallo Roberto, ich möchte ein Gespräch buchen.'
}};
const RS='https://robertojtm2015-sys.github.io/rs-bienestar/';
const P=[
{cat:['web','auto'],st:'live',img:'rs',url:RS,feat:1,tags:['Web','Agenda','Registro','PWA'],es:['R,S Bienestar','Centro de salud emocional y bucal · Carúpano, Venezuela',['Web pensada para el celular e internet lento','Agenda en línea con registro automático de pacientes','Cotizador, opiniones y WhatsApp']],de:['R,S Bienestar','Zentrum für emotionale und Zahngesundheit · Carúpano',['Mobile Website für langsames Internet','Online-Termine mit automatischem Patientenregister','Preisrechner, Bewertungen und WhatsApp']]},
{cat:['web'],st:'prev',img:'maverly',url:RS+'maverly/',feat:1,tags:['ES/DE','Animación','Reservas'],es:['Maverly Tenías','Clases y asesorías de radiología · Leipzig',['Web bilingüe para Latinoamérica y Alemania','Portada con escáner de rayos X animado','Módulos con reserva y certificado']],de:['Maverly Tenías','Radiologie-Kurse und Beratung · Leipzig',['Zweisprachig für Lateinamerika und Deutschland','Startseite mit animiertem Röntgen-Scan','Module mit Buchung und Bescheinigung']]},
{cat:['web'],st:'del',img:'humberto',tags:['ES/DE','Video','Portafolio'],es:['Humberto Mayz','Portafolio de técnico radiólogo · Leipzig',['Portafolio bilingüe con video de portada','Preparación para la Kenntnisprüfung','Secciones de actualidad y servicios']],de:['Humberto Mayz','Portfolio eines Radiologie-Fachmanns · Leipzig',['Zweisprachig mit Hero-Video','Vorbereitung auf die Kenntnisprüfung','Aktuelles und Leistungen']]},
{cat:['web'],st:'del',img:'avril',tags:['Marca','Galería','Portafolio'],es:['Avril Alejandra','Comunicadora social · Venezuela',['Portafolio editorial de foto y video','Galería escalonada con animación','Paquetes y diagnóstico por WhatsApp']],de:['Avril Alejandra','Kommunikationsdesignerin · Venezuela',['Redaktionelles Foto- und Video-Portfolio','Gestaffelte, animierte Galerie','Pakete und Erstberatung per WhatsApp']]},
{cat:['auto','cont'],st:'dev',ic:'news',pc:'#E2ECE5',tags:['Automatización','IA','Redes'],es:['Comunidad Hub','Contenido automatizado para 4 comunidades latinas',['Genera y organiza publicaciones para cuatro cuentas','Noticias y guías para latinos en Alemania','Hacia una redacción con agentes de IA']],de:['Comunidad Hub','Automatisierte Inhalte für 4 Latino-Communities',['Erstellt und plant Beiträge für vier Accounts','Nachrichten und Ratgeber für Latinos','Auf dem Weg zur KI-Redaktion']]},
{cat:['cont','auto'],st:'dev',ic:'film',pc:'#ECE8DE',tags:['Reels','IA','ES/DE/EN'],es:['Fábrica de reels','Canales temáticos en tres idiomas',['Reels de tecnología, ciencia, autos y más','Una voz y un estilo por canal','Producción por lotes para redes y YouTube']],de:['Reel-Fabrik','Themenkanäle in drei Sprachen',['Reels zu Technik, Wissenschaft, Autos','Eigene Stimme pro Kanal','Serienproduktion für Social Media']]},
{cat:['app','web'],st:'dev',ic:'ticket',pc:'#ECE8DE',tags:['Entradas QR','Tienda','3 idiomas'],es:['Isla COCOTEO','Web y sistema de entradas propio · Leipzig',['Venta de entradas sin ticketera externa','Estética caribeña, web en tres idiomas','Tienda de ropa de la fiesta']],de:['Isla COCOTEO','Website und eigenes Ticketsystem · Leipzig',['Ticketverkauf ohne externen Anbieter','Karibisches Design, drei Sprachen','Merch-Shop zur Party']]},
{cat:['app'],st:'dev',ic:'brief',pc:'#E2ECE5',tags:['App','Automatización'],es:['JobPilot','App para buscar empleo de forma inteligente',['Varios perfiles, cada uno con su cuenta','Postulaciones organizadas y con seguimiento','Búsqueda masiva en una ciudad']],de:['JobPilot','App für intelligente Jobsuche',['Mehrere Profile mit eigenem Konto','Bewerbungen organisiert und verfolgt','Breite Suche in einer ganzen Stadt']]},
{cat:['app'],st:'dev',ic:'cap',pc:'#ECE8DE',tags:['App','Aprendizaje'],es:['Ingeniero 2027','Mi app para aprender programación',['Retos, conexiones y escritura','Incluye mis propios proyectos para estudiarlos','Meta: ser ingeniero en 2027']],de:['Ingeniero 2027','Meine App zum Programmieren lernen',['Rätsel, Verbindungen, Schreiben','Mit meinen eigenen Projekten','Ziel: 2027 Ingenieur werden']]},
{cat:['cont'],st:'per',ic:'game',pc:'#E2ECE5',tags:['Juego','8 bits'],es:['Er Patio \u2019e la Casa','Videojuego de 8 bits ambientado en Carúpano',['Un buzo y un submarino en el fondo del mar','Misiones muy venezolanas','Proyecto personal, sin publicar']],de:['Er Patio \u2019e la Casa','8-Bit-Spiel in Carúpano',['Taucher und U-Boot am Meeresgrund','Typisch venezolanische Missionen','Privates Projekt']]}
];
/* servicios: [icono, categoría, descripción, [[nombre, detalle, desde USD, mensual?]]] */
const CATS={es:[
['web','Webs','Rápidas, pensadas para el celular e internet lento, en uno o dos idiomas.',[['Página simple','Una sola página con WhatsApp y mapa',250],['Web profesional','Varias secciones, diseño a medida',700],['Tienda o catálogo online','Productos, pedidos y pagos',900],['Portafolio profesional','Para médicos, docentes y creativos',350],['Segundo idioma','Tu web también en alemán o inglés',200]]],
['pen','Marca','Que tu negocio se reconozca en cualquier lado.',[['Logo y marca','Logo, colores y letras',150],['Plantillas para redes','Posts e historias con tu estilo',80]]],
['film','Redes y contenido con IA','Contenido constante sin que tengas que pensar qué publicar.',[['Reels con IA','8 a 12 reels al mes con tu marca',250,1],['Diseño de posts','12 publicaciones al mes',120,1],['Gestión completa','Contenido, publicación y respuestas',400,1]]],
['bot','Automatización','El trabajo repetitivo, hecho solo.',[['WhatsApp y bot','Respuestas automáticas y catálogo',180],['Agenda en línea y registro','Citas que se anotan solas',300],['Recordatorios automáticos','Menos citas perdidas',80],['Informe mensual','Visitas, mensajes y ventas',60,1]]],
['app','Apps y sistemas','Herramientas hechas a la medida de tu negocio.',[['Sistema de entradas con QR','Para fiestas, eventos y talleres',600],['App a la medida','Se cotiza según el proyecto',0]]],
['grow','Crecimiento y soporte','Más clientes y todo funcionando.',[['Perfil de Google y reseñas','Apareces cuando te buscan en tu ciudad',90],['Anuncios en Instagram y Facebook','Gestión; el presupuesto de anuncios va aparte',120,1],['Mantenimiento','Cambios, soporte y copias de seguridad',40,1],['Capacitación','Te enseño a manejar tus herramientas, por hora',30]]]],
de:[
['web','Websites','Schnell, mobil, auch bei langsamem Internet, ein- oder zweisprachig.',[['Einfache Seite','Eine Seite mit WhatsApp und Karte',250],['Professionelle Website','Mehrere Bereiche, individuelles Design',700],['Shop oder Katalog','Produkte, Bestellungen, Zahlungen',900],['Professionelles Portfolio','Für Ärzte, Lehrkräfte, Kreative',350],['Zweite Sprache','Deine Website auch auf Deutsch oder Englisch',200]]],
['pen','Marke','Damit dein Unternehmen überall erkannt wird.',[['Logo und Marke','Logo, Farben und Schriften',150],['Social-Media-Vorlagen','Posts und Stories in deinem Stil',80]]],
['film','Social Media mit KI','Regelmäßige Inhalte, ohne dass du nachdenken musst.',[['Reels mit KI','8 bis 12 Reels pro Monat',250,1],['Post-Design','12 Beiträge pro Monat',120,1],['Komplettbetreuung','Inhalte, Posting und Antworten',400,1]]],
['bot','Automatisierung','Wiederkehrende Arbeit läuft von selbst.',[['WhatsApp und Bot','Automatische Antworten und Katalog',180],['Online-Termine und Register','Termine tragen sich selbst ein',300],['Automatische Erinnerungen','Weniger Ausfälle',80],['Monatsbericht','Besuche, Nachrichten, Verkäufe',60,1]]],
['app','Apps und Systeme','Werkzeuge nach Maß für dein Unternehmen.',[['Ticketsystem mit QR','Für Partys, Events und Workshops',600],['App nach Maß','Preis nach Projekt',0]]],
['grow','Wachstum und Support','Mehr Kunden, alles läuft.',[['Google-Profil und Bewertungen','Gefunden werden in deiner Stadt',90],['Anzeigen auf Instagram und Facebook','Betreuung; Werbebudget separat',120,1],['Wartung','Änderungen, Support, Backups',40,1],['Schulung','Ich zeige dir deine Tools, pro Stunde',30]]]]};
const PACKS={es:[['Arranque','Para empezar a vender en internet',450,0,['Página simple con WhatsApp y mapa','Logo y marca','Perfil de Google listo','Lista en 1 a 2 semanas']],['Crecimiento','Para atraer clientes cada mes',900,250,['Web profesional','Agenda en línea y registro de clientes','8 a 12 reels al mes con IA','Apruebas todo desde tu celular'],1],['Piloto automático','Tu negocio atiende y vende solo',1400,400,['Todo lo de Crecimiento','WhatsApp con bot e IA','Recordatorios automáticos','Informe mensual y ajustes']]],
de:[['Start','Online verkaufen anfangen',450,0,['Einfache Seite mit WhatsApp und Karte','Logo und Marke','Google-Profil eingerichtet','Fertig in 1 bis 2 Wochen']],['Wachstum','Jeden Monat neue Kunden',900,250,['Professionelle Website','Online-Termine und Kundenregister','8 bis 12 KI-Reels pro Monat','Freigabe am Handy'],1],['Autopilot','Dein Business antwortet und verkauft selbst',1400,400,['Alles aus Wachstum','WhatsApp mit KI-Bot','Automatische Erinnerungen','Monatsbericht und Anpassungen']]]};
const FLOW={es:[['Planificamos el mes','Ideas según tu negocio y tus clientes.'],['La IA crea el contenido','Reels con guion, voz, subtítulos y tu marca.'],['Apruebas en el celular','Te llega cada pieza: apruebas o pides un cambio.'],['Se publica solo','Instagram, TikTok y Facebook, a la mejor hora.'],['Informe y ajuste','Cada mes ves resultados y mejoramos.']],de:[['Monat planen','Ideen passend zu deinem Unternehmen.'],['KI erstellt Inhalte','Reels mit Skript, Stimme, Untertiteln.'],['Freigabe am Handy','Jedes Stück: freigeben oder ändern.'],['Geht automatisch online','Instagram, TikTok, Facebook zur besten Zeit.'],['Bericht und Anpassung','Jeden Monat Ergebnisse und Verbesserungen.']]};
const PAY={es:[['Pago en cuotas','La web profesional se paga en 2 o 3 partes.'],['Dólares o bolívares','Formas de pago a convenir contigo.'],['Sin permanencia','Los planes mensuales se cancelan cuando quieras.']],de:[['Ratenzahlung','Die professionelle Website in 2 oder 3 Raten.'],['US-Dollar oder Bolívar','Zahlungsweise nach Absprache.'],['Keine Mindestlaufzeit','Monatspläne jederzeit kündbar.']]};
const STACK=['HTML','CSS','JavaScript','Google Apps Script','GitHub Pages','WhatsApp Business','IA generativa','Claude Code','SEO','Accesibilidad'];
const BOT={es:{hi:'¡Hola! Soy el asistente de R/J estudio. ¿En qué te ayudo?',q:[['p','¿Cuánto cuesta una web?'],['c','Quiero agendar una cita'],['r','¿Qué hacen con las redes?'],['e','Ver un ejemplo']],
a:{p:'Una página simple sale desde $250 y una web profesional con agenda desde $700. Se puede pagar en 2 o 3 cuotas. ¿Quieres que te arme un presupuesto?',c:'¡Claro! Tengo espacio mañana a las 10:00 o a las 15:00 (hora de Venezuela). ¿Cuál te queda mejor?',c2:'Listo ✓ Quedaste agendado. Te llega un recordatorio por WhatsApp un día antes. Así de fácil funciona para tus clientes también.',r:'Creo de 8 a 12 reels al mes con IA y tu marca. Te llegan al celular, los apruebas y se publican solos en Instagram, TikTok y Facebook.',e:'Mira la web de R,S Bienestar: sus pacientes agendan solos y todo queda registrado. La tienes en la pestaña Proyectos.',x:'Buena pregunta. Te paso con Roberto para responderte en detalle. Mientras, puedes ver precios, redes o agendar una llamada.',h:'¡Hola! ¿Te interesan precios, redes o agendar una llamada?'},
t:['10:00','15:00'],end:'Hablar con Roberto',typing:'escribiendo…'},
de:{hi:'Hallo! Ich bin der Assistent von R/J estudio. Wie kann ich helfen?',q:[['p','Was kostet eine Website?'],['c','Ich möchte einen Termin'],['r','Was macht ihr mit Social Media?'],['e','Ein Beispiel zeigen']],
a:{p:'Eine einfache Seite gibt es ab $250, eine professionelle Website mit Terminen ab $700. Zahlung in 2 oder 3 Raten möglich. Soll ich dir ein Angebot machen?',c:'Gern! Morgen um 10:00 oder 15:00 (Uhrzeit Venezuela). Was passt dir?',c2:'Fertig ✓ Du bist eingetragen. Einen Tag vorher kommt eine Erinnerung per WhatsApp. So einfach läuft es auch für deine Kunden.',r:'Ich erstelle 8 bis 12 Reels pro Monat mit KI und deinem Branding. Du gibst sie am Handy frei, sie gehen automatisch online.',e:'Schau dir R,S Bienestar an: Patienten buchen selbst, alles wird gespeichert. Unter Projekte.',x:'Gute Frage. Ich verbinde dich mit Roberto. Inzwischen: Preise, Social Media oder Gespräch buchen?',h:'Hallo! Interessieren dich Preise, Social Media oder ein Gespräch?'},
t:['10:00','15:00'],end:'Mit Roberto sprechen',typing:'schreibt…'}};

let L='es';try{const s=localStorage.getItem('rjLang');if(s==='de'||s==='es')L=s;else if((navigator.language||'').startsWith('de'))L='de';}catch(e){}
let F='all',DAY=null,SLOT=null;
const t=k=>T[L][k];
const wa=m=>'https://wa.me/'+PHONE+'?text='+encodeURIComponent(m);
const usd=n=>'$'+n.toLocaleString('en-US');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

function card(p,i,h){
  const [n,w,L3]=p[L],st=t('st')[p.st];
  const vis=p.img?`<div class="brw"><img src="img/${p.img}.webp" width="960" height="600" alt="${t('webOf')}${n}${t('onPC')}" loading="lazy"></div><div class="mob"><img src="img/${p.img}-m.webp" width="390" height="780" alt="${t('webOf')}${n}${t('onM')}" loading="lazy"></div>`:`<div class="poster" style="--pc:${p.pc}">${svg(p.ic)}<b>${n}</b></div>`;
  return `<article class="card" style="animation-delay:${.05*i}s"><div class="stage">${vis}<span class="st ${p.st==='dev'?'dev':p.st==='per'?'per':''}"><i></i>${st}</span></div><div class="cb"><h${h}>${n}</h${h}><p class="wh2">${w}</p><ul>${L3.map(x=>`<li>${x}</li>`).join('')}</ul><div class="tags">${p.tags.map(x=>`<span>${x}</span>`).join('')}</div>${p.url?`<a class="go" href="${p.url}" target="_blank" rel="noopener">${t('see')} ${svg('arr')}</a>`:''}</div></article>`;
}
function renderProjects(){
  $('chips').innerHTML=Object.entries(t('f')).map(([k,v])=>`<button type="button" data-f="${k}" aria-pressed="${k===F}">${v}</button>`).join('');
  $('all').innerHTML=P.filter(p=>F==='all'||p.cat.includes(F)).map((p,i)=>card(p,i,2)).join('');
}
const allItems=()=>CATS[L].flatMap(c=>c[3].filter(x=>x[2]>0));
function render(){
  document.documentElement.lang=L;
  document.querySelectorAll('[data-i]').forEach(e=>{const v=t(e.dataset.i);if(typeof v==='string'){if(v.includes('<'))e.innerHTML=v;else e.textContent=v;}});
  document.querySelectorAll('[data-ih]').forEach(e=>e.innerHTML=t(e.dataset.ih));
  document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
  document.querySelectorAll('[data-al]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.al)));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===L));
  $('still').textContent=document.body.classList.contains('still')?t('play'):t('pause');
  $('facts').innerHTML=t('facts').map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
  $('kv').innerHTML=t('kv').map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
  $('stack').innerHTML=STACK.map(x=>`<span>${x}</span>`).join('');
  $('bTicks').innerHTML=t('bTicks').map(x=>`<li>${x}</li>`).join('');
  $('feat').innerHTML=P.filter(p=>p.feat).map((p,i)=>card(p,i,3)).join('');
  renderProjects();
  $('cats').innerHTML=CATS[L].map(([ic,n,d,items])=>`<div class="cat"><div><h2>${svg(ic)}${n}</h2><p>${d}</p></div><div class="items">${items.map(([a,b,p,m])=>`<div class="item"><b>${a}</b><span>${b}</span><em>${p?t('from')+' '+usd(p)+(m?t('mo'):''):t('quote')}</em></div>`).join('')}</div></div>`).join('');
  $('flow5').innerHTML=FLOW[L].map(([b,s])=>`<li><b>${b}</b><span>${s}</span></li>`).join('');
  $('packs').innerHTML=PACKS[L].map(([n,d,p,m,its,b],i)=>`<div class="pack${b?' best':''}" style="animation-delay:${.06*i}s">${b?`<span class="tg">${t('best')}</span>`:''}<h2>${n}</h2><p class="pd">${d}</p><div class="pr"><span>${t('from')}</span>${usd(p)}${m?` <small>+ ${usd(m)}${t('mo')}</small>`:''}</div><ul>${its.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn${b?'':' o'}" href="${wa(t('waPlan')+n)}" target="_blank" rel="noopener">${t('want')}</a></div>`).join('');
  $('opts').innerHTML=allItems().map(([a,b,p,m],i)=>`<label class="opt"><input type="checkbox" value="${i}"><span><b>${a}</b><span>${usd(p)}${m?t('mo'):''}</span></span></label>`).join('');
  $('tbl').innerHTML=`<thead><tr><th>${t('svc')}</th><th style="text-align:right">${t('fromC')}</th></tr></thead><tbody>`+CATS[L].map(([ic,n,d,items])=>`<tr class="g"><td colspan="2">${n}</td></tr>`+items.map(([a,b,p,m])=>`<tr><td>${a}<small>${b}</small></td><td>${p?usd(p)+(m?t('mo'):''):t('quote')}</td></tr>`).join('')).join('')+'</tbody>';
  $('pay').innerHTML=PAY[L].map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
  $('fI').innerHTML=[...PACKS[L].map(p=>p[0]),...CATS[L].map(c=>c[1])].map(x=>`<option>${x}</option>`).join('');
  calc();renderDays();buildEco();resetBot();
  const w=wa(t('waMsg'));$('waLink').href=w;$('waFab').href=w;
}
function calc(){const it=allItems();const sel=[...document.querySelectorAll('#opts input:checked')].map(i=>it[+i.value]);const on=sel.filter(x=>!x[3]).reduce((a,x)=>a+x[2],0),mo=sel.filter(x=>x[3]).reduce((a,x)=>a+x[2],0);$('tOnce').textContent=usd(on);$('tMonth').textContent=usd(mo);$('calcWa').href=wa(t('waCalc')+(sel.length?sel.map(x=>x[0]).join(', ')+` (≈ ${usd(on)}${mo?' + '+usd(mo)+t('mo'):''})`:'…'));}
document.addEventListener('change',e=>{if(e.target.closest('#opts'))calc();});

/* ecosistema en vivo */
const NODES=['web','wa','bot','cal','sheet','bell','spark','phone','share','ticket','bag','chart'];
let CX=320,CY=250,RX=250,RY=205,VW=640,VH=500,NW=118,HR=52,SM=false;
const pos=k=>{const i=NODES.indexOf(k);if(SM){const r=i<6?i:11-i;return [i<6?298:62,52+r*103];}const a=-Math.PI/2+i*2*Math.PI/NODES.length;return [CX+RX*Math.cos(a),CY+RY*Math.sin(a)];};
function geo(){SM=$('eco').clientWidth<560;if(SM){VW=360;VH=620;CX=180;CY=310;RX=122;RY=255;NW=116;HR=44;}else{VW=640;VH=500;CX=320;CY=250;RX=250;RY=205;NW=118;HR=52;}}
let evI=0,evT,cA=0;
function buildEco(){
  const N=t('N');geo();
  let s=`<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${t('ecoT')}">`;
  NODES.forEach(k=>{const [x,y]=pos(k);s+=`<path class="spoke" d="M${CX} ${CY}L${x.toFixed(1)} ${y.toFixed(1)}"/>`;});
  s+=`<g class="hub"><circle class="b" cx="${CX}" cy="${CY}" r="${HR+12}" style="transform-origin:${CX}px ${CY}px"/><circle class="a" cx="${CX}" cy="${CY}" r="${HR}"/><text x="${CX}" y="${CY+2}">${t('hub')}</text><text class="s" x="${CX}" y="${CY+19}">${t('hubS')}</text></g>`;
  NODES.forEach(k=>{const [x,y]=pos(k),w=NW,h=46,x0=x-w/2,y0=y-h/2;s+=`<g class="en" id="n-${k}"><rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${w}" height="${h}" rx="10"/><svg class="ic" x="${(x0+(SM?7:9)).toFixed(1)}" y="${(y-10).toFixed(1)}" width="20" height="20" viewBox="0 0 24 24">${IC[k]}</svg><text x="${(x0+(SM?32:36)).toFixed(1)}" y="${(y-2).toFixed(1)}">${N[k][0]}</text><text class="s" x="${(x0+(SM?32:36)).toFixed(1)}" y="${(y+13).toFixed(1)}">${N[k][1]}</text></g>`;});
  s+=`<circle class="pk" id="pk" r="5" cx="${CX}" cy="${CY}" opacity="0"/></svg>`;
  $('eco').innerHTML=s;$('eco').classList.toggle('sm',SM);$('feed').innerHTML='';evI=0;clearTimeout(evT);nextEv();
}
function anim(from,to,done){
  const pk=$('pk');if(!pk||reduced){done&&done();return;}
  const pts=[pos(from),[CX,CY],pos(to)];let st=null,acc=0,last=null;const D=1300;
  pk.setAttribute('opacity','1');
  const step=ts=>{if(last!==null&&!document.body.classList.contains('still'))acc+=ts-last;last=ts;const p=Math.min(1,acc/D);const seg=p<.5?0:1,q=p<.5?p*2:(p-.5)*2,e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;const a=pts[seg],b=pts[seg+1];pk.setAttribute('cx',a[0]+(b[0]-a[0])*e);pk.setAttribute('cy',a[1]+(b[1]-a[1])*e);if(p<1)requestAnimationFrame(step);else{pk.setAttribute('opacity','0');done&&done();}};
  requestAnimationFrame(step);
}
function nextEv(){
  if(document.body.classList.contains('still')||document.hidden){evT=setTimeout(nextEv,800);return;}
  const E=t('EV'),ev=E[evI%E.length];evI++;
  const [proj,a,b,txt]=ev;
  ['n-'+a,'n-'+b].forEach(id=>{const n=$(id);n&&n.classList.add('hot');});
  anim(a,b,()=>{
    const f=$('feed');if(!f)return;const d=document.createElement('div');d.className='it';d.innerHTML=`<b>${proj}</b>${txt}`;f.prepend(d);while(f.children.length>4)f.lastChild.remove();
    cA+=1+(evI%3);$('cA').textContent=cA;$('cB').textContent=(Math.round(cA*1.5)/10).toLocaleString(L==='es'?'es':'de');
    setTimeout(()=>['n-'+a,'n-'+b].forEach(id=>{const n=$(id);n&&n.classList.remove('hot');}),500);
  });
  evT=setTimeout(nextEv,reduced?4000:2400);
}

let lastSM=null;addEventListener('resize',()=>{const v=$('eco').clientWidth<560;if(lastSM!==null&&v!==lastSM)buildEco();lastSM=v;});
/* bot de demostración */
function addMsg(txt,who){const m=document.createElement('div');m.className='m '+who;m.textContent=txt;$('msgs').append(m);$('msgs').scrollTop=1e5;return m;}
function botSay(txt,after){const ty=addMsg(BOT[L].typing,'t');setTimeout(()=>{ty.remove();addMsg(txt,'b');after&&after();},reduced?100:900);}
function setQR(list){$('qr').innerHTML=list.map(([k,l])=>`<button type="button" data-q="${k}">${l}</button>`).join('');$('msgs').scrollTop=1e5;}
function resetBot(){$('msgs').innerHTML='';addMsg(BOT[L].hi,'b');setQR(BOT[L].q);}
function answer(k,label){
  const B=BOT[L];if(label)addMsg(label,'u');setQR([]);
  if(k==='c'){botSay(B.a.c,()=>setQR(B.t.map(x=>['t'+x,x])));return;}
  if(k.startsWith('t')){botSay(B.a.c2,()=>setQR([['w',B.end],...B.q.filter(q=>q[0]!=='c')]));return;}
  if(k==='w'){window.open(wa(t('waMsg')),'_blank','noopener');setQR(B.q);return;}
  botSay(B.a[k]||B.a.x,()=>setQR([...B.q.filter(q=>q[0]!==k),['w',B.end]]));
}
$('inp').addEventListener('submit',e=>{e.preventDefault();const v=$('txt').value.trim();if(!v)return;$('txt').value='';const s=v.toLowerCase();
  const k=/prec|cost|cuánto|cuanto|preis|kost/.test(s)?'p':/cita|agend|reserv|termin|buch/.test(s)?'c':/red|reel|insta|tiktok|social/.test(s)?'r':/ejempl|beispiel/.test(s)?'e':/hola|buen|hallo|^hi/.test(s)?'h':'x';answer(k,v);});

/* agenda de llamadas */
function renderDays(){
  const out=[];const d=new Date();let n=0;
  while(out.length<10&&n<20){d.setDate(d.getDate()+1);n++;if(d.getDay()===0)continue;out.push(new Date(d));}
  const loc=L==='es'?'es':'de',fw=new Intl.DateTimeFormat(loc,{weekday:'short'}),fd=new Intl.DateTimeFormat(loc,{day:'numeric',month:'short'});
  $('days').innerHTML=out.map(x=>{const iso=`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;return `<button type="button" data-day="${iso}" data-sat="${x.getDay()===6?1:0}" aria-pressed="${iso===DAY}">${fw.format(x)}<small>${fd.format(x)}</small></button>`;}).join('');
  renderSlots();
}
function renderSlots(){const b=document.querySelector(`[data-day="${DAY}"]`);const sat=b&&b.dataset.sat==='1';const S=sat?['09:00','10:00','11:00']:['09:00','10:00','11:00','14:00','15:00','16:00','17:00'];$('slots').innerHTML=DAY?S.map(s=>`<button type="button" data-slot="${s}" aria-pressed="${s===SLOT}">${s}</button>`).join(''):'';}
$('bookF').addEventListener('submit',async e=>{
  e.preventDefault();const err=$('bErr');err.hidden=true;$('bOk').hidden=true;
  if(!DAY||!SLOT){err.textContent=t('eDay');err.hidden=false;return;}
  const n=$('fN').value.trim(),w=$('fW').value.trim();if(!n||!w){err.textContent=t('eName');err.hidden=false;return;}
  const data={tipo:'llamada',fecha:DAY,hora:SLOT,nombre:n,whatsapp:w,negocio:$('fB').value.trim(),interes:$('fI').value,idioma:L};
  const txt=`${t('waBook')}\n${DAY} · ${SLOT} (VE)\n${n} · ${w}\n${data.negocio}\n${data.interes}`;
  if(API){try{await fetch(API,{method:'POST',body:JSON.stringify(data)});$('bOk').textContent=t('okA')+DAY+' · '+SLOT;$('bOk').hidden=false;return;}catch(x){}}
  window.open(wa(txt),'_blank','noopener');$('bOk').textContent=t('okW');$('bOk').hidden=false;
});
['fN','fW'].forEach(id=>$(id).addEventListener('input',()=>{$('bErr').hidden=true;}));

const VIEWS=['inicio','proyectos','servicios','precios','contacto'];
function go(v,push=true){
  if(!VIEWS.includes(v))v='inicio';
  VIEWS.forEach(x=>$('v-'+x).classList.toggle('on',x===v));
  document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.go===v));
  if(push&&location.hash!=='#'+v)history.pushState(null,'','#'+v);
  window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click',e=>{
  const q=e.target.closest('[data-q]');if(q){answer(q.dataset.q,q.textContent);return;}
  const dy=e.target.closest('[data-day]');if(dy){DAY=dy.dataset.day;SLOT=null;document.querySelectorAll('[data-day]').forEach(b=>b.setAttribute('aria-pressed',b===dy));renderSlots();$('bErr').hidden=true;return;}
  const sl=e.target.closest('[data-slot]');if(sl){SLOT=sl.dataset.slot;document.querySelectorAll('[data-slot]').forEach(b=>b.setAttribute('aria-pressed',b===sl));$('bErr').hidden=true;return;}
  const f=e.target.closest('[data-f]');if(f){F=f.dataset.f;renderProjects();return;}
  if(e.target.closest('#toBot')){e.preventDefault();$('bot').scrollIntoView({behavior:'smooth'});return;}
  const g=e.target.closest('[data-go]');if(g){e.preventDefault();go(g.dataset.go);return;}
  const l=e.target.closest('[data-lang]');if(l){L=l.dataset.lang;try{localStorage.setItem('rjLang',L);}catch(x){}render();}
});
$('still').addEventListener('click',()=>{const s=document.body.classList.toggle('still');$('still').textContent=s?t('play'):t('pause');});
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('away',document.hidden));
window.addEventListener('popstate',()=>go(location.hash.slice(1),false));
render();go(location.hash.slice(1)||'inicio',false);
/* visitas: GoatCounter, sin cookies */
if(GOAT){const g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.dataset.goatcounter='https://'+GOAT+'.goatcounter.com/count';document.body.append(g);}
