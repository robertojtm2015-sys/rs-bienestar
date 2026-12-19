const PHONE='';   // WhatsApp de Roberto: código de país y número, solo dígitos
const API='';     // URL del Apps Script de la agenda (cuando esté activo)
const GOAT='';
const IG='';     // usuario de Instagram, sin @
const MAIL=['robertojtm2015','gmail.com'].join('@');    // código de GoatCounter para contar visitas, p. ej. 'rjestudio'
const $=id=>document.getElementById(id);
const IC={web:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',wa:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.2 9.3c.3 1.9 1.6 3.4 3.5 4.2l1.1-1 1.7.8-.4 1.5c-3.4-.4-6-3-6.4-6.3l1.4-.5.8 1.7z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',cal:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',sheet:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/>',spark:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',phone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',share:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',ticket:'<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',bag:'<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',chart:'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',pen:'<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/>',film:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',grow:'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',app:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/>',news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M17.5 14h.01"/>',arr:'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'};
const svg=(k,c='ico')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const T={es:{
draft:'Precios de referencia en USD. Cada proyecto se cotiza según tus necesidades.',bookC:'Agendar llamada',bookS:'Agendar',t1:'Inicio',t2:'Proyectos',t3:'Servicios',t4:'Precios',t5:'Agenda',
kick:'Estudio digital venezolano · Leipzig',h1:'Automatiza tu negocio. <em>Crece.</em>',lead:'Webs rápidas para el celular, reels y redes creadas con IA, WhatsApp que responde solo y agendas que se llenan sin que muevas un dedo. Para negocios de Venezuela, Latinoamérica y Alemania.',seeP:'Ver proyectos',tryB:'Prueba el bot',
facts:[['4','webs de clientes entregadas'],['2','países: Venezuela y Alemania'],['24/7','tu negocio atiende solo']],
ecoT:'Así trabaja un negocio automatizado',ecoL:'en vivo',cA:'tareas hechas solas',cB:'horas ahorradas',ecoN:'Simulación basada en los flujos reales de mis proyectos: R,S, Maverly, COCOTEO, Comunidad Hub y la fábrica de reels.',hub:'Tu negocio',hubS:'con IA',
N:{spark:['IA creativa','{n} reels listos'],phone:['Tu celular','{n} aprobados'],share:['Redes','{n} publicados'],web:['Web','{n} visitas hoy'],wa:['WhatsApp','{n} mensajes'],bot:['Bot IA','{n} respuestas'],cal:['Agenda','{n} citas hoy'],bell:['Recordatorios','{n} enviados'],sheet:['Registro','{n} clientes'],ticket:['Entradas QR','{n} vendidas'],bag:['Tienda','{n} pedidos'],chart:['Informe','+{n} % este mes']},Z:['Atraer','Atender','Vender y medir'],hubB:'con inteligencia artificial',ecoS:['Analizando mensajes…','Generando contenido…','Optimizando la agenda…','Leyendo el mercado…','Aprendiendo de tus clientes…'],ecoBu:'Sincronizando 12 módulos…',ecoH:'Toca un módulo o el núcleo y míralo trabajar.',
EV:[['R,S · Carúpano','wa','cal','Un paciente reservó odontología para el viernes 10:00'],['R,S · Carúpano','cal','sheet','La cita se anotó en el historial del paciente'],['R,S · Carúpano','sheet','bell','Recordatorio enviado por WhatsApp un día antes'],['Fábrica de reels','spark','phone','La IA terminó un reel: «3 mitos de la ortodoncia»'],['Fábrica de reels','phone','share','El cliente lo aprobó desde su celular. Publicado en Instagram'],['Isla COCOTEO','web','ticket','Se vendió una entrada. QR enviado por correo'],['Maverly Tenías','web','cal','Reservaron el módulo de resonancia desde Chile'],['Comunidad Hub','spark','share','Noticia del día publicada en 4 comunidades'],['Tienda online','wa','bag','Nuevo pedido desde el catálogo de WhatsApp'],['Bot IA','wa','bot','«¿Precio de la limpieza?» Respondido en 2 segundos'],['Informe mensual','sheet','chart','Informe listo: +38 % de mensajes este mes'],['Maverly Tenías','bot','sheet','Nuevo alumno registrado con su certificado']],
bK:'Pruébalo tú',bT:'Escríbele al bot como si fueras un cliente',bS:'Así atiende un negocio automatizado a cualquier hora: responde precios, agenda citas y manda ejemplos. Toca una opción o escribe lo que quieras.',bTicks:['Responde en segundos, de día y de noche','Conoce los servicios y precios del negocio','Agenda citas y las anota solas','Si algo es complejo, pasa la conversación a una persona'],online:'en línea · responde al instante',ph:'Escribe un mensaje',
fK:'Proyectos destacados',fT:'Webs reales, para clientes reales',allP:'Ver los 11 proyectos',
aK:'Quién está detrás',aT:'Roberto J., comerciante y especialista en recommerce',a1:'RJ Studio forma parte de CAEX Groups, nuestra empresa matriz, dedicada al recommerce electrónico: la compra y venta online de productos usados y reacondicionados. También somos especialistas en bicicletas de segunda mano: compra y venta, reparación, restauración y modificación. Sé lo que necesita un negocio para vender por internet porque lo hago todos los días.',a2:'Esa experiencia la llevo a cada cliente: webs que venden, redes que atraen y procesos automatizados con inteligencia artificial, para negocios de Venezuela, Latinoamérica y Alemania.',
kv:[['Empresa matriz','CAEX Groups'],['Actividad','Comercio y recommerce electrónico'],['Bicicletas','Compraventa, reparación, restauración y modificación'],['Especialidad','Webs, redes con IA y automatización'],['Mercados','Venezuela, Latinoamérica y Alemania'],['Atención','En español, alemán e inglés'],['Forma de trabajo','Online, por WhatsApp y videollamada']],
pK:'Proyectos',pT:'Lo que he construido',pS:'Webs de clientes en Venezuela y Alemania, automatizaciones, contenido y apps propias. Cada proyecto indica su estado real.',
f:{all:'Todos',web:'Webs',auto:'Automatización',app:'Apps',cont:'Contenido'},st:{live:'En línea',prev:'Vista previa',dev:'En desarrollo',per:'Proyecto personal',del:'Entregado'},see:'Ver la web',onPC:' en ordenador',onM:' en celular',webOf:'Web de ',
sK:'Servicios',sT:'Todo lo que tu negocio necesita para crecer en internet',sS:'Puedes contratar una sola cosa o armar un plan completo. Todos los precios son de referencia en dólares.',from:'desde',quote:'A cotizar',
rK:'Redes con IA, paso a paso',rT:'Tus redes publican solas. Tú apruebas desde el celular.',seePr:'Ver precios',
prK:'Precios para Venezuela',prT:'Planes claros, en dólares',prS:'Tres planes para empezar, la lista completa de precios y una calculadora para armar el tuyo.',caK:'Arma tu presupuesto',caT:'Marca lo que necesitas',once:'Pago único',month:'Mensual',calcB:'Pedir este presupuesto',lT:'Lista completa de precios',want:'Quiero este plan',best:'El más elegido',mo:'/mes',svc:'Servicio',fromC:'Desde',
cK:'Agenda y contacto',cT:'Hablemos 20 minutos, sin compromiso',cS:'Elige día y hora. Te escribo por WhatsApp para confirmar y en la llamada te digo qué haría con tu negocio y cuánto costaría.',tbc:'por confirmar',tbc2:'por confirmar',tbc3:'por confirmar',mailL:'Correo',waB:'Escribir por WhatsApp',mailB:'Escribir por correo',okM:'Se abrió tu correo con la reserva. Envíalo y te confirmo la cita.',
bkT:'Agenda tu llamada',bkZ:'Horario de Venezuela',fN:'Nombre',fB:'Tu negocio',fBp:'Ej.: consultorio dental en Carúpano',fI:'¿Qué te interesa?',fS:'Reservar llamada',eDay:'Elige un día y una hora.',eName:'Escribe tu nombre y tu WhatsApp.',okA:'Listo. Tu llamada quedó registrada: ',okW:'Se abrió WhatsApp con tu reserva. Envía el mensaje para confirmarla.',
foot:'RJ Studio es una marca de CAEX Groups',pause:'Pausar animaciones',play:'Reanudar animaciones',waMsg:'Hola Roberto, vi tu web y quiero información.',waPlan:'Hola Roberto, me interesa el plan ',waCalc:'Hola Roberto, quiero un presupuesto para: ',waBook:'Hola Roberto, quiero agendar una llamada.'
},de:{
draft:'Richtpreise in USD. Jedes Projekt wird individuell kalkuliert.',bookC:'Gespräch buchen',bookS:'Buchen',t1:'Start',t2:'Projekte',t3:'Leistungen',t4:'Preise',t5:'Termin',
kick:'Venezolanisches Digitalstudio · Leipzig',h1:'Automatisiere dein Business. <em>Wachse.</em>',lead:'Schnelle mobile Websites, Reels und Social Media mit KI, WhatsApp, das selbst antwortet, und Kalender, die sich von allein füllen. Für Unternehmen in Venezuela, Lateinamerika und Deutschland.',seeP:'Projekte ansehen',tryB:'Bot testen',
facts:[['4','Kunden-Websites geliefert'],['2','Länder: Venezuela und Deutschland'],['24/7','dein Business antwortet selbst']],
ecoT:'So arbeitet ein automatisiertes Unternehmen',ecoL:'live',cA:'Aufgaben automatisch erledigt',cB:'Stunden gespart',ecoN:'Simulation auf Basis echter Abläufe meiner Projekte: R,S, Maverly, COCOTEO, Comunidad Hub und die Reel-Fabrik.',hub:'Dein Business',hubS:'mit KI',
N:{spark:['KI-Kreativ','{n} Reels fertig'],phone:['Dein Handy','{n} freigegeben'],share:['Social Media','{n} veröffentlicht'],web:['Website','{n} Besuche heute'],wa:['WhatsApp','{n} Nachrichten'],bot:['KI-Bot','{n} Antworten'],cal:['Kalender','{n} Termine heute'],bell:['Erinnerungen','{n} gesendet'],sheet:['Register','{n} Kunden'],ticket:['QR-Tickets','{n} verkauft'],bag:['Shop','{n} Bestellungen'],chart:['Bericht','+{n} % diesen Monat']},Z:['Gewinnen','Betreuen','Verkaufen & messen'],hubB:'mit künstlicher Intelligenz',ecoS:['Analysiere Nachrichten…','Erstelle Inhalte…','Optimiere den Kalender…','Lese den Markt…','Lerne von deinen Kunden…'],ecoBu:'Synchronisiere 12 Module…',ecoH:'Tippe auf ein Modul oder den Kern und sieh zu.',
EV:[['R,S · Carúpano','wa','cal','Ein Patient hat Freitag 10:00 Zahnarzt gebucht'],['R,S · Carúpano','cal','sheet','Termin im Patientenverlauf gespeichert'],['R,S · Carúpano','sheet','bell','Erinnerung einen Tag vorher per WhatsApp'],['Reel-Fabrik','spark','phone','Die KI hat ein Reel fertig: „3 Mythen der Kieferorthopädie“'],['Reel-Fabrik','phone','share','Kunde hat am Handy freigegeben. Auf Instagram online'],['Isla COCOTEO','web','ticket','Ticket verkauft. QR per E-Mail verschickt'],['Maverly Tenías','web','cal','MRT-Modul aus Chile gebucht'],['Comunidad Hub','spark','share','Tagesnachricht in 4 Communities veröffentlicht'],['Online-Shop','wa','bag','Neue Bestellung aus dem WhatsApp-Katalog'],['KI-Bot','wa','bot','„Preis für die Reinigung?“ In 2 Sekunden beantwortet'],['Monatsbericht','sheet','chart','Bericht fertig: +38 % Nachrichten diesen Monat'],['Maverly Tenías','bot','sheet','Neuer Teilnehmer mit Bescheinigung registriert']],
bK:'Probier es aus',bT:'Schreib dem Bot, als wärst du ein Kunde',bS:'So betreut ein automatisiertes Unternehmen rund um die Uhr: Preise, Termine, Beispiele. Tippe eine Option an oder schreib, was du willst.',bTicks:['Antwortet in Sekunden, Tag und Nacht','Kennt Leistungen und Preise','Bucht Termine und trägt sie selbst ein','Bei komplexen Fragen übernimmt ein Mensch'],online:'online · antwortet sofort',ph:'Nachricht schreiben',
fK:'Ausgewählte Projekte',fT:'Echte Websites für echte Kunden',allP:'Alle 11 Projekte ansehen',
aK:'Wer dahinter steht',aT:'Roberto J., Händler und Recommerce-Spezialist',a1:'RJ Studio gehört zu CAEX Groups, unserer Muttergesellschaft im elektronischen Recommerce: An- und Verkauf gebrauchter und aufbereiteter Produkte online. Außerdem sind wir Spezialisten für gebrauchte Fahrräder: An- und Verkauf, Reparatur, Restaurierung und Umbau. Ich weiß, was ein Unternehmen braucht, um im Internet zu verkaufen, weil ich es jeden Tag tue.',a2:'Diese Erfahrung bringe ich zu jedem Kunden: Websites, die verkaufen, Social Media, das anzieht, und automatisierte Abläufe mit KI, für Unternehmen in Venezuela, Lateinamerika und Deutschland.',
kv:[['Muttergesellschaft','CAEX Groups'],['Tätigkeit','Handel und elektronischer Recommerce'],['Fahrräder','An- und Verkauf, Reparatur, Restaurierung und Umbau'],['Schwerpunkt','Websites, Social Media mit KI, Automatisierung'],['Märkte','Venezuela, Lateinamerika und Deutschland'],['Betreuung','Auf Spanisch, Deutsch und Englisch'],['Arbeitsweise','Online, per WhatsApp und Videocall']],
pK:'Projekte',pT:'Was ich gebaut habe',pS:'Kunden-Websites in Venezuela und Deutschland, Automatisierungen, Content und eigene Apps. Jedes Projekt zeigt seinen echten Stand.',
f:{all:'Alle',web:'Websites',auto:'Automatisierung',app:'Apps',cont:'Content'},st:{live:'Online',prev:'Vorschau',dev:'In Entwicklung',per:'Privates Projekt',del:'Geliefert'},see:'Website ansehen',onPC:' am Computer',onM:' am Handy',webOf:'Website von ',
sK:'Leistungen',sT:'Alles, was dein Unternehmen online zum Wachsen braucht',sS:'Einzelne Leistungen oder ein Komplettpaket. Alle Preise sind Richtpreise in US-Dollar.',from:'ab',quote:'Auf Anfrage',
rK:'Social Media mit KI, Schritt für Schritt',rT:'Deine Kanäle posten selbst. Du gibst am Handy frei.',seePr:'Preise ansehen',
prK:'Preise für Venezuela',prT:'Klare Pakete in US-Dollar',prS:'Drei Pakete zum Start, die komplette Preisliste und ein Rechner für dein eigenes Angebot.',caK:'Angebot zusammenstellen',caT:'Wähle, was du brauchst',once:'Einmalig',month:'Monatlich',calcB:'Dieses Angebot anfragen',lT:'Komplette Preisliste',want:'Paket anfragen',best:'Am beliebtesten',mo:'/Monat',svc:'Leistung',fromC:'Ab',
cK:'Termin und Kontakt',cT:'20 Minuten reden, unverbindlich',cS:'Wähle Tag und Uhrzeit. Ich bestätige per WhatsApp und sage dir im Gespräch, was ich für dein Unternehmen tun würde und was es kostet.',tbc:'wird bestätigt',tbc2:'wird bestätigt',tbc3:'wird bestätigt',mailL:'E-Mail',waB:'Per WhatsApp schreiben',mailB:'Per E-Mail schreiben',okM:'Dein E-Mail-Programm wurde mit der Buchung geöffnet. Sende sie ab, ich bestätige den Termin.',
bkT:'Gespräch buchen',bkZ:'Uhrzeit Venezuela',fN:'Name',fB:'Dein Unternehmen',fBp:'z. B. Zahnarztpraxis in Leipzig',fI:'Was interessiert dich?',fS:'Gespräch buchen',eDay:'Wähle einen Tag und eine Uhrzeit.',eName:'Bitte Name und WhatsApp eintragen.',okA:'Fertig. Dein Gespräch ist eingetragen: ',okW:'WhatsApp wurde mit deiner Buchung geöffnet. Sende die Nachricht, um sie zu bestätigen.',
foot:'RJ Studio ist eine Marke von CAEX Groups',pause:'Animationen pausieren',play:'Animationen fortsetzen',waMsg:'Hallo Roberto, ich habe deine Website gesehen und möchte Informationen.',waPlan:'Hallo Roberto, mich interessiert das Paket ',waCalc:'Hallo Roberto, ich möchte ein Angebot für: ',waBook:'Hallo Roberto, ich möchte ein Gespräch buchen.'
},en:{
draft:'Reference prices in USD. Every project is quoted to your needs.',bookC:'Book call',bookS:'Book',t1:'Home',t2:'Projects',t3:'Services',t4:'Pricing',t5:'Book',
kick:'Venezuelan digital studio · Leipzig',h1:'Automate your business. <em>Grow.</em>',lead:'Fast mobile-first websites, reels and social media made with AI, WhatsApp that answers on its own and calendars that fill up without you lifting a finger. For businesses in Venezuela, Latin America and Germany.',seeP:'See projects',tryB:'Try the bot',
facts:[['4','client websites delivered'],['2','countries: Venezuela and Germany'],['24/7','your business answers on its own']],
ecoT:'How an automated business works',ecoL:'live',cA:'tasks done automatically',cB:'hours saved',ecoN:'Simulation based on the real workflows of my projects: R,S, Maverly, COCOTEO, Comunidad Hub and the reel factory.',hub:'Your business',hubS:'with AI',
N:{spark:['Creative AI','{n} reels ready'],phone:['Your phone','{n} approved'],share:['Social media','{n} published'],web:['Website','{n} visits today'],wa:['WhatsApp','{n} messages'],bot:['AI bot','{n} replies'],cal:['Calendar','{n} bookings today'],bell:['Reminders','{n} sent'],sheet:['Records','{n} clients'],ticket:['QR tickets','{n} sold'],bag:['Shop','{n} orders'],chart:['Report','+{n} % this month']},Z:['Attract','Serve','Sell & measure'],hubB:'with artificial intelligence',ecoS:['Analysing messages…','Creating content…','Optimising the calendar…','Reading the market…','Learning from your customers…'],ecoBu:'Syncing 12 modules…',ecoH:'Tap a module or the core and watch it work.',
EV:[['R,S · Carúpano','wa','cal','A patient booked a dental visit for Friday 10:00'],['R,S · Carúpano','cal','sheet','The booking was added to the patient record'],['R,S · Carúpano','sheet','bell','WhatsApp reminder sent one day before'],['Reel factory','spark','phone','The AI finished a reel: “3 orthodontics myths”'],['Reel factory','phone','share','The client approved it on their phone. Live on Instagram'],['Isla COCOTEO','web','ticket','Ticket sold. QR code sent by email'],['Maverly Tenías','web','cal','MRI module booked from Chile'],['Comunidad Hub','spark','share','Daily news published in 4 communities'],['Online shop','wa','bag','New order from the WhatsApp catalogue'],['AI bot','wa','bot','“How much is a cleaning?” Answered in 2 seconds'],['Monthly report','sheet','chart','Report ready: +38 % messages this month'],['Maverly Tenías','bot','sheet','New student registered with certificate']],
bK:'Try it yourself',bT:'Message the bot as if you were a customer',bS:'This is how an automated business serves customers at any hour: it answers prices, books appointments and shows examples. Tap an option or type anything.',bTicks:['Replies in seconds, day and night','Knows the business’s services and prices','Books appointments and records them','Hands complex questions over to a person'],online:'online · replies instantly',ph:'Type a message',
fK:'Featured projects',fT:'Real websites for real clients',allP:'See all 11 projects',
aK:'Who is behind it',aT:'Roberto J., merchant and recommerce specialist',a1:'RJ Studio is part of CAEX Groups, our parent company in electronic recommerce: buying and selling used and refurbished products online. We also specialise in second-hand bicycles: buying and selling, repair, restoration and custom builds. I know what a business needs to sell on the internet because I do it every day.',a2:'I bring that experience to every client: websites that sell, social media that attracts and automated processes with artificial intelligence, for businesses in Venezuela, Latin America and Germany.',
kv:[['Parent company','CAEX Groups'],['Activity','Trade and electronic recommerce'],['Bicycles','Buying and selling, repair, restoration and custom builds'],['Focus','Websites, AI social media and automation'],['Markets','Venezuela, Latin America and Germany'],['Service','In Spanish, German and English'],['How I work','Online, via WhatsApp and video call']],
pK:'Projects',pT:'What I have built',pS:'Client websites in Venezuela and Germany, automations, content and my own apps. Each project shows its real status.',
f:{all:'All',web:'Websites',auto:'Automation',app:'Apps',cont:'Content'},st:{live:'Live',prev:'Preview',dev:'In development',per:'Personal project',del:'Delivered'},see:'Visit website',onPC:' on desktop',onM:' on mobile',webOf:'Website of ',
sK:'Services',sT:'Everything your business needs to grow online',sS:'Hire a single service or build a complete plan. All prices are reference prices in US dollars.',from:'from',quote:'On request',
rK:'AI social media, step by step',rT:'Your channels post on their own. You approve from your phone.',seePr:'See pricing',
prK:'Pricing for Venezuela',prT:'Clear plans in US dollars',prS:'Three plans to get started, the full price list and a calculator to build your own.',caK:'Build your quote',caT:'Tick what you need',once:'One-time',month:'Monthly',calcB:'Request this quote',lT:'Full price list',want:'I want this plan',best:'Most popular',mo:'/mo',svc:'Service',fromC:'From',
cK:'Booking and contact',cT:'Let’s talk for 20 minutes, no commitment',cS:'Pick a day and time. I will confirm on WhatsApp, and on the call I will tell you what I would do for your business and what it would cost.',tbc:'to be confirmed',tbc2:'to be confirmed',tbc3:'to be confirmed',mailL:'Email',waB:'Message on WhatsApp',mailB:'Send an email',okM:'Your email app opened with the booking. Send it and I will confirm the appointment.',
bkT:'Book your call',bkZ:'Venezuela time',fN:'Name',fB:'Your business',fBp:'e.g. dental practice in Miami',fI:'What are you interested in?',fS:'Book call',eDay:'Pick a day and a time.',eName:'Enter your name and WhatsApp number.',okA:'Done. Your call is booked: ',okW:'WhatsApp opened with your booking. Send the message to confirm it.',
foot:'RJ Studio is a CAEX Groups brand',pause:'Pause animations',play:'Resume animations',waMsg:'Hi Roberto, I saw your website and would like more information.',waPlan:'Hi Roberto, I am interested in the plan ',waCalc:'Hi Roberto, I would like a quote for: ',waBook:'Hi Roberto, I would like to book a call.'
}};
const RS='https://robertojtm2015-sys.github.io/rs-bienestar/';
const P=[
{cat:['web','auto'],st:'live',img:'rs',url:RS,feat:1,tags:['Web','Agenda','Registro','PWA'],es:['R,S Bienestar','Centro de salud emocional y bucal · Carúpano, Venezuela',['Web pensada para el celular e internet lento','Agenda en línea con registro automático de pacientes','Cotizador, opiniones y WhatsApp']],de:['R,S Bienestar','Zentrum für emotionale und Zahngesundheit · Carúpano',['Mobile Website für langsames Internet','Online-Termine mit automatischem Patientenregister','Preisrechner, Bewertungen und WhatsApp']],en:['R,S Bienestar','Emotional and dental health centre · Carúpano, Venezuela',['Mobile-first website built for slow internet','Online booking with automatic patient records','Price calculator, reviews and WhatsApp']]},
{cat:['web'],st:'prev',img:'maverly',url:RS+'maverly/',feat:1,tags:['ES/DE','Animación','Reservas'],es:['Maverly Tenías','Clases y asesorías de radiología · Leipzig',['Web bilingüe para Latinoamérica y Alemania','Portada con escáner de rayos X animado','Módulos con reserva y certificado']],de:['Maverly Tenías','Radiologie-Kurse und Beratung · Leipzig',['Zweisprachig für Lateinamerika und Deutschland','Startseite mit animiertem Röntgen-Scan','Module mit Buchung und Bescheinigung']],en:['Maverly Tenías','Radiology classes and consulting · Leipzig',['Bilingual site for Latin America and Germany','Hero with an animated X-ray scan','Modules with booking and certificate']]},
{cat:['web'],st:'del',img:'humberto',tags:['ES/DE','Video','Portafolio'],es:['Humberto Mayz','Portafolio de técnico radiólogo · Leipzig',['Portafolio bilingüe con video de portada','Preparación para la Kenntnisprüfung','Secciones de actualidad y servicios']],de:['Humberto Mayz','Portfolio eines Radiologie-Fachmanns · Leipzig',['Zweisprachig mit Hero-Video','Vorbereitung auf die Kenntnisprüfung','Aktuelles und Leistungen']],en:['Humberto Mayz','Radiographer portfolio · Leipzig',['Bilingual portfolio with hero video','Preparation for the Kenntnisprüfung','News and services sections']]},
{cat:['web'],st:'del',img:'avril',tags:['Marca','Galería','Portafolio'],es:['Avril Alejandra','Comunicadora social · Venezuela',['Portafolio editorial de foto y video','Galería escalonada con animación','Paquetes y diagnóstico por WhatsApp']],de:['Avril Alejandra','Kommunikationsdesignerin · Venezuela',['Redaktionelles Foto- und Video-Portfolio','Gestaffelte, animierte Galerie','Pakete und Erstberatung per WhatsApp']],en:['Avril Alejandra','Social communicator · Venezuela',['Editorial photo and video portfolio','Staggered, animated gallery','Packages and WhatsApp consultation']]},
{cat:['web','app','auto'],st:'prev',feat:1,img:'caex',url:RS+'caex/',tags:['Recommerce','Cotizador','DE/ES/EN'],es:['CAEX Groups','Nuestra empresa matriz: compra y venta de tecnología usada · Leipzig',['Web con cotizador al instante y revisión por fotos','Tienda de equipos revisados con informe de prueba','Precios basados en el estudio del mercado de eBay']],de:['CAEX Groups','Unsere Muttergesellschaft: An- und Verkauf gebrauchter Technik · Leipzig',['Website mit Sofort-Bewertung und Foto-Prüfung','Shop mit geprüften Geräten und Prüfprotokoll','Preise auf Basis der eBay-Marktanalyse']],en:['CAEX Groups','Our parent company: buying and selling used tech · Leipzig',['Website with instant valuation and photo review','Shop of tested devices with inspection reports','Prices based on our eBay market analysis']]},
{cat:['auto','cont'],st:'dev',img:'hub',tags:['Automatización','IA','Redes'],es:['Comunidad Hub','Contenido automatizado para 4 comunidades latinas',['Genera y organiza publicaciones para cuatro cuentas','Noticias y guías para latinos en Alemania','Hacia una redacción con agentes de IA']],de:['Comunidad Hub','Automatisierte Inhalte für 4 Latino-Communities',['Erstellt und plant Beiträge für vier Accounts','Nachrichten und Ratgeber für Latinos','Auf dem Weg zur KI-Redaktion']],en:['Comunidad Hub','Automated content for 4 Latino communities',['Creates and schedules posts for four accounts','News and guides for Latinos in Germany','Moving towards an AI newsroom']]},
{cat:['cont','auto'],st:'dev',img:'reel',tags:['Reels','IA','ES/DE/EN'],es:['Fábrica de reels','Canales temáticos en tres idiomas',['Reels de tecnología, ciencia, autos y más','Una voz y un estilo por canal','Producción por lotes para redes y YouTube']],de:['Reel-Fabrik','Themenkanäle in drei Sprachen',['Reels zu Technik, Wissenschaft, Autos','Eigene Stimme pro Kanal','Serienproduktion für Social Media']],en:['Reel factory','Themed channels in three languages',['Reels on tech, science, cars and more','One voice and style per channel','Batch production for social media and YouTube']]},
{cat:['app','web'],st:'dev',img:'coco',tags:['Entradas QR','Tienda','3 idiomas'],es:['Isla COCOTEO','Web y sistema de entradas propio · Leipzig',['Venta de entradas sin ticketera externa','Estética caribeña, web en tres idiomas','Tienda de ropa de la fiesta']],de:['Isla COCOTEO','Website und eigenes Ticketsystem · Leipzig',['Ticketverkauf ohne externen Anbieter','Karibisches Design, drei Sprachen','Merch-Shop zur Party']],en:['Isla COCOTEO','Website and own ticketing system · Leipzig',['Ticket sales without an external provider','Caribbean look, three languages','Party merch shop']]},
{cat:['app'],st:'dev',img:'job',tags:['App','Automatización'],es:['JobPilot','App para buscar empleo de forma inteligente',['Varios perfiles, cada uno con su cuenta','Postulaciones organizadas y con seguimiento','Búsqueda masiva en una ciudad']],de:['JobPilot','App für intelligente Jobsuche',['Mehrere Profile mit eigenem Konto','Bewerbungen organisiert und verfolgt','Breite Suche in einer ganzen Stadt']],en:['JobPilot','App for smart job searching',['Several profiles, each with its own account','Applications organised and tracked','City-wide bulk search']]},
{cat:['app'],st:'dev',img:'ing',tags:['App','Aprendizaje'],es:['Ingeniero 2027','Mi app para aprender programación',['Retos, conexiones y escritura','Incluye mis propios proyectos para estudiarlos','Meta: ser ingeniero en 2027']],de:['Ingeniero 2027','Meine App zum Programmieren lernen',['Rätsel, Verbindungen, Schreiben','Mit meinen eigenen Projekten','Ziel: 2027 Ingenieur werden']],en:['Ingeniero 2027','My app for learning to code',['Puzzles, connections and writing','Includes my own projects to study','Goal: become an engineer in 2027']]},
{cat:['cont'],st:'per',img:'game',tags:['Juego','8 bits'],es:['Er Patio \u2019e la Casa','Videojuego de 8 bits ambientado en Carúpano',['Un buzo y un submarino en el fondo del mar','Misiones muy venezolanas','Proyecto personal, sin publicar']],de:['Er Patio \u2019e la Casa','8-Bit-Spiel in Carúpano',['Taucher und U-Boot am Meeresgrund','Typisch venezolanische Missionen','Privates Projekt']],en:['Er Patio \u2019e la Casa','8-bit video game set in Carúpano',['A diver and a submarine on the seabed','Very Venezuelan missions','Personal project, unpublished']]}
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
['grow','Wachstum und Support','Mehr Kunden, alles läuft.',[['Google-Profil und Bewertungen','Gefunden werden in deiner Stadt',90],['Anzeigen auf Instagram und Facebook','Betreuung; Werbebudget separat',120,1],['Wartung','Änderungen, Support, Backups',40,1],['Schulung','Ich zeige dir deine Tools, pro Stunde',30]]]],
en:[
['web','Websites','Fast, mobile-first, built for slow internet, in one or two languages.',[['Simple page','One page with WhatsApp and map',250],['Professional website','Several sections, custom design',700],['Online shop or catalogue','Products, orders and payments',900],['Professional portfolio','For doctors, teachers and creatives',350],['Second language','Your website also in German or English',200]]],
['pen','Brand','So your business is recognised everywhere.',[['Logo and brand','Logo, colours and type',150],['Social media templates','Posts and stories in your style',80]]],
['film','AI social media and content','Consistent content without having to think about what to post.',[['AI reels','8 to 12 branded reels per month',250,1],['Post design','12 posts per month',120,1],['Full management','Content, posting and replies',400,1]]],
['bot','Automation','Repetitive work, done automatically.',[['WhatsApp and bot','Automatic replies and catalogue',180],['Online booking and records','Appointments that log themselves',300],['Automatic reminders','Fewer missed appointments',80],['Monthly report','Visits, messages and sales',60,1]]],
['app','Apps and systems','Tools tailored to your business.',[['QR ticketing system','For parties, events and workshops',600],['Custom app','Quoted per project',0]]],
['grow','Growth and support','More customers, everything running.',[['Google profile and reviews','Show up when people search in your city',90],['Instagram and Facebook ads','Management; ad budget is separate',120,1],['Maintenance','Changes, support and backups',40,1],['Training','I teach you to run your tools, per hour',30]]]]};
const PACKS={es:[['Arranque','Para empezar a vender en internet',450,0,['Página simple con WhatsApp y mapa','Logo y marca','Perfil de Google listo','Lista en 1 a 2 semanas']],['Crecimiento','Para atraer clientes cada mes',900,250,['Web profesional','Agenda en línea y registro de clientes','8 a 12 reels al mes con IA','Apruebas todo desde tu celular'],1],['Piloto automático','Tu negocio atiende y vende solo',1400,400,['Todo lo de Crecimiento','WhatsApp con bot e IA','Recordatorios automáticos','Informe mensual y ajustes']]],
de:[['Start','Online verkaufen anfangen',450,0,['Einfache Seite mit WhatsApp und Karte','Logo und Marke','Google-Profil eingerichtet','Fertig in 1 bis 2 Wochen']],['Wachstum','Jeden Monat neue Kunden',900,250,['Professionelle Website','Online-Termine und Kundenregister','8 bis 12 KI-Reels pro Monat','Freigabe am Handy'],1],['Autopilot','Dein Business antwortet und verkauft selbst',1400,400,['Alles aus Wachstum','WhatsApp mit KI-Bot','Automatische Erinnerungen','Monatsbericht und Anpassungen']]],
en:[['Starter','Start selling online',450,0,['Simple page with WhatsApp and map','Logo and brand','Google profile set up','Ready in 1 to 2 weeks']],['Growth','Attract customers every month',900,250,['Professional website','Online booking and client records','8 to 12 AI reels per month','Approve everything from your phone'],1],['Autopilot','Your business serves and sells on its own',1400,400,['Everything in Growth','WhatsApp with AI bot','Automatic reminders','Monthly report and adjustments']]]};
const FLOW={es:[['Planificamos el mes','Ideas según tu negocio y tus clientes.'],['La IA crea el contenido','Reels con guion, voz, subtítulos y tu marca.'],['Apruebas en el celular','Te llega cada pieza: apruebas o pides un cambio.'],['Se publica solo','Instagram, TikTok y Facebook, a la mejor hora.'],['Informe y ajuste','Cada mes ves resultados y mejoramos.']],de:[['Monat planen','Ideen passend zu deinem Unternehmen.'],['KI erstellt Inhalte','Reels mit Skript, Stimme, Untertiteln.'],['Freigabe am Handy','Jedes Stück: freigeben oder ändern.'],['Geht automatisch online','Instagram, TikTok, Facebook zur besten Zeit.'],['Bericht und Anpassung','Jeden Monat Ergebnisse und Verbesserungen.']],en:[['We plan the month','Ideas based on your business and customers.'],['AI creates the content','Reels with script, voice, subtitles and your brand.'],['You approve on your phone','Every piece comes to you: approve or ask for a change.'],['It posts itself','Instagram, TikTok and Facebook, at the best time.'],['Report and adjust','Each month you see results and we improve.']]};
const PAY={es:[['Pago en cuotas','La web profesional se paga en 2 o 3 partes.'],['Dólares o bolívares','Formas de pago a convenir contigo.'],['Sin permanencia','Los planes mensuales se cancelan cuando quieras.']],de:[['Ratenzahlung','Die professionelle Website in 2 oder 3 Raten.'],['US-Dollar oder Bolívar','Zahlungsweise nach Absprache.'],['Keine Mindestlaufzeit','Monatspläne jederzeit kündbar.']],en:[['Pay in instalments','The professional website can be paid in 2 or 3 parts.'],['Dollars or bolívares','Payment methods agreed with you.'],['No lock-in','Monthly plans can be cancelled anytime.']]};
const STACK=['HTML','CSS','JavaScript','Google Apps Script','GitHub Pages','WhatsApp Business','IA generativa','Claude Code','SEO','Accesibilidad'];
const BOT={es:{hi:'¡Hola! Soy el asistente de RJ Studio. ¿En qué te ayudo?',q:[['p','¿Cuánto cuesta una web?'],['c','Quiero agendar una cita'],['r','¿Qué hacen con las redes?'],['e','Ver un ejemplo']],
a:{p:'Una página simple sale desde $250 y una web profesional con agenda desde $700. Se puede pagar en 2 o 3 cuotas. ¿Quieres que te arme un presupuesto?',c:'¡Claro! Tengo espacio mañana a las 10:00 o a las 15:00 (hora de Venezuela). ¿Cuál te queda mejor?',c2:'Listo ✓ Quedaste agendado. Te llega un recordatorio por WhatsApp un día antes. Así de fácil funciona para tus clientes también.',r:'Creo de 8 a 12 reels al mes con IA y tu marca. Te llegan al celular, los apruebas y se publican solos en Instagram, TikTok y Facebook.',e:'Mira la web de R,S Bienestar: sus pacientes agendan solos y todo queda registrado. La tienes en la pestaña Proyectos.',x:'Buena pregunta. Te paso con Roberto para responderte en detalle. Mientras, puedes ver precios, redes o agendar una llamada.',h:'¡Hola! ¿Te interesan precios, redes o agendar una llamada?'},
t:['10:00','15:00'],end:'Hablar con Roberto',typing:'escribiendo…'},
de:{hi:'Hallo! Ich bin der Assistent von RJ Studio. Wie kann ich helfen?',q:[['p','Was kostet eine Website?'],['c','Ich möchte einen Termin'],['r','Was macht ihr mit Social Media?'],['e','Ein Beispiel zeigen']],
a:{p:'Eine einfache Seite gibt es ab $250, eine professionelle Website mit Terminen ab $700. Zahlung in 2 oder 3 Raten möglich. Soll ich dir ein Angebot machen?',c:'Gern! Morgen um 10:00 oder 15:00 (Uhrzeit Venezuela). Was passt dir?',c2:'Fertig ✓ Du bist eingetragen. Einen Tag vorher kommt eine Erinnerung per WhatsApp. So einfach läuft es auch für deine Kunden.',r:'Ich erstelle 8 bis 12 Reels pro Monat mit KI und deinem Branding. Du gibst sie am Handy frei, sie gehen automatisch online.',e:'Schau dir R,S Bienestar an: Patienten buchen selbst, alles wird gespeichert. Unter Projekte.',x:'Gute Frage. Ich verbinde dich mit Roberto. Inzwischen: Preise, Social Media oder Gespräch buchen?',h:'Hallo! Interessieren dich Preise, Social Media oder ein Gespräch?'},
t:['10:00','15:00'],end:'Mit Roberto sprechen',typing:'schreibt…'},
en:{hi:'Hi! I am the RJ Studio assistant. How can I help?',q:[['p','How much is a website?'],['c','I want to book a call'],['r','What do you do with social media?'],['e','Show me an example']],
a:{p:'A simple page starts at $250 and a professional website with booking starts at $700. You can pay in 2 or 3 instalments. Shall I put a quote together?',c:'Sure! I have time tomorrow at 10:00 or 15:00 (Venezuela time). Which works better?',c2:'Done ✓ You are booked. You will get a WhatsApp reminder one day before. It works just as easily for your customers.',r:'I create 8 to 12 reels a month with AI and your branding. They arrive on your phone, you approve them, and they post themselves on Instagram, TikTok and Facebook.',e:'Take a look at R,S Bienestar: patients book on their own and everything is recorded. You can find it under Projects.',x:'Good question. I will pass you to Roberto for a detailed answer. Meanwhile you can check prices, social media or book a call.',h:'Hi! Are you interested in prices, social media or booking a call?'},
t:['10:00','15:00'],end:'Talk to Roberto',typing:'typing…'}};

let L='es';try{const s=localStorage.getItem('rjLang');if(s==='de'||s==='es'||s==='en')L=s;else{const n=navigator.language||'';if(n.startsWith('de'))L='de';else if(n.startsWith('en'))L='en';}}catch(e){}
let F='all',DAY=null,SLOT=null;
const t=k=>T[L][k];
const LOC=()=>({es:'es',de:'de',en:'en-US'}[L]);
const wa=(m,subj)=>PHONE?'https://wa.me/'+PHONE+'?text='+encodeURIComponent(m):'mailto:'+MAIL+'?subject='+encodeURIComponent(subj||'RJ Studio')+'&body='+encodeURIComponent(m);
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
  $('bTicks').innerHTML=t('bTicks').map(x=>`<li>${svg('check')}<span>${x}</span></li>`).join('');
  $('feat').innerHTML=P.filter(p=>p.feat).map((p,i)=>card(p,i,3)).join('');
  renderProjects();
  $('cats').innerHTML=CATS[L].map(([ic,n,d,items])=>`<div class="cat"><div><h2><span class="cap">${svg(ic)}</span>${n}</h2><p>${d}</p></div><div class="items">${items.map(([a,b,p,m])=>`<div class="item"><b>${a}</b><span>${b}</span><em>${p?t('from')+' '+usd(p)+(m?t('mo'):''):t('quote')}</em></div>`).join('')}</div></div>`).join('');
  $('flow5').innerHTML=FLOW[L].map(([b,s])=>`<li><b>${b}</b><span>${s}</span></li>`).join('');
  $('packs').innerHTML=PACKS[L].map(([n,d,p,m,its,b],i)=>`<div class="pack${b?' best':''}" style="animation-delay:${.06*i}s">${b?`<span class="tg">${t('best')}</span>`:''}<h2>${n}</h2><p class="pd">${d}</p><div class="pr"><span>${t('from')}</span>${usd(p)}${m?` <small>+ ${usd(m)}${t('mo')}</small>`:''}</div><ul>${its.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn${b?'':' o'}" href="${wa(t('waPlan')+n)}" target="_blank" rel="noopener">${t('want')}</a></div>`).join('');
  $('opts').innerHTML=allItems().map(([a,b,p,m],i)=>`<label class="opt"><input type="checkbox" value="${i}"><span><b>${a}</b><span>${usd(p)}${m?t('mo'):''}</span></span></label>`).join('');
  $('tbl').innerHTML=`<thead><tr><th>${t('svc')}</th><th style="text-align:right">${t('fromC')}</th></tr></thead><tbody>`+CATS[L].map(([ic,n,d,items])=>`<tr class="g"><td colspan="2">${n}</td></tr>`+items.map(([a,b,p,m])=>`<tr><td>${a}<small>${b}</small></td><td>${p?usd(p)+(m?t('mo'):''):t('quote')}</td></tr>`).join('')).join('')+'</tbody>';
  $('pay').innerHTML=PAY[L].map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
  $('fI').innerHTML=[...PACKS[L].map(p=>p[0]),...CATS[L].map(c=>c[1])].map(x=>`<option>${x}</option>`).join('');
  calc();renderDays();buildEco();resetBot();
  const w=wa(t('waMsg'));$('waLink').href=w;$('waLink').textContent=PHONE?t('waB'):t('mailB');$('waFab').href=w;$('waFab').hidden=!PHONE;
  $('rows').innerHTML=(PHONE?`<div><span>WhatsApp</span><a href="${wa(t('waMsg'))}" target="_blank" rel="noopener">+${PHONE}</a></div>`:'')+`<div><span>${t('mailL')}</span><a href="mailto:${MAIL}">${MAIL}</a></div>`+(IG?`<div><span>Instagram</span><a href="https://instagram.com/${IG}" target="_blank" rel="noopener">@${IG}</a></div>`:'');
}
function calc(){const it=allItems();const sel=[...document.querySelectorAll('#opts input:checked')].map(i=>it[+i.value]);const on=sel.filter(x=>!x[3]).reduce((a,x)=>a+x[2],0),mo=sel.filter(x=>x[3]).reduce((a,x)=>a+x[2],0);$('tOnce').textContent=usd(on);$('tMonth').textContent=usd(mo);$('calcWa').href=wa(t('waCalc')+(sel.length?sel.map(x=>x[0]).join(', ')+` (≈ ${usd(on)}${mo?' + '+usd(mo)+t('mo'):''})`:'…'));}
document.addEventListener('change',e=>{if(e.target.closest('#opts'))calc();});

/* ecosistema en vivo */
const NODES=['spark','phone','share','web','wa','bot','cal','bell','sheet','ticket','bag','chart'];
const ZC=['#6FD3A4','#8EC9E6','#E7C98A'];
const zone=k=>Math.floor(NODES.indexOf(k)/4);
const VAL={spark:3,phone:2,share:5,web:148,wa:23,bot:41,cal:6,bell:6,sheet:212,ticket:37,bag:4,chart:38};
let SM=false,VW=780,VH=560,CX=390,CY=280,NW=152,NH=58,HS=1,GEN=0,VIS=true;
function geo(){SM=$('eco').clientWidth<600;if(SM){VW=360;VH=740;CX=180;CY=370;NW=164;NH=62;HS=.92;}else{VW=780;VH=560;CX=390;CY=280;NW=152;NH=58;HS=1;}}
const pos=k=>{const i=NODES.indexOf(k);if(SM){const r=Math.floor(i/2),c=i%2;const Y=[50,138,226,514,602,690][r];return [c?273:87,Y];}const a=-Math.PI/2+i*Math.PI/6;return [CX+312*Math.cos(a),CY+222*Math.sin(a)];};
let evI=0,evT,cA=0,stT;
const fmt=n=>n.toLocaleString(LOC());
const val=k=>t('N')[k][1].replace('{n}',fmt(VAL[k]));
const paused=()=>document.body.classList.contains('still')||document.hidden||!VIS;
const arc=(r,a0,a1)=>{const p=a=>[(r*Math.cos(a*Math.PI/180)).toFixed(1),(r*Math.sin(a*Math.PI/180)).toFixed(1)];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `M0 0L${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}Z`;};
function buildEco(){
  geo();GEN++;clearTimeout(stT);
  const N=t('N');
  let s=`<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${t('ecoT')}"><defs><pattern id="dp" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#2C352C"/></pattern><radialGradient id="hg"><stop offset="0" stop-color="#1F6B4E" stop-opacity=".6"/><stop offset="1" stop-color="#1F6B4E" stop-opacity="0"/></radialGradient><radialGradient id="spot"><stop offset="0" stop-color="#6FD3A4" stop-opacity=".16"/><stop offset="1" stop-color="#6FD3A4" stop-opacity="0"/></radialGradient><linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6FD3A4" stop-opacity="0"/><stop offset="1" stop-color="#6FD3A4" stop-opacity=".38"/></linearGradient><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1E7A55"/><stop offset=".55" stop-color="#14523A"/><stop offset="1" stop-color="#0E3826"/></linearGradient><pattern id="hx" width="14" height="24" patternUnits="userSpaceOnUse"><path d="M7 0l7 4v8l-7 4-7-4V4z" fill="none" stroke="#6FD3A4" stroke-width=".6"/></pattern><clipPath id="cc"><rect x="-114" y="-64" width="228" height="128" rx="22"/></clipPath></defs><rect width="${VW}" height="${VH}" fill="url(#dp)"/><circle id="spotc" cx="${CX}" cy="${CY}" r="170" fill="url(#spot)"/><circle cx="${CX}" cy="${CY}" r="${SM?160:210}" fill="url(#hg)"/><g id="pt"></g>`;
  NODES.forEach((k,i)=>{const [x,y]=pos(k);const dx=CX-x,dy=CY-y,sg=i%2?1:-1;const mx=(x+CX)/2-dy*.12*sg,my=(y+CY)/2+dx*.12*sg;s+=`<path class="spoke" id="s-${k}" style="--z:${ZC[zone(k)]}" d="M${x.toFixed(1)} ${y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${CX} ${CY}"/>`;});
  s+=`<g id="pk"></g><g transform="translate(${CX} ${CY}) scale(${HS})"><g class="hub" id="hub">
<circle class="rA" r="146"/><circle class="rL" r="124"/>
<g class="orb o1"><circle cx="146" cy="0" r="3.2"/></g><g class="orb o2"><circle cx="0" cy="130" r="2.6"/></g><g class="orb o3"><circle cx="-114" cy="0" r="2.2"/></g>
<g id="pulse"></g>
<circle class="hitA" r="120"/>
<text class="ht" y="${SM?100:108}">${t('hub')}</text>
<text class="hst" y="${SM?120:128}"><tspan id="hSt">${t('ecoS')[0]}</tspan></text>
`;
s+=`</g></g>`;
  NODES.forEach(k=>{const [x,y]=pos(k),x0=x-NW/2,y0=y-NH/2,z=zone(k);s+=`<g class="en" id="n-${k}" data-n="${k}" style="color:${ZC[z]}" transform="translate(${x0.toFixed(1)} ${y0.toFixed(1)})"><rect class="bx" width="${NW}" height="${NH}" rx="13"/><rect class="tile" x="9" y="${(NH-36)/2}" width="36" height="36" rx="9"/><svg class="ic" x="17" y="${(NH-20)/2}" width="20" height="20" viewBox="0 0 24 24">${IC[k]}</svg><text class="tt" x="52" y="${NH/2-4}">${N[k][0]}</text><text class="tv" x="52" y="${NH/2+13}" id="v-${k}">${val(k)}</text><circle class="dot" cx="${NW-12}" cy="12" r="3.5"/><g id="p-${k}"></g></g>`;});
  s+=`</svg><canvas id="orb" aria-hidden="true"></canvas><div class="lg">${t('Z').map((z,i)=>`<span><i style="background:${ZC[i]}"></i>${z}</span>`).join('')}<span class="hint">${t('ecoH')}</span></div>`;
  $('eco').innerHTML=s;$('eco').classList.toggle('sm',SM);$('feed').innerHTML='';evI=0;clearTimeout(evT);
  particles(GEN);orb(GEN);statusLoop(0);metrics(GEN);nextEv();
}

/* núcleo 3D: esfera de datos que gira, respira y reacciona */
let ORB={p:0,w:-1,tx:0,ty:0};
function orb(g){
  const cv=$('orb'),sv=$('eco').querySelector('svg');if(!cv||!sv)return;
  const ctx=cv.getContext('2d');const R0=88,OY=-22;let W=0,k=1,dpr=1;
  const place=()=>{k=sv.clientWidth/VW;const sz=(R0+44)*2*HS*k;dpr=Math.min(2,devicePixelRatio||1);cv.width=sz*dpr;cv.height=sz*dpr;cv.style.width=sz+'px';cv.style.height=sz+'px';cv.style.left=(CX*k-sz/2)+'px';cv.style.top=((CY+OY*HS)*k-sz/2)+'px';W=sz;};
  place();addEventListener('resize',place);
  const n=SM?300:480,P=[],G=2.39996;
  for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*G;P.push([Math.cos(a)*r,y,Math.sin(a)*r,i%9===0?(i%2?1:2):0]);}
  const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<Math.min(n,i+40);j++){const dx=P[i][0]-P[j][0],dy=P[i][1]-P[j][1],dz=P[i][2]-P[j][2];if(dx*dx+dy*dy+dz*dz<(SM?.06:.04))E.push([i,j]);}
  
  let rot=0,tilt=.35,last=0;const Q=new Array(n);
  const draw=ts=>{if(g!==GEN)return;const dt=Math.min(50,ts-(last||ts));last=ts;
    if(!paused()||!last){
    rot+=dt*.00035*(1+ORB.p*3);tilt+=(.35+ORB.ty*.5-tilt)*.05;const ry=rot+ORB.tx*.6;
    ORB.p*=.965;if(ORB.w>=0){ORB.w+=dt*.0022;if(ORB.w>2.2)ORB.w=-1;}
    const s=W*dpr/2,R=R0*HS*k*dpr*(1+ORB.p*.07),cy=Math.cos(tilt),sy=Math.sin(tilt),cr=Math.cos(ry),sr=Math.sin(ry);
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W*dpr,W*dpr);ctx.translate(s,s);
    const gl=ctx.createRadialGradient(0,0,R*.1,0,0,R*1.45);gl.addColorStop(0,`rgba(111,211,164,${.28+ORB.p*.3})`);gl.addColorStop(.55,'rgba(31,107,78,.18)');gl.addColorStop(1,'rgba(31,107,78,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(0,0,R*1.45,0,7);ctx.fill();
    for(let i=0;i<n;i++){const [x,y,z]=P[i];const x1=x*cr+z*sr,z1=-x*sr+z*cr;const y2=y*cy-z1*sy,z2=y*sy+z1*cy;const f=2.6/(2.6+z2);Q[i]=[x1*R*f,y2*R*f,z2,f];}
    ctx.lineWidth=.7*dpr;
    for(const [i,j] of E){const a=Q[i],b=Q[j];const d=(a[2]+b[2])/2;if(d>.35)continue;ctx.strokeStyle=`rgba(111,211,164,${(.05+(.35-d)*.22).toFixed(3)})`;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
    for(const ang of [0,1.05,2.1]){ctx.strokeStyle='rgba(155,240,198,.16)';ctx.setLineDash([2*dpr,5*dpr]);ctx.beginPath();for(let t2=0;t2<=6.3;t2+=.12){const x=Math.cos(t2)*Math.cos(ang),z=Math.cos(t2)*Math.sin(ang),y=Math.sin(t2);const x1=x*cr+z*sr,z1=-x*sr+z*cr;const y2=y*cy-z1*sy,z2=y*sy+z1*cy;const f=2.6/(2.6+z2);t2?ctx.lineTo(x1*R*f,y2*R*f):ctx.moveTo(x1*R*f,y2*R*f);}ctx.stroke();ctx.setLineDash([]);}
    const wl=ORB.w>=0?1-ORB.w:9;
    for(let i=0;i<n;i++){const q=Q[i],c=(window.ORBC||[[226,236,230],[226,236,230],[111,211,164]])[P[i][3]];let al=.25+(1-q[2])*.38,rr=(.7+(1-q[2])*.9)*dpr;const lat=P[i][1];if(Math.abs(lat-wl)<.14){al=1;rr*=2.1;}
      ctx.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${Math.min(1,al).toFixed(2)})`;ctx.beginPath();ctx.arc(q[0],q[1],rr,0,7);ctx.fill();}
    const cg=ctx.createRadialGradient(0,0,0,0,0,R*.42);cg.addColorStop(0,'rgba(240,255,248,.95)');cg.addColorStop(.25,`rgba(155,240,198,${.55+ORB.p*.4})`);cg.addColorStop(1,'rgba(31,107,78,0)');ctx.fillStyle=cg;ctx.beginPath();ctx.arc(0,0,R*.42*(1+Math.sin(ts/600)*.06+ORB.p*.25),0,7);ctx.fill();
    ctx.strokeStyle='rgba(155,240,198,.55)';ctx.lineWidth=1.2*dpr;ctx.beginPath();ctx.ellipse(0,0,R*1.18,R*.34,-.35,0,7);ctx.stroke();
    for(let m=0;m<3;m++){const a=ts/900*(1+m*.35)+m*2.1;const x=Math.cos(a)*R*1.18,y=Math.sin(a)*R*.34;const xr=x*Math.cos(-.35)-y*Math.sin(-.35),yr=x*Math.sin(-.35)+y*Math.cos(-.35);ctx.fillStyle=['#E8FFF4','#8EC9E6','#E7C98A'][m];ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=10*dpr;ctx.beginPath();ctx.arc(xr,yr,2.6*dpr,0,7);ctx.fill();ctx.shadowBlur=0;}
    }
    if(!reduced)requestAnimationFrame(draw);};
  requestAnimationFrame(draw);
}
function setSt(txt){const e=$('hSt');if(e)e.textContent=txt;}
function statusLoop(i){clearTimeout(stT);if(!paused())setSt(t('ecoS')[i%t('ecoS').length]);stT=setTimeout(()=>statusLoop(i+1),3200);}
function metrics(g){if(g!==GEN)return;if(!paused()){const a=$('hAi'),m=$('hMs');if(a)a.textContent=96+Math.floor(Math.random()*4);if(m)m.textContent=8+Math.floor(Math.random()*9);}setTimeout(()=>metrics(g),900);}
/* partículas de datos que viajan hacia el núcleo */
function particles(g){
  const G=$('pt');if(!G||reduced)return;const n=SM?26:42,P=[];
  for(let i=0;i<n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',(Math.random()*1.4+.6).toFixed(1));c.setAttribute('fill',i%4?'#CFE3D6':'#6FD3A4');G.append(c);P.push({c,a:Math.random()*6.283,d:120+Math.random()*300,v:.25+Math.random()*.6});}
  const sx=SM?.55:1,sy=SM?1:.72;let last=0;
  const step=ts=>{if(g!==GEN)return;const dt=Math.min(50,ts-(last||ts));last=ts;if(!paused()){for(const p of P){p.d-=p.v*dt*.06;p.a+=.0006*dt;if(p.d<70*HS){p.d=260+Math.random()*160;p.a=Math.random()*6.283;}p.c.setAttribute('cx',(CX+Math.cos(p.a)*p.d*sx).toFixed(1));p.c.setAttribute('cy',(CY+Math.sin(p.a)*p.d*sy).toFixed(1));p.c.setAttribute('opacity',Math.min(.8,(p.d-70*HS)/120).toFixed(2));}}requestAnimationFrame(step);};
  requestAnimationFrame(step);
}
function plus(k){const g=$('p-'+k);if(!g)return;g.innerHTML=`<text class="plus" x="${NW-30}" y="2">+1</text>`;}
function pulse(c){ORB.p=1;ORB.w=0;const g=$('pulse');if(!g)return;g.innerHTML=`<circle class="pl" r="70" style="stroke:${c}"/><circle class="pl p2" r="70" style="stroke:${c}"/>`;const h=$('hub');if(h){h.classList.remove('hit');void h.getBBox();h.classList.add('hit');}}
/* un paquete recorre una línea: hacia el núcleo (in) o desde el núcleo (out) */
function shoot(k,dir,col,dur,done){
  const pk=$('pk'),P=$('s-'+k);if(!pk||!P||reduced){done&&done();return;}
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<circle class="glow" r="11" fill="${col}"/>`+[0,1,2,3,4].map(i=>`<circle r="${(4-i*.6).toFixed(1)}" opacity="${(.8-i*.15).toFixed(2)}" fill="${col}"/>`).join('')+`<circle r="4.5" fill="${col}"/>`;pk.append(g);
  const els=[...g.children],hist=[],L=P.getTotalLength(),my=GEN;P.classList.add('on');let acc=0,last=null;
  const step=ts=>{if(my!==GEN)return;if(last!==null&&!paused())acc+=ts-last;last=ts;const q=Math.min(1,acc/dur),e=q*q*(3-2*q);const pt=P.getPointAtLength(dir==='in'?L*e:L*(1-e));hist.unshift([pt.x,pt.y]);hist.length=Math.min(hist.length,12);
    els.forEach((el,i)=>{const h=(i>=1&&i<=5)?hist[Math.min(hist.length-1,i*2)]:hist[0];el.setAttribute('cx',h[0]);el.setAttribute('cy',h[1]);});
    if(q<1)requestAnimationFrame(step);else{g.remove();P.classList.remove('on');done&&done();}};
  requestAnimationFrame(step);
}
function hit(b,txt,proj){
  VAL[b]+=1;const v=$('v-'+b);if(v)v.textContent=val(b);plus(b);
  const n=$('n-'+b);if(n){n.classList.add('hot');setTimeout(()=>n.classList.remove('hot'),900);}
  cA+=1;$('cA').textContent=cA;$('cB').textContent=fmt(Math.round(cA*1.5)/10);
  if(txt){const f=$('feed');const d=document.createElement('div');d.className='it';d.innerHTML=`<b style="color:${ZC[zone(b)]}">${proj}</b>${txt}`;f.prepend(d);while(f.children.length>4)f.lastChild.remove();}
}
function anim(a,b,done){const ca=ZC[zone(a)],cb=ZC[zone(b)];const n=$('n-'+a);n&&n.classList.add('hot');
  shoot(a,'in',ca,800,()=>{pulse(ca);setSt('→ '+t('N')[b][0]);n&&n.classList.remove('hot');shoot(b,'out',cb,800,done);});}
function nextEv(){
  if(paused()){evT=setTimeout(nextEv,800);return;}
  const E=t('EV'),[proj,a,b,txt]=E[evI%E.length];evI++;
  anim(a,b,()=>hit(b,txt,proj));
  evT=setTimeout(nextEv,reduced?4000:2800);
}
/* interacción: tocar un módulo o el núcleo */
let lastTap=0;
function burst(){const now=Date.now();if(now-lastTap<900)return;lastTap=now;setSt(t('ecoBu'));pulse('#6FD3A4');NODES.forEach((k,i)=>setTimeout(()=>shoot(k,'out',ZC[zone(k)],700,()=>hit(k)),i*60));}
document.addEventListener('click',e=>{
  if(!e.target.closest('#eco'))return;
  const n=e.target.closest('.en');if(n){const k=n.dataset.n,c=ZC[zone(k)];n.classList.add('hot');setSt(t('N')[k][0]+' · '+val(k));shoot(k,'in',c,700,()=>{pulse(c);n.classList.remove('hot');const o=NODES[(NODES.indexOf(k)+4+Math.floor(Math.random()*8))%12];shoot(o,'out',ZC[zone(o)],700,()=>hit(o));});return;}
  if(e.target.closest('#hub'))burst();
});
document.addEventListener('pointermove',e=>{
  const eco=$('eco');if(!eco||reduced)return;const sv=eco.querySelector('svg');if(!sv)return;const r=sv.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)return;
  const px=(e.clientX-r.left)/r.width*VW,py=(e.clientY-r.top)/r.height*VH;const sp=$('spotc');if(sp){sp.setAttribute('cx',px.toFixed(0));sp.setAttribute('cy',py.toFixed(0));}
  ORB.tx=(px-CX)/VW*2;ORB.ty=(py-CY)/VH*2;
  const ov=e.target.closest&&e.target.closest('.en');document.querySelectorAll('#eco .spoke.hv').forEach(p=>p.classList.remove('hv'));if(ov){const p=$('s-'+ov.dataset.n);p&&p.classList.add('hv');}
},{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{VIS=es[0].isIntersecting;}).observe(document.querySelector('.eco'));
let lastSM=null;addEventListener('resize',()=>{const v=$('eco').clientWidth<600;if(lastSM!==null&&v!==lastSM)buildEco();lastSM=v;});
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
  const k=/prec|cost|cuánto|cuanto|preis|kost|price|much/.test(s)?'p':/cita|agend|reserv|termin|buch|book|call|appoint/.test(s)?'c':/red|reel|insta|tiktok|social/.test(s)?'r':/ejempl|beispiel|example/.test(s)?'e':/hola|buen|hallo|^hi|hello|hey/.test(s)?'h':'x';answer(k,v);});

/* agenda de llamadas */
function renderDays(){
  const out=[];const d=new Date();let n=0;
  while(out.length<10&&n<20){d.setDate(d.getDate()+1);n++;if(d.getDay()===0)continue;out.push(new Date(d));}
  const loc=LOC(),fw=new Intl.DateTimeFormat(loc,{weekday:'short'}),fd=new Intl.DateTimeFormat(loc,{day:'numeric',month:'short'});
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
  window.open(wa(txt,t('bkT')),'_blank','noopener');$('bOk').textContent=PHONE?t('okW'):t('okM');$('bOk').hidden=false;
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
