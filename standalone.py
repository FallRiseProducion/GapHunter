"""Pack the prototype into a local HTML file, with inline icons and media."""
from pathlib import Path
from base64 import b64encode
from mimetypes import guess_type
import json
folder=Path('public/media')
assets={p.name:'data:'+guess_type(p.name)[0]+';base64,'+b64encode(p.read_bytes()).decode() for p in folder.iterdir() if p.suffix in ('.png','.woff2','.svg') and p.name!='icons.svg'}
html=Path('index.html').read_text()
css=Path('style.css').read_text()
js=Path('main.js').read_text().replace('./media/icons.svg#','#').replace("'./media/'+features[i][1]+'.png'","images[features[i][1]+'.png']")
for name,url in assets.items():
 css=css.replace('/media/'+name,url)
 html=html.replace('./media/'+name,url)
 js=js.replace('./media/'+name,url)
images={k:v for k,v in assets.items() if k in ['security.png','trades.png','fees.png','referral.png']}
html=html.replace('<link rel="stylesheet" href="./style.css">','<style>'+css+'</style>')
html=html.replace('<body>','<body>'+ (folder/'icons.svg').read_text().replace('<svg ','<svg style="position:absolute;width:0;height:0" ',1))
html=html.replace('<script type="module" src="./main.js"></script>','<script type="module">const images='+json.dumps(images)+';\n'+js+'</script>')
html=html.replace('</body>','<!-- '+(folder/'Inter.txt').read_text()+'\n'+(folder/'Tabler.txt').read_text()+' -->\n</body>')
Path('../GapHunter.html').write_text(html)
