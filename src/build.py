import os, sys, subprocess
H = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(H)
sys.path.insert(0, H)
from tr_body import T, HEAD

rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()
css, body0, app0, xcode = rd('style.css'), rd('body.html'), rd('app.js'), rd('xcode.js')
LANGS = ['en', 'it', 'de', 'fr']
LOC = {'en': 'en_GB', 'it': 'it_IT', 'de': 'de_DE', 'fr': 'fr_FR'}
URL = {'en': 'https://mohammadshafaee.github.io/', 'it': 'https://mohammadshafaee.github.io/it/', 'de': 'https://mohammadshafaee.github.io/de/', 'fr': 'https://mohammadshafaee.github.io/fr/'}

# Root page only: send visitors to their language (explicit ?lang= > saved choice > browser language)
REDIRECT = """<script>(function(){try{var q=new URLSearchParams(location.search),l=q.get('lang'),s=null;try{s=localStorage.getItem('ms-lang')}catch(e){}var t=(l||s||(navigator.language||'')).slice(0,2).toLowerCase();if(l){try{localStorage.setItem('ms-lang',t)}catch(e){}}if(t==='it'||t==='de'||t==='fr'){q.delete('lang');var r=q.toString();location.replace('/'+t+'/'+(r?'?'+r:'')+location.hash)}}catch(e){}})();</script>"""

def build(lang):
    body = body0
    if lang != 'en':
        i = LANGS.index(lang)
        for row in T:
            en, tr = row[0], row[i]
            if en not in body:
                raise SystemExit(f'[{lang}] missing in body: {en[:70]}')
            body = body.replace(en, tr)
    js = app0.replace('__TX__', rd(f'tx_{lang}.js')).replace('__XCODE__', xcode).replace('__ICONS__', rd('icons.js'))
    title, desc = HEAD[lang]
    alts = ''.join(f'<link rel="alternate" hreflang="{l}" href="{URL[l]}">' for l in LANGS) + f'<link rel="alternate" hreflang="x-default" href="{URL["en"]}">'
    head = f'''<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
{REDIRECT if lang == 'en' else ''}
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{URL[lang]}">{alts}
<meta name="theme-color" content="#0a0b0d" media="(prefers-color-scheme: dark)"><meta name="theme-color" content="#f7f6f3" media="(prefers-color-scheme: light)">
<meta property="og:type" content="website"><meta property="og:locale" content="{LOC[lang]}"><meta property="og:url" content="{URL[lang]}"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="https://mohammadshafaee.github.io/thumbnail.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23111'/%3E%3Ctext x='16' y='21' font-family='monospace' font-size='13' font-weight='700' fill='%23ff5a1f' text-anchor='middle'%3EMS%3C/text%3E%3C/svg%3E">
<style>{css}</style></head><body>
'''
    out = head + body + '<script>' + js + '</script>\n<script data-goatcounter="https://mohammadshafaee.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n</body></html>\n'
    out = out.replace("path:'next-'+p", "path:'ev-'+p")
    if lang == 'en':
        out = out.replace('../', '')
        dest = os.path.join(R, 'index.html')
    else:
        os.makedirs(os.path.join(R, lang), exist_ok=True)
        dest = os.path.join(R, lang, 'index.html')
    open(dest, 'w', encoding='utf-8').write(out)
    # syntax check of the page script
    s = out.index('<script>' + js[:20]) + 8
    e = out.index('</script>', s)
    chk = subprocess.run(['node', '-e', 'new Function(require("fs").readFileSync(0,"utf8"))'], input=out[s:e], text=True, capture_output=True)
    if chk.returncode:
        raise SystemExit(f'[{lang}] JS error: {chk.stderr[:400]}')
    print(lang, len(out), 'ok')

for l in LANGS:
    build(l)
