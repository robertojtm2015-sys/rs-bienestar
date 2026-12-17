# Genera la vista previa (sin API) y la versión web para GitHub Pages desde index.html
import re,shutil
s=open('/home/claude/rs/index.html').read()
api=s[s.index("const API='"):s.index("';",s.index("const API='"))+2]
open('/home/claude/rs/index-preview.html','w').write(s.replace(api,"const API='';"))
w=s
ff=re.search(r'(@font-face\{font-family:Bricolage;.*?)(?=/\* IDEA)',w,re.S).group(1)
w=w.replace(ff,'''@font-face{font-family:Bricolage;font-weight:500 600;font-display:swap;src:url(fonts/brico-600.woff2) format('woff2')}
@font-face{font-family:Bricolage;font-weight:700;font-display:swap;src:url(fonts/brico-700.woff2) format('woff2')}
@font-face{font-family:Geist;font-weight:400;font-display:swap;src:url(fonts/geist-400.woff2) format('woff2')}
@font-face{font-family:Geist;font-weight:500 600;font-display:swap;src:url(fonts/geist-600.woff2) format('woff2')}
''')
w=re.sub(r'<link rel="preload" href="fonts/[^"]+" as="font" type="font/woff2" crossorigin>\n','',w)
w=w.replace('<style>','<link rel="preload" href="fonts/brico-600.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="fonts/geist-400.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-192.png">\n<style>',1)
w=w.replace("Borrador: WhatsApp","Versión de prueba: WhatsApp")
w=w.replace("go(location.hash.slice(1)||'inicio',false);","go(location.hash.slice(1)||'inicio',false);\n// funciona sin conexión después de la primera visita\nif('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));",1)
open('/home/claude/entrega/web/index.html','w').write(w)
print('ok', len(w))
