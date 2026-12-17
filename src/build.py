import re
x=open('src/xcode.js').read()
css=open('src/style.css').read();body=open('src/body.html').read();js=open('src/app.js').read().replace('__XCODE__',x)
head='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Mohammad Shafaee · BI & AI for manufacturing analytics</title>
<meta name="description" content="I turn industrial data into reports people trust, and AI agents they can ask.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0a0b0d" media="(prefers-color-scheme: dark)"><meta name="theme-color" content="#f7f6f3" media="(prefers-color-scheme: light)">
<meta property="og:type" content="website"><meta property="og:url" content="https://mohammadshafaee.github.io/next/"><meta property="og:title" content="Mohammad Shafaee · BI & AI for manufacturing analytics"><meta property="og:description" content="I turn industrial data into reports people trust, and AI agents they can ask."><meta property="og:image" content="https://mohammadshafaee.github.io/thumbnail.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23111'/%3E%3Ctext x='16' y='21' font-family='monospace' font-size='13' font-weight='700' fill='%23ff5a1f' text-anchor='middle'%3EMS%3C/text%3E%3C/svg%3E">
<style>'''+css+'''</style></head><body>
'''
out=head+body+'<script>'+js+'</script>\n<script data-goatcounter="https://mohammadshafaee.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n</body></html>\n'
out=out.replace('../','').replace('<meta name="robots" content="noindex">\n','').replace('https://mohammadshafaee.github.io/next/','https://mohammadshafaee.github.io/').replace("path:'next-'+p","path:'ev-'+p")
open('index.html','w').write(out);print(len(out))
