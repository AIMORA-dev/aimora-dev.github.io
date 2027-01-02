"""From the root of the product site run python3 .github/check-site.py [manual source] [Skills root]."""
from html.parser import HTMLParser
from pathlib import Path
import json
import sys
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree

class Page(HTMLParser):
    def __init__(self,path):
        super().__init__()
        self.ids=set()
        self.canonicals=[]
        self.icons=set()
        self.links=[]
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if tag=='link' and attrs.get('rel')=='canonical':
            self.canonicals.append(attrs.get('href'))
        if tag=='link' and attrs.get('rel')=='icon':
            self.icons.add(attrs.get('href'))
        if 'id' in attrs:
            if attrs['id'] in self.ids:
                raise ValueError(f"duplicate anchor {attrs['id']}")
            self.ids.add(attrs['id'])
        for key in ('href','src'):
            if attrs.get(key):
                self.links.append(attrs[key])

def check(ok,item):
    if not ok:
        raise ValueError(item)

origin='https://aimora-dev.github.io'
center='https://aimora-access.ahmelkholy.workers.dev'
pages={url:Page(Path(url[1:])/'index.html') for url in ('/','/ai/','/switching/','/staff/','/studies/','/downloads/')}
locations={e.text for e in ElementTree.parse('sitemap.xml').iterfind('.//{*}loc')}
for url,page in pages.items():
    check(page.canonicals==[origin+url],(url,'canonical'))
    check({'/favicon.svg','/favicon.ico'} <= page.icons,(url,'favicon'))
    check(origin+url in locations,url)
    for required in ('/ai/','/studies/','/AIMORAResources/',center+'/account'):
        check(required in page.links,(url,required))
    for link in page.links:
        target=urlsplit(urljoin(origin+url,link))
        if target.hostname!='aimora-dev.github.io' or target.path.startswith('/AIMORAResources/'):
            continue
        if target.path in pages:
            check(not target.fragment or target.fragment in pages[target.path].ids,(url,link))
        else:
            check(Path(target.path[1:]).is_file(),(url,link))
check('/downloads/#activation' in pages['/'].links,'activation path')
check('benchmark.md' in pages['/downloads/'].links,'benchmark template')
if len(sys.argv)>1:
    for name in ('theme.js','brand.css'):
        check(Path(name).read_bytes()==(Path(sys.argv[1])/'docs/src/assets'/name).read_bytes(),name)
if len(sys.argv)>2:
    records=json.JSONDecoder().raw_decode(Path('studies/records.js').read_text(encoding='utf-8').split(' = ',1)[1])[0]
    skills=Path(sys.argv[2])/'skills/aimora-cases/assets/records.json'
    check(records==json.loads(skills.read_text(encoding='utf-8')),'case records')
check(ElementTree.parse('favicon.svg').getroot().get('viewBox')=='0 0 256 256','square icon')
check(Path('favicon.ico').read_bytes()[:4]==bytes([0,0,1,0]),'ICO fallback')
check('Sitemap: '+origin+'/sitemap.xml' in Path('robots.txt').read_text(),'sitemap discovery')
for token in Path('.').glob('google*.html'):
    check(token.read_text().strip()=='google-site-verification: '+token.name,'Search Console verification')
print('Product page checks passed')
